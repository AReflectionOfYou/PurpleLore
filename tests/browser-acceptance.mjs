// Browser checks for PurpleLore. Plays the game in headless Chromium and checks every screen.
//
//   node tests/browser-acceptance.mjs                 (the copy on disk, as a double-click opens it)
//   node tests/browser-acceptance.mjs https://areflectionofyou.github.io/PurpleLore/   (the live game)
//
// A second argument names a folder for screenshots. Needs patchright or playwright with Chromium.

import { readFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const URL_ = process.argv[2] || pathToFileURL(join(ROOT, 'index.html')).href;
const SHOTS = process.argv[3] || null;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

function loadChromium() {
  const roots = [process.cwd() + '/'];
  try { roots.unshift(JSON.parse(readFileSync(join(homedir(), '.codegpt', 'runtime.json'), 'utf8')).modulesRoot); } catch { /* none */ }
  for (const r of roots) for (const n of ['patchright', 'playwright']) { try { return createRequire(r)(n).chromium; } catch { /* next */ } }
  throw new Error('Install playwright (npm i -D playwright) to run these checks.');
}
function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const cache = join(homedir(), 'Library', 'Caches', 'ms-playwright');
  if (existsSync(cache)) {
    for (const d of readdirSync(cache).filter((x) => /^chromium-\d+$/.test(x)).sort().reverse()) {
      const p = join(cache, d, 'chrome-mac-arm64', 'Google Chrome for Testing.app', 'Contents', 'MacOS', 'Google Chrome for Testing');
      if (existsSync(p)) return p;
    }
  }
  return undefined;
}

const results = [];
function check(name, ok, detail) {
  results.push(!!ok);
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok || detail === undefined ? '' : '  ' + JSON.stringify(detail)));
}

const quiz = (() => { const w = {}; new Function('window', readFileSync(join(ROOT, 'quiz.js'), 'utf8'))(w); return w.LORE_QUIZ; })();
const NOTICE = 'A fan-made game. Not affiliated with or endorsed by the Minnesota Vikings or the NFL.';
const G = '\u{1F7E9}', W = '\u2B1C';

const browser = await loadChromium().launch({ headless: true, executablePath: chromePath() });
const errors = [];
async function newPage(viewport, scheme = 'light') {
  const ctx = await browser.newContext({ viewport, colorScheme: scheme, hasTouch: true, isMobile: viewport.width < 500 });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  return page;
}
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, name + '.png'), fullPage: true }); };

async function play(page, plan, onEach) {
  for (let i = 0; i < 15; i++) {
    const q = quiz.questions[i];
    const shown = (await page.textContent('h1')).trim();
    if (shown !== q.question) check(`question ${i + 1} is in order`, false, shown);
    const pick = plan[i] ? q.answer : q.options.find((o) => o !== q.answer);
    await page.locator('.lore-option').nth(q.options.indexOf(pick)).click();
    if (onEach) await onEach(i, q);
    await page.click('.lore-feedback .lore-primary');
  }
}

