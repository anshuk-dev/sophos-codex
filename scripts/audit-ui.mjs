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

const PYTHON_AUDIT_SCRIPT = `
import json
import sys
import os
from playwright.sync_api import sync_playwright

BASE_URL = sys.argv[1]
CHROME_BIN = sys.argv[2]
REVIEW_DIR = sys.argv[3]

results = {
    "url": BASE_URL,
    "consoleErrors": [],
    "pageErrors": [],
    "failedRequests": [],
    "themes": {},
    "suites": {},
    "tabs": {},
    "examCheck": {},
    "desktopOverflow": None,
    "mobileOverflow": None,
    "screenshots": {},
    "passed": False,
}

def check_overflow(page, label):
    metrics = page.evaluate("""() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        bodyScrollWidth: document.body ? document.body.scrollWidth : 0,
        clientWidth: document.documentElement.clientWidth,
    })""")
    ok = metrics["scrollWidth"] <= metrics["innerWidth"]
    return {"label": label, "ok": ok, **metrics}

def click_matching(page, patterns, timeout=5000):
    for pat in patterns:
        loc = page.get_by_role("button", name=pat).first
        if loc.count() > 0 and loc.is_visible():
            loc.click(timeout=timeout)
            return True
    for pat in patterns:
        loc = page.get_by_role("tab", name=pat).first
        if loc.count() > 0 and loc.is_visible():
            loc.click(timeout=timeout)
            return True
    for pat in patterns:
        loc = page.locator(f"button:has-text('{pat}'), [role='tab']:has-text('{pat}'), label:has-text('{pat}')").first
        if loc.count() > 0 and loc.is_visible():
            loc.click(timeout=timeout)
            return True
    return False

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=CHROME_BIN, headless=True)
    context = browser.new_context(viewport={"width": 1440, "height": 900})
    page = context.new_page()

    page.on("console", lambda msg: results["consoleErrors"].append(msg.text) if msg.type == "error" else None)
    page.on("pageerror", lambda err: results["pageErrors"].append(str(err)))
    page.on("requestfailed", lambda req: results["failedRequests"].append({"url": req.url, "failure": str(req.failure)}))

    page.goto(BASE_URL, wait_until="networkidle", timeout=20000)
    page.wait_for_timeout(800)

    # Verify root rendered non-empty content
    root_text_len = page.evaluate("() => document.body.innerText.trim().length")
    if root_text_len < 100:
        raise RuntimeError(f"App rendered insufficient content: {root_text_len} chars")

    # Save desktop screenshot in default theme
    desktop_shot = os.path.join(REVIEW_DIR, "desktop.png")
    page.screenshot(path=desktop_shot, full_page=False)
    results["screenshots"]["desktop"] = desktop_shot
    results["desktopOverflow"] = check_overflow(page, "desktop-initial")

    # 1. Test all 3 mood themes
    theme_specs = [
        ("clarendon", ["Clarendon", "clarendon"]),
        ("lexicon", ["Lexicon", "lexicon"]),
        ("bodleian", ["Bodleian", "bodleian"]),
    ]
    for theme_id, labels in theme_specs:
        clicked = click_matching(page, labels)
        if not clicked:
            # Try selector by data attribute
            loc = page.locator(f"[data-theme-choice='{theme_id}'], [data-theme-value='{theme_id}'], button[value='{theme_id}']").first
            if loc.count() > 0:
                loc.click()
                clicked = True
        page.wait_for_timeout(200)
        attr = page.evaluate("() => document.documentElement.getAttribute('data-theme')")
        bg = page.evaluate("() => getComputedStyle(document.body).backgroundColor")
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
        ("Science, Tech & AI", ["Philosophy of AI", "AI Ethics", "Philosophy of Science"]),
        ("Society, Applied & Emerging", ["Political Philosophy", "Emerging Fields", "Applied Philosophy"]),
    ]
    for group_name, candidates in suite_probes:
        switched = False
        chosen = None
        for name in candidates:
            loc = page.locator("aside, nav").locator(f"button:has-text('{name}')").first
            if loc.count() == 0:
                loc = page.locator(f"button:has-text('{name}')").first
            if loc.count() > 0 and loc.is_visible():
                loc.click()
                chosen = name
                switched = True
                break
        page.wait_for_timeout(500)
        body_text = page.evaluate("() => document.body.innerText")
        overflow = check_overflow(page, f"suite-{group_name}")
        results["suites"][group_name] = {
            "chosen": chosen,
            "switched": switched,
            "rendered": bool(chosen and chosen.lower() in body_text.lower()),
            "overflowOk": overflow["ok"],
            "scrollWidth": overflow["scrollWidth"],
            "innerWidth": overflow["innerWidth"],
        }

    # Switch back to Metaphysics for consistent tab & exam checks
    click_matching(page, ["Metaphysics"])
    page.wait_for_timeout(500)

    # 3. Switch all 5 workbench tabs
    tab_names = [
        "Concepts & Ladder",
        "Chains & Arguments",
        "Operational Deep-Dive",
        "Patterns & Distractors",
        "50-Q Mastery Exam",
    ]
    for tab in tab_names:
        clicked = click_matching(page, [tab])
        page.wait_for_timeout(300)
        overflow = check_overflow(page, f"tab-{tab}")
        main_len = page.evaluate("() => (document.querySelector('main') || document.body).innerText.trim().length")
        results["tabs"][tab] = {
            "clicked": clicked,
            "contentLength": main_len,
            "overflowOk": overflow["ok"],
            "scrollWidth": overflow["scrollWidth"],
            "innerWidth": overflow["innerWidth"],
            "ok": clicked and main_len > 150 and overflow["ok"],
        }

    # 4. Take an exam question, verify Correct Explanation + all 3 Distractor Analyses render
    # Ensure Study / Instant mode if mode toggle exists
    click_matching(page, ["Untimed Study", "Study Mode", "Instant"])
    page.wait_for_timeout(200)

    # Pick first answer option inside main
    option_loc = page.locator("main button[data-option-index], main [data-testid='exam-option'], main button.exam-option").first
    if option_loc.count() == 0:
        # Fallback: locate option buttons inside the question option list (usually A. / B. / C. / D. or radio/button inside main)
        option_loc = page.locator("main").locator("button:has-text('A.'), button:has-text('B.')").first
    if option_loc.count() == 0:
        # Second fallback: look for buttons inside a radiogroup or option list
        option_loc = page.locator("main [role='radio'], main [role='radiogroup'] button").first

    option_clicked = False
    if option_loc.count() > 0:
        option_loc.click()
        option_clicked = True
        page.wait_for_timeout(350)

    # If there is an explicit Check / Reveal / Submit Answer button, click it if explanation isn't visible yet
    exam_text = page.evaluate("() => (document.querySelector('main') || document.body).innerText")
    if "Distractor" not in exam_text and "Why Tempting" not in exam_text and "Refutation" not in exam_text:
        click_matching(page, ["Check Answer", "Reveal", "Submit Answer", "Grade"])
        page.wait_for_timeout(350)
        exam_text = page.evaluate("() => (document.querySelector('main') || document.body).innerText")

    distractor_cards = page.locator("main [data-distractor-index], main [data-testid='distractor-item']").count()
    # Text heuristic if no data attributes were used
    has_correct_expl = ("Correct" in exam_text and "Explanation" in exam_text) or ("Correct Answer" in exam_text) or ("Source" in exam_text)
    refutation_hits = exam_text.count("Refutation") + exam_text.count("refutation")
    tempting_hits = exam_text.count("Why Tempting") + exam_text.count("Tempting") + exam_text.count("Trap")
    distractor_count_ok = (distractor_cards >= 3) or (refutation_hits >= 3) or (tempting_hits >= 3)

    results["examCheck"] = {
        "optionClicked": option_clicked,
        "hasCorrectExplanation": has_correct_expl,
        "distractorCardsCount": distractor_cards,
        "refutationHits": refutation_hits,
        "temptingHits": tempting_hits,
        "distractorAnalysis3Ok": distractor_count_ok,
        "ok": option_clicked and has_correct_expl and distractor_count_ok,
    }

    # 5. Mobile viewport check (390x844)
    mobile_ctx = browser.new_context(viewport={"width": 390, "height": 844})
    m_page = mobile_ctx.new_page()
    m_page.on("console", lambda msg: results["consoleErrors"].append(f"[mobile] {msg.text}") if msg.type == "error" else None)
    m_page.on("pageerror", lambda err: results["pageErrors"].append(f"[mobile] {err}"))
    m_page.goto(BASE_URL, wait_until="networkidle", timeout=20000)
    m_page.wait_for_timeout(800)

    mobile_shot = os.path.join(REVIEW_DIR, "mobile.png")
    m_page.screenshot(path=mobile_shot, full_page=False)
    results["screenshots"]["mobile"] = mobile_shot
    results["mobileOverflow"] = check_overflow(m_page, "mobile-390x844")

    mobile_ctx.close()
    context.close()
    browser.close()

all_themes_ok = all(v["ok"] for v in results["themes"].values())
all_suites_ok = all(v["switched"] and v["rendered"] and v["overflowOk"] for v in results["suites"].values())
all_tabs_ok = all(v["ok"] for v in results["tabs"].values())
no_errors = len(results["consoleErrors"]) == 0 and len(results["pageErrors"]) == 0 and len(results["failedRequests"]) == 0
overflow_ok = results["desktopOverflow"]["ok"] and results["mobileOverflow"]["ok"]

results["passed"] = all_themes_ok and all_suites_ok and all_tabs_ok and results["examCheck"]["ok"] and no_errors and overflow_ok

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
