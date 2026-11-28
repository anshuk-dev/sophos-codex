import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PYTHON_BIN = '/Library/Frameworks/Python.framework/Versions/3.14/bin/python3';
const CHROME_BIN = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const REVIEW_DIR = path.join(ROOT, '.impeccable', 'review');

fs.mkdirSync(REVIEW_DIR, { recursive: true });

const externalUrlArg = process.argv.find((arg) => arg.startsWith('--url='))?.split('=')[1];
const PORT = 4173;
const BASE_URL = externalUrlArg || `http://127.0.0.1:${PORT}/`;

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

const PYTHON_AUDIT_SCRIPT = String.raw`
import json
import os
import re
import sys
from playwright.sync_api import sync_playwright

BASE_URL = sys.argv[1]
CHROME_BIN = sys.argv[2]
REVIEW_DIR = sys.argv[3]

results = {
    "url": BASE_URL,
    "consoleErrors": [],
    "pageErrors": [],
    "failedRequests": [],
    "topBarCheck": {},
    "conceptsLadderCheck": {},
    "themes": {},
    "suites": {},
    "tabs": {},
    "examCheck": {},
    "desktopOverflow": None,
    "mobileOverflow": None,
    "mobileCheck": {},
    "screenshots": {},
    "passed": False,
}


def check_overflow(page, label):
    metrics = page.evaluate(r"""() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        bodyScrollWidth: document.body ? document.body.scrollWidth : 0,
        clientWidth: document.documentElement.clientWidth,
    })""")
    ok = metrics["scrollWidth"] <= metrics["innerWidth"]
    return {"label": label, "ok": ok, **metrics}


def wait_for_suite_ready(page, expected_title=None, timeout_ms=8000):
    page.wait_for_function(
        r"""(expected) => {
            const main = document.querySelector('main');
            if (!main) return false;
            const text = (main.innerText || '').trim();
            if (text.length < 150) return false;
            if (/^loading\b/i.test(text) || /loading philosophical suite/i.test(text)) return false;
            if (expected && !text.toLowerCase().includes(expected.toLowerCase())) return false;
            return true;
        }""",
        arg=expected_title,
        timeout=timeout_ms,
    )


def click_matching(page, patterns, scope_selector=None, timeout=5000):
    root = page.locator(scope_selector) if scope_selector else page
    for pat in patterns:
        loc = root.get_by_role("button", name=pat).first
        if loc.count() > 0 and loc.is_visible():
            loc.click(timeout=timeout)
            return True
    for pat in patterns:
        loc = root.get_by_role("tab", name=pat).first
        if loc.count() > 0 and loc.is_visible():
            loc.click(timeout=timeout)
            return True
    for pat in patterns:
        loc = root.locator(f"button:has-text('{pat}'), [role='tab']:has-text('{pat}'), label:has-text('{pat}')").first
        if loc.count() > 0 and loc.is_visible():
            loc.click(timeout=timeout)
            return True
    return False


def click_topbar_tab(page, label, timeout=5000):
    topbar = page.locator("header.topbar, .topbar-tabs").first
    if topbar.count() == 0:
        topbar = page
    loc = topbar.locator(f"[role='tab']:has-text('{label}')").first
    if loc.count() == 0:
        loc = topbar.locator(f"button:has-text('{label}')").first
    if loc.count() > 0 and loc.is_visible():
        loc.click(timeout=timeout)
        return True
    return False


def ensure_suite_rail_open(page):
    is_open = page.evaluate("() => document.querySelector('aside.suite-rail')?.classList.contains('is-open') || false")
    if not is_open:
        trigger = page.locator("header.topbar button.topbar-domain-pill, header.topbar button.topbar-brand-btn").first
        if trigger.count() > 0:
            trigger.click()
            page.wait_for_timeout(280)


def ensure_suite_rail_closed(page):
    is_open = page.evaluate("() => document.querySelector('aside.suite-rail')?.classList.contains('is-open') || false")
    if is_open:
        close_btn = page.locator("aside.suite-rail .drawer-close-btn").first
        if close_btn.count() > 0 and close_btn.is_visible():
            close_btn.click()
        else:
            page.keyboard.press("Escape")
        page.wait_for_timeout(250)


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=CHROME_BIN, headless=True)
    context = browser.new_context(viewport={"width": 1440, "height": 900})
    page = context.new_page()

    page.on("console", lambda msg: results["consoleErrors"].append(msg.text) if msg.type == "error" else None)
    page.on("pageerror", lambda err: results["pageErrors"].append(str(err)))
    page.on("requestfailed", lambda req: results["failedRequests"].append({"url": req.url, "failure": str(req.failure)}))

    page.goto(BASE_URL, wait_until="networkidle", timeout=25000)
    wait_for_suite_ready(page, "Metaphysics")
    page.wait_for_timeout(400)

    root_text_len = page.evaluate("() => document.body.innerText.trim().length")
    if root_text_len < 150:
        raise RuntimeError(f"App rendered insufficient content: {root_text_len} chars")

    # Save desktop screenshot in initial default state (1440x900)
    desktop_shot = os.path.join(REVIEW_DIR, "desktop.png")
    page.screenshot(path=desktop_shot, full_page=False)
    results["screenshots"]["desktop"] = desktop_shot
    results["desktopOverflow"] = check_overflow(page, "desktop-initial")

    # 0A. Verify 6-tab single-row TopBar on 1440x900 desktop without clipping
    expected_tabs = [
        "Concepts & Ladder",
        "Chains & Args",
        "Deep-Dive",
        "Patterns & Traps",
        "Argue & Teach",
        "Exam",
    ]
    topbar_eval = page.evaluate(r"""(expectedTabs) => {
        const tabs = Array.from(document.querySelectorAll('header.topbar [role="tab"], .topbar-tabs [role="tab"]'));
        const tabContainer = document.querySelector('header.topbar .topbar-tabs, .topbar-tabs');
        const domainPill = document.querySelector('header.topbar .topbar-domain-pill');
        const scholiaPill = document.querySelector('header.topbar .topbar-scholia-pill');
        const rects = tabs.map((el) => {
            const r = el.getBoundingClientRect();
            return {
                text: (el.innerText || '').trim(),
                top: Math.round(r.top),
                bottom: Math.round(r.bottom),
                left: Math.round(r.left),
                right: Math.round(r.right),
                width: Math.round(r.width),
                height: Math.round(r.height),
                clipped: el.scrollWidth > el.clientWidth + 2,
            };
        });
        const tops = rects.map((r) => r.top);
        const singleRow = rects.length > 0 ? (Math.max(...tops) - Math.min(...tops) <= 14) : false;
        const noTabClipping = rects.length > 0 && rects.every((r) => !r.clipped && r.right <= window.innerWidth && r.left >= 0) &&
            (!tabContainer || tabContainer.scrollWidth <= tabContainer.clientWidth + 2);
        const domainRect = domainPill ? domainPill.getBoundingClientRect() : null;
        const scholiaRect = scholiaPill ? scholiaPill.getBoundingClientRect() : null;
        const guideVisible = Boolean(
            domainRect && domainRect.width > 0 && domainRect.height > 0 && domainRect.right <= window.innerWidth &&
            scholiaRect && scholiaRect.width > 0 && scholiaRect.height > 0 && scholiaRect.right <= window.innerWidth
        );
        const labelsMatched = expectedTabs.every((lbl) => rects.some((r) => r.text.includes(lbl)));
        return {
            tabCount: tabs.length,
            labelsMatched,
            singleRow,
            noTabClipping,
            guideVisible,
            guideText: domainPill ? (domainPill.innerText || '').trim() : null,
            tabs: rects,
        };
    }""", expected_tabs)
    results["topBarCheck"] = {
        **topbar_eval,
        "ok": (
            topbar_eval["tabCount"] == 6
            and topbar_eval["labelsMatched"]
            and topbar_eval["singleRow"]
            and topbar_eval["noTabClipping"]
            and topbar_eval["guideVisible"]
        ),
    }

    # 0B. Verify Concepts & Ladder displays Subfield Atlas + Live Diagnostic Specimen A-D options inside 1440x900
    specimen_eval = page.evaluate(r"""() => {
        const main = document.querySelector('main');
        if (!main) return { specimenVisible: false, optionCount: 0 };
        const mainText = main.innerText || '';
        const specimenVisible = mainText.includes('Live Diagnostic Specimen');
        let opts = Array.from(main.querySelectorAll('[aria-label="Diagnostic specimen options"] button, .specimen-options button, button.specimen-option'));
        if (opts.length === 0) {
            const heading = Array.from(main.querySelectorAll('h2, h3')).find((el) => (el.innerText || '').includes('Live Diagnostic Specimen'));
            const panel = heading ? heading.closest('section, article, div') : null;
            if (panel) {
                opts = Array.from(panel.querySelectorAll('[role="radio"], button.option-btn'));
            }
        }
        const optInfo = opts.map((btn) => {
            const r = btn.getBoundingClientRect();
            return {
                text: (btn.innerText || '').trim().slice(0, 80),
                top: Math.round(r.top),
                bottom: Math.round(r.bottom),
                right: Math.round(r.right),
                visible: r.width > 0 && r.height > 0,
                in1440x900: r.top >= 0 && r.bottom <= 900 && r.right <= 1440,
            };
        });
        const lettersOk = ['A', 'B', 'C', 'D'].every((ltr, idx) => optInfo[idx] && optInfo[idx].text.startsWith(ltr));
        const maxBottom = optInfo.length > 0 ? Math.max(...optInfo.map((o) => o.bottom)) : null;
        return {
            specimenVisible,
            optionCount: optInfo.length,
            lettersOk,
            allVisible: optInfo.length === 4 && optInfo.every((o) => o.visible),
            specimenIn1440x900: optInfo.length === 4 && optInfo.every((o) => o.visible && o.in1440x900),
            maxOptionBottom: maxBottom,
            options: optInfo,
        };
    }""")

    # Test Live Diagnostic Specimen interactivity (post-screenshot so desktop.png stays clean)
    specimen_btn = page.locator("main [aria-label='Diagnostic specimen options'] button, main .specimen-options button, main button.specimen-option").first
    specimen_interactive_ok = False
    if specimen_btn.count() > 0 and specimen_btn.is_visible():
        specimen_btn.click()
        page.wait_for_timeout(200)
        specimen_panel_text = page.evaluate(r"""() => {
            const feedback = document.querySelector('main .specimen-panel .specimen-feedback, main .specimen-feedback');
            if (feedback) return feedback.innerText || '';
            const heading = Array.from(document.querySelectorAll('main h2, main h3')).find((el) => (el.innerText || '').includes('Live Diagnostic Specimen'));
            const panel = heading ? heading.closest('article, section') : document.querySelector('main');
            return panel ? panel.innerText : '';
        }""")
        specimen_interactive_ok = ("Correct" in specimen_panel_text or "Answer (" in specimen_panel_text) and ("[" in specimen_panel_text or "Source" in specimen_panel_text or "Trap" in specimen_panel_text or ":" in specimen_panel_text)

    atlas_eval = page.evaluate(r"""() => {
        const main = document.querySelector('main');
        if (!main) return { subfieldAtlasVisible: false, subfieldCount: 0 };
        let atlas = main.querySelector('.subfield-atlas, [data-testid="subfield-atlas"], [aria-label*="Subfield" i]');
        if (!atlas) {
            const heading = Array.from(main.querySelectorAll('h2, h3, h4, .field-label, .section-title')).find((el) => /subfield\s*atlas|subfields/i.test(el.innerText || ''));
            if (heading) {
                atlas = heading.closest('aside, nav, section, div');
            }
        }
        const rect = atlas ? atlas.getBoundingClientRect() : null;
        const buttons = atlas ? Array.from(atlas.querySelectorAll('button, [role="tab"]')) : Array.from(main.querySelectorAll('[data-subfield]'));
        const nonAllButtons = buttons.filter((b) => !/^all(\s+subfields)?(\s*\(\d+\))?$/i.test((b.innerText || '').trim().split('\n')[0].trim()));
        const mainText = main.innerText || '';
        const hasExpandedConceptFields =
            /operational mechanism/i.test(mainText) &&
            (/intuitive analogy/i.test(mainText) || /nuance/i.test(mainText) || /playbook|argue & teach/i.test(mainText));
        return {
            subfieldAtlasVisible: Boolean(atlas && rect && rect.width > 0 && rect.height > 0),
            subfieldAtlasTop: rect ? Math.round(rect.top) : null,
            subfieldAtlasIn900: Boolean(rect && rect.top < 900),
            totalAtlasButtons: buttons.length,
            subfieldCount: nonAllButtons.length,
            firstSubfieldLabel: nonAllButtons[0] ? (nonAllButtons[0].innerText || '').trim().split('\n')[0] : null,
            hasExpandedConceptFields,
        };
    }""")

    subfield_filter_works = False
    if atlas_eval.get("subfieldCount", 0) > 0:
        clicked_sf = page.evaluate(r"""() => {
            const main = document.querySelector('main');
            if (!main) return false;
            let atlas = main.querySelector('.subfield-atlas, [data-testid="subfield-atlas"], [aria-label*="Subfield" i]');
            if (!atlas) {
                const heading = Array.from(main.querySelectorAll('h2, h3, h4, .field-label, .section-title')).find((el) => /subfield\s*atlas|subfields/i.test(el.innerText || ''));
                if (heading) atlas = heading.closest('aside, nav, section, div');
            }
            const buttons = atlas ? Array.from(atlas.querySelectorAll('button, [role="tab"]')) : Array.from(main.querySelectorAll('[data-subfield]'));
            const target = buttons.find((b) => !/^all(\s+subfields)?(\s*\(\d+\))?$/i.test((b.innerText || '').trim().split('\n')[0].trim()));
            if (!target) return false;
            target.scrollIntoView({ block: 'center' });
            target.click();
            return true;
        }""")
        if clicked_sf:
            page.wait_for_timeout(200)
            after_sf_len = page.evaluate("() => (document.querySelector('main') || document.body).innerText.trim().length")
            subfield_filter_works = after_sf_len > 200
            page.evaluate(r"""() => {
                const main = document.querySelector('main');
                if (!main) return;
                let atlas = main.querySelector('.subfield-atlas, [data-testid="subfield-atlas"], [aria-label*="Subfield" i]');
                if (!atlas) {
                    const heading = Array.from(main.querySelectorAll('h2, h3, h4, .field-label, .section-title')).find((el) => /subfield\s*atlas|subfields/i.test(el.innerText || ''));
                    if (heading) atlas = heading.closest('aside, nav, section, div');
                }
                const buttons = atlas ? Array.from(atlas.querySelectorAll('button, [role="tab"]')) : [];
                const allBtn = buttons.find((b) => /^all(\s+subfields)?(\s*\(\d+\))?$/i.test((b.innerText || '').trim().split('\n')[0].trim()));
                if (allBtn) allBtn.click();
            }""")
            page.wait_for_timeout(150)

    # Capture Subfield Atlas section screenshot (scrolled to atlas)
    atlas_el = page.locator("main .subfield-atlas").first
    if atlas_el.count() > 0:
        atlas_el.scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        atlas_shot = os.path.join(REVIEW_DIR, "atlas.png")
        page.screenshot(path=atlas_shot, full_page=False)
        results["screenshots"]["atlas"] = atlas_shot
        page.evaluate("() => window.scrollTo(0, 0)")
        page.wait_for_timeout(150)

    results["conceptsLadderCheck"] = {
        **specimen_eval,
        "specimenInteractiveOk": specimen_interactive_ok,
        **atlas_eval,
        "subfieldFilterWorks": subfield_filter_works,
        "ok": (
            specimen_eval.get("specimenVisible", False)
            and specimen_eval.get("specimenIn1440x900", False)
            and specimen_interactive_ok
            and atlas_eval.get("subfieldAtlasVisible", False)
            and atlas_eval.get("subfieldCount", 0) >= 6
            and atlas_eval.get("hasExpandedConceptFields", False)
            and subfield_filter_works
        ),
    }

    # 1. Test all 3 Cupertino appearance themes (opening Domains drawer first)
    ensure_suite_rail_open(page)
    drawer_shot = os.path.join(REVIEW_DIR, "drawer.png")
    page.screenshot(path=drawer_shot, full_page=False)
    results["screenshots"]["drawer"] = drawer_shot

    theme_specs = [
        ("obsidian", ["Obsidian", "obsidian"]),
        ("vellum", ["Vellum", "vellum"]),
        ("titanium", ["Titanium", "titanium"]),
    ]
    for theme_id, labels in theme_specs:
        ensure_suite_rail_open(page)
        clicked = click_matching(page, labels, scope_selector="aside.suite-rail")
        if not clicked:
            clicked = click_matching(page, labels)
        if not clicked:
            loc = page.locator(f"[data-theme-choice='{theme_id}'], [data-theme-value='{theme_id}'], button[value='{theme_id}']").first
            if loc.count() > 0:
                loc.click()
                clicked = True
        page.wait_for_timeout(200)
        attr = page.evaluate("() => document.documentElement.getAttribute('data-theme')")
        bg = page.evaluate("() => getComputedStyle(document.body).backgroundColor")
        if theme_id == "obsidian":
            ensure_suite_rail_closed(page)
            page.evaluate("() => window.scrollTo(0, 0)")
            page.wait_for_timeout(150)
            obsidian_shot = os.path.join(REVIEW_DIR, "obsidian.png")
            page.screenshot(path=obsidian_shot, full_page=False)
            results["screenshots"]["obsidian"] = obsidian_shot
        results["themes"][theme_id] = {
            "clicked": clicked,
            "dataTheme": attr,
            "bodyBg": bg,
            "ok": clicked and attr == theme_id,
        }

    # 2. Switch suites across all 5 groups
    suite_probes = [
        ("Core Foundations", ["Metaphysics", "Epistemology"]),
        ("Traditions & Schools", ["Indian Philosophy", "Western Philosophy"]),
        ("Mind, Brain & Phenomenology", ["Phenomenology", "Consciousness Studies", "Philosophy of Mind"]),
        ("Science, Tech & AI", ["Philosophy of AI", "AI Ethics & Alignment", "Philosophy of Science"]),
        ("Society, Applied & Emerging", ["Political Philosophy", "Emerging Fields", "Applied Philosophy"]),
    ]
    for group_name, candidates in suite_probes:
        ensure_suite_rail_open(page)
        switched = False
        chosen = None
        for name in candidates:
            loc = page.locator("aside.suite-rail").locator(f"button:has-text('{name}')").first
            if loc.count() == 0:
                loc = page.locator("aside, nav").locator(f"button:has-text('{name}')").first
            if loc.count() > 0 and loc.is_visible():
                loc.click()
                chosen = name
                switched = True
                break
        if switched and chosen:
            wait_for_suite_ready(page, chosen)
            page.wait_for_timeout(250)
        body_text = page.evaluate("() => (document.querySelector('main') || document.body).innerText")
        overflow = check_overflow(page, f"suite-{group_name}")
        results["suites"][group_name] = {
            "chosen": chosen,
            "switched": switched,
            "rendered": bool(chosen and chosen.lower() in body_text.lower()),
            "overflowOk": overflow["ok"],
            "scrollWidth": overflow["scrollWidth"],
            "innerWidth": overflow["innerWidth"],
        }

    # Switch back to Metaphysics for consistent 6-tab & Exam checks
    ensure_suite_rail_open(page)
    meta_btn = page.locator("aside.suite-rail button:has-text('Metaphysics')").first
    if meta_btn.count() > 0:
        meta_btn.click()
    else:
        click_matching(page, ["Metaphysics"])
    wait_for_suite_ready(page, "Metaphysics")
    ensure_suite_rail_closed(page)
    page.wait_for_timeout(250)

    # 3. Switch all 6 v2.0 workbench tabs
    tab_names = [
        "Concepts & Ladder",
        "Chains & Args",
        "Deep-Dive",
        "Patterns & Traps",
        "Argue & Teach",
        "Exam",
    ]
    for tab in tab_names:
        clicked = click_topbar_tab(page, tab)
        page.wait_for_timeout(300)
        overflow = check_overflow(page, f"tab-{tab}")
        tab_info = page.evaluate(r"""(tabLabel) => {
            const main = document.querySelector('main') || document.body;
            const mainText = (main.innerText || '').trim();
            const activeTab = Array.from(document.querySelectorAll('header.topbar [role="tab"]'))
                .find((el) => (el.innerText || '').includes(tabLabel));
            const selected = activeTab ? activeTab.getAttribute('aria-selected') === 'true' : false;
            return {
                mainLen: mainText.length,
                selected,
                hasArgueContent: /socratic|novice|debate|recall/i.test(mainText),
                hasDeepDiveContent: /protocol|worked case|phase/i.test(mainText),
                hasPatternsContent: /pattern|distractor|trap/i.test(mainText),
            };
        }""", tab)
        extra_ok = True
        if tab == "Argue & Teach":
            extra_ok = tab_info["hasArgueContent"]
        elif tab == "Deep-Dive":
            extra_ok = tab_info["hasDeepDiveContent"]
        elif tab == "Patterns & Traps":
            extra_ok = tab_info["hasPatternsContent"]

        if tab == "Argue & Teach":
            argue_shot = os.path.join(REVIEW_DIR, "argue.png")
            page.screenshot(path=argue_shot, full_page=False)
            results["screenshots"]["argue"] = argue_shot

        results["tabs"][tab] = {
            "clicked": clicked,
            "selected": tab_info["selected"],
            "contentLength": tab_info["mainLen"],
            "overflowOk": overflow["ok"],
            "scrollWidth": overflow["scrollWidth"],
            "innerWidth": overflow["innerWidth"],
            "extraContentOk": extra_ok,
            "ok": clicked and tab_info["selected"] and tab_info["mainLen"] > 150 and overflow["ok"] and extra_ok,
        }

    # 4. Exam checks: 250-Q bank, Set II (51-100) switching, and 3-option distractor analysis
    initial_exam_text = page.evaluate("() => (document.querySelector('main') || document.body).innerText")
    bank_250_detected = "250" in initial_exam_text

    # Ensure Study / Instant mode so selecting an option reveals justification & distractors immediately
    click_matching(page, ["Untimed Study", "Study Mode", "Instant"], scope_selector="main")
    page.wait_for_timeout(200)

    # Switch to Set II (51-100)
    set2_clicked = click_matching(page, ["Set II", "51–100", "51-100"], scope_selector="main")
    if not set2_clicked:
        set2_clicked = page.evaluate(r"""() => {
            const selects = Array.from(document.querySelectorAll('main select'));
            for (const sel of selects) {
                const opt = Array.from(sel.options).find((o) => /set\s*ii|51[-–]100/i.test(o.text));
                if (opt) {
                    sel.value = opt.value;
                    sel.dispatchEvent(new Event('change', { bubbles: true }));
                    return true;
                }
            }
            return false;
        }""")
    page.wait_for_timeout(300)

    after_set2_text = page.evaluate("() => (document.querySelector('main') || document.body).innerText")
    has_q51_to_100 = bool(re.search(r"\bQ0?(5[1-9]|[6-9]\d|100)\b", after_set2_text))
    has_cell_51 = page.locator("main .question-matrix button:text-is('51'), main button:text-is('51')").count() > 0
    set2_switched = set2_clicked and (has_q51_to_100 or has_cell_51)

    # Pick first answer option on active Set II question (e.g., Q51)
    option_loc = page.locator("main button[data-option-index], main [data-testid='exam-option'], main button.exam-option, main .options-list button").first
    if option_loc.count() == 0:
        option_loc = page.locator("main [role='radio'], main [role='radiogroup'] button").first
    if option_loc.count() == 0:
        option_loc = page.locator("main").locator("button:has-text('A.'), button:has-text('B.')").first

    option_clicked = False
    if option_loc.count() > 0:
        option_loc.click()
        option_clicked = True
        page.wait_for_timeout(350)

    exam_text = page.evaluate("() => (document.querySelector('main') || document.body).innerText")
    if "Distractor" not in exam_text and "Why Tempting" not in exam_text and "Why tempting" not in exam_text and "Refutation" not in exam_text:
        click_matching(page, ["Check Answer", "Reveal", "Submit Answer", "Grade"], scope_selector="main")
        page.wait_for_timeout(350)
        exam_text = page.evaluate("() => (document.querySelector('main') || document.body).innerText")

    distractor_cards = page.locator("main [data-distractor-index], main [data-testid='distractor-item'], main .distractor-row").count()
    has_correct_expl = (
        ("Correct" in exam_text and ("Explanation" in exam_text or "Justification" in exam_text))
        or ("Correct Answer" in exam_text)
        or ("Source anchor" in exam_text)
    )
    refutation_hits = exam_text.count("Refutation") + exam_text.count("refutation")
    tempting_hits = (
        exam_text.count("Why Tempting")
        + exam_text.count("Why tempting")
        + exam_text.count("Tempting")
        + exam_text.count("Trap")
    )
    distractor_count_ok = (distractor_cards >= 3) or (refutation_hits >= 3) or (tempting_hits >= 3)
    has_teaching_takeaway = ("How to Explain" in exam_text) or ("Teaching Takeaway" in exam_text) or ("Takeaway" in exam_text)

    exam_shot = os.path.join(REVIEW_DIR, "exam.png")
    page.screenshot(path=exam_shot, full_page=False)
    results["screenshots"]["exam"] = exam_shot

    results["examCheck"] = {
        "bank250Detected": bank_250_detected,
        "set2Clicked": set2_clicked,
        "set2Switched": set2_switched,
        "hasQ51To100": has_q51_to_100,
        "hasCell51": has_cell_51,
        "optionClicked": option_clicked,
        "hasCorrectExplanation": has_correct_expl,
        "hasTeachingTakeaway": has_teaching_takeaway,
        "distractorCardsCount": distractor_cards,
        "refutationHits": refutation_hits,
        "temptingHits": tempting_hits,
        "distractorAnalysis3Ok": distractor_count_ok,
        "ok": (
            bank_250_detected
            and set2_switched
            and option_clicked
            and has_correct_expl
            and distractor_count_ok
        ),
    }

    # 4b. RichText verification & Typography Control verification
    ensure_suite_rail_open(page)
    page.locator("aside.suite-rail button:has-text('Logic & Hetuvidya')").first.click()
    wait_for_suite_ready(page, "Logic")
    ensure_suite_rail_closed(page)
    click_topbar_tab(page, "Concepts & Ladder")
    page.wait_for_timeout(300)
    expand_all_btn = page.locator("main button:has-text('Expand All Analysis')").first
    if expand_all_btn.count() > 0 and expand_all_btn.is_visible():
        expand_all_btn.click()
        page.wait_for_timeout(200)
    rich_stats = page.evaluate(r"""() => {
        const text = (document.querySelector('main') || document.body).innerText;
        const emCount = document.querySelectorAll('main em.rt-em').length;
        const codeCount = document.querySelectorAll('main code.rt-code').length;
        const strongCount = document.querySelectorAll('main strong.rt-strong').length;
        const rawBold = /\*\*[^*\n]+\*\*/.test(text);
        const rawItalic = /(?:^|\s)\*[A-Za-z][^*\n]{2,40}\*(?=\s|[.,;:!?)])/.test(text);
        return { emCount, codeCount, strongCount, rawBold, rawItalic };
    }""")
    results["richTextCheck"] = {
        **rich_stats,
        "ok": rich_stats["emCount"] > 5 and rich_stats["codeCount"] > 5 and not rich_stats["rawBold"] and not rich_stats["rawItalic"],
    }

    typo_btn = page.locator("header.topbar button[aria-label='Typography controls']")
    typo_btn.click()
    page.wait_for_timeout(200)
    dialog_open = page.locator("header.topbar [role='dialog']").count() > 0
    page.locator(".typo-popover [aria-label='Typography scope'] button:has-text('Whole Studio UI')").click()
    page.locator(".typo-popover [aria-label='Reading typeface'] button:has-text('Lora')").click()
    page.locator(".typo-popover [aria-label='Heading typeface'] button:has-text('Playfair')").click()
    page.locator(".typo-popover [aria-label='Reading text size'] button:text-is('XXL')").click()
    page.locator(".typo-popover [aria-label='Font weight'] button:text-is('500')").click()
    page.locator(".typo-popover [aria-label='Prose alignment'] button:has-text('Justify')").click()
    page.locator(".typo-popover [aria-label='Letter spacing'] button:has-text('Open')").click()
    page.locator(".typo-popover [aria-label='Line spacing'] button:has-text('Airy')").click()
    page.locator(".typo-popover [aria-label='Reading column width'] button:has-text('Wide')").click()
    page.wait_for_timeout(150)
    typo_shot = os.path.join(REVIEW_DIR, "typo.png")
    page.screenshot(path=typo_shot, full_page=False)
    results["screenshots"]["typo"] = typo_shot
    typo_attrs = page.evaluate("""() => ({
        font: document.documentElement.getAttribute('data-typo-font'),
        heading: document.documentElement.getAttribute('data-typo-heading'),
        scope: document.documentElement.getAttribute('data-typo-scope'),
        size: document.documentElement.getAttribute('data-typo-size'),
        weight: document.documentElement.getAttribute('data-typo-weight'),
        align: document.documentElement.getAttribute('data-typo-align'),
        tracking: document.documentElement.getAttribute('data-typo-tracking'),
        leading: document.documentElement.getAttribute('data-typo-leading'),
        measure: document.documentElement.getAttribute('data-typo-measure'),
    })""")
    page.locator(".typo-popover button:has-text('Reset')").click()
    page.locator(".typo-popover button[aria-label='Close typography controls']").click()
    page.wait_for_timeout(150)
    typo_reset_size = page.evaluate("() => document.documentElement.getAttribute('data-typo-size')")
    results["typographyCheck"] = {
        "dialogOpened": dialog_open,
        "applied": typo_attrs,
        "resetSize": typo_reset_size,
        "ok": (
            dialog_open
            and typo_attrs["font"] == "lora"
            and typo_attrs["heading"] == "playfair"
            and typo_attrs["scope"] == "global"
            and typo_attrs["size"] == "xlarge"
            and typo_attrs["weight"] == "medium"
            and typo_attrs["align"] == "justify"
            and typo_attrs["tracking"] == "open"
            and typo_attrs["leading"] == "airy"
            and typo_attrs["measure"] == "wide"
            and typo_reset_size == "standard"
        ),
    }

    # 5. Mobile viewport check (390x844)
    mobile_ctx = browser.new_context(viewport={"width": 390, "height": 844})
    m_page = mobile_ctx.new_page()
    m_page.on("console", lambda msg: results["consoleErrors"].append(f"[mobile] {msg.text}") if msg.type == "error" else None)
    m_page.on("pageerror", lambda err: results["pageErrors"].append(f"[mobile] {err}"))
    m_page.on("requestfailed", lambda req: results["failedRequests"].append({"url": f"[mobile] {req.url}", "failure": str(req.failure)}))

    m_page.goto(BASE_URL, wait_until="networkidle", timeout=25000)
    wait_for_suite_ready(m_page, "Metaphysics")
    m_page.wait_for_timeout(400)

    mobile_shot = os.path.join(REVIEW_DIR, "mobile.png")
    m_page.screenshot(path=mobile_shot, full_page=False)
    results["screenshots"]["mobile"] = mobile_shot
    results["mobileOverflow"] = check_overflow(m_page, "mobile-390x844")

    mobile_tab_count = m_page.locator("header.topbar [role='tab'], .topbar-tabs [role='tab']").count()
    results["mobileCheck"] = {
        "tabCount": mobile_tab_count,
        "overflowOk": results["mobileOverflow"]["ok"],
        "ok": mobile_tab_count == 6 and results["mobileOverflow"]["ok"],
    }

    mobile_ctx.close()
    context.close()
    browser.close()

all_themes_ok = all(v["ok"] for v in results["themes"].values())
all_suites_ok = all(v["switched"] and v["rendered"] and v["overflowOk"] for v in results["suites"].values())
all_tabs_ok = all(v["ok"] for v in results["tabs"].values())
no_errors = len(results["consoleErrors"]) == 0 and len(results["pageErrors"]) == 0 and len(results["failedRequests"]) == 0
overflow_ok = results["desktopOverflow"]["ok"] and results["mobileOverflow"]["ok"]

results["passed"] = (
    results["topBarCheck"]["ok"]
    and results["conceptsLadderCheck"]["ok"]
    and all_themes_ok
    and all_suites_ok
    and all_tabs_ok
    and results["examCheck"]["ok"]
    and results["richTextCheck"]["ok"]
    and results["typographyCheck"]["ok"]
    and results["mobileCheck"]["ok"]
    and no_errors
    and overflow_ok
)

print(json.dumps(results, indent=2))
if not results["passed"]:
    sys.exit(1)
`;

async function main() {
  let serverProc = null;
  try {
    if (!externalUrlArg) {
      serverProc = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'], {
        cwd: ROOT,
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      await waitForServer(BASE_URL, 15000);
    }

    const py = spawn(PYTHON_BIN, ['-c', PYTHON_AUDIT_SCRIPT, BASE_URL, CHROME_BIN, REVIEW_DIR], {
      cwd: ROOT,
      stdio: 'inherit',
    });

    const exitCode = await new Promise((resolve) => py.on('close', resolve));
    if (exitCode !== 0) {
      process.exitCode = exitCode;
    }
  } finally {
    if (serverProc && !serverProc.killed) {
      serverProc.kill('SIGTERM');
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