try {
  // Phone sizes, light and dark: the start screen fits, nothing scrolls sideways.
  for (const [w, h] of [[320, 568], [375, 667], [390, 844]]) {
    for (const scheme of ['light', 'dark']) {
      const page = await newPage({ width: w, height: h }, scheme);
      await page.goto(URL_);
      const tag = `${w}x${h} ${scheme}`;
      const start = await page.locator('.lore-primary').boundingBox();
      check(`${tag}: Start visible without scrolling`, start && start.y + start.height <= h, start);
      check(`${tag}: no sideways scrolling on the start screen`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (w === 375) await shot(page, `start-${scheme}`);
      await page.click('text=Start');
      let wide = true;
      await play(page, quiz.questions.map((_, i) => i % 2 === 0), async (i) => {
        if (!(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))) wide = false;
        if (w === 375 && i === 8) await shot(page, `answered-${scheme}`);
      });
      check(`${tag}: no sideways scrolling on any question`, wide);
      check(`${tag}: no sideways scrolling on the results`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (w === 375) await shot(page, `results-${scheme}`);
      await page.context().close();
    }
  }

  // The start screen, then one full game with a known score.
  const page = await newPage({ width: 390, height: 844 });
  await page.goto(URL_);
  check('the title is PurpleLore', (await page.title()) === 'PurpleLore');
  const startText = await page.textContent('main');
  check('the start screen has the intro', startText.includes(quiz.intro));
  check('the start screen has the caption', startText.includes(quiz.caption));
  check('the start screen has the unaffiliated notice', startText.includes(NOTICE));
  check('the start screen has the copyright line', startText.includes('\u00A9 2026 Michael A. Heroux. Code under MIT, content under CC BY 4.0.'));
  check('the page has no images other than the tab icon', (await page.locator('img, svg, picture, video').count()) === 0);
  await page.click('text=Start');

  // Right on 1-5, 7, 9, 10, 12, 15: 10 of 15.
  const plan = [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1].map(Boolean);
  const tiersSeen = [];
  let sourcesOk = true, factsOk = true;
  await play(page, plan, async (i, q) => {
    tiersSeen.push((await page.textContent('.lore-tier')).trim());
    const verdict = (await page.textContent('.lore-verdict')).trim();
    if (verdict !== (plan[i] ? '\u2713 Correct' : '\u2717 Not quite')) check(`verdict on question ${i + 1}`, false, verdict);
    if ((await page.textContent('.lore-fact')).trim() !== q.fact) factsOk = false;
    const links = await page.evaluate(() => [...document.querySelectorAll('.lore-sources a')].map((a) => [a.href, a.target]));
    if (links.length !== q.sources.length || !links.every(([href, t], k) => href === q.sources[k].url && t === '_blank')) sourcesOk = false;
    if (!plan[i]) {
      const marked = (await page.textContent('.lore-option.lore-right')).trim();
      if (!marked.startsWith(q.answer)) check(`right answer marked on question ${i + 1}`, false, marked);
    }
  });
  check('questions run easy, then famous eras, then deep cuts',
    JSON.stringify(tiersSeen) === JSON.stringify([...Array(5).fill('Easy'), ...Array(5).fill('Famous eras'), ...Array(5).fill('Deep cuts')]), tiersSeen);
  check('each answer shows its fact', factsOk);
  check('each answer shows its source links, opening in a new tab', sourcesOk);
  check('the score is 10 out of 15', (await page.textContent('h1')).trim() === '10 out of 15');
  check('the title for 10 is Season Ticket Holder', (await page.textContent('.lore-title')).trim() === 'Season Ticket Holder');
  const rows = await page.evaluate(() => [...document.querySelectorAll('.lore-squares')].map((r) => r.getAttribute('aria-label')));
  check('each row matches its tier', JSON.stringify(rows) === JSON.stringify(['Easy: 5 of 5 right', 'Famous eras: 3 of 5 right', 'Deep cuts: 2 of 5 right']), rows);
  check('the results show the unaffiliated notice', (await page.textContent('main')).includes(NOTICE));

  const expected = ['PurpleLore: 10/15', 'Season Ticket Holder', G + G + G + G + G, W + G + W + G + G, W + G + W + W + G, 'https://areflectionofyou.github.io/PurpleLore/'].join('\n');
  // Record what the game copies: a script tag runs in the page itself and replaces the clipboard.
  await page.evaluate(() => {
    const s = document.createElement('script');
    s.textContent = "Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: function (t) { document.documentElement.dataset.copied = t; return Promise.resolve(); } } });";
    document.head.appendChild(s);
  });
  await page.click('text=Copy results');
  await page.waitForSelector('.lore-status p');
  const copied = await page.evaluate(() => document.documentElement.dataset.copied || null);
  check('Copy results gives the share text in the agreed shape', copied === expected, copied);
  if (copied) {
    const leaks = quiz.questions.flatMap((q) => [q.question, q.fact, ...q.options]).filter((t) => copied.includes(t));
    check('the share text gives away no question, option or fact', leaks.length === 0, leaks);
  }
  await page.click('text=Play again');
  check('Play again starts a fresh game at question 1', (await page.textContent('.lore-progress')).includes('Question 1 of 15'));
  await page.context().close();

  check('no page errors or console errors', errors.length === 0, errors);
} finally {
  await browser.close();
}

const failed = results.filter((r) => !r).length;
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
