import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const port = 9363;
const baseUrl = pathToFileURL(resolve(process.cwd(), 'index.html')).href;
const sleep = (ms) => new Promise((resolveSleep) => setTimeout(resolveSleep, ms));
const chrome = spawn('chromium', ['--headless', '--no-sandbox', '--disable-gpu', '--allow-file-access-from-files', `--remote-debugging-port=${port}`, '--user-data-dir=/tmp/id-lower-difficulty-audit', 'about:blank'], { stdio: 'ignore' });
async function targetUrl() { for (let attempt = 0; attempt < 50; attempt += 1) { try { const targets = await fetch(`http://127.0.0.1:${port}/json`).then((response) => response.json()); const page = targets.find((target) => target.type === 'page'); if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl; } catch {} await sleep(120); } throw new Error('無法連接自動化瀏覽器。'); }
function connect(url) { return new Promise((resolveConnect, reject) => { const socket = new WebSocket(url); const pending = new Map(); let id = 0; socket.addEventListener('open', () => resolveConnect({ call(method, params = {}) { const requestId = ++id; socket.send(JSON.stringify({ id: requestId, method, params })); return new Promise((done, fail) => pending.set(requestId, { resolve: done, reject: fail })); }, close() { socket.close(); } })); socket.addEventListener('message', ({ data }) => { const message = JSON.parse(data); if (!message.id || !pending.has(message.id)) return; const item = pending.get(message.id); pending.delete(message.id); message.error ? item.reject(new Error(message.error.message)) : item.resolve(message.result); }); socket.addEventListener('error', () => reject(new Error('自動化瀏覽器連線失敗。'))); }); }
async function evaluate(client, expression) { const result = await client.call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); return result.result.value; }
try {
  const client = await connect(await targetUrl());
  await client.call('Page.enable');
  await client.call('Page.navigate', { url: `${baseUrl}?idLowerDifficultyAudit=${Date.now()}` });
  await sleep(1200);
  const api = await evaluate(client, `(() => { const cards = window.ID_FIFTEEN_CATALOGUE_LAB?.activityCards('lower') || []; return { count: cards.length, allEight: cards.every((card) => card.rounds?.length === 8), allLevels: cards.every((card) => card.difficultyLevels?.map((level) => level.id).join(',') === 'guided,practice,independent'), shapeMatch: cards[0]?.interaction === 'shape-match', oneStepMatch: cards[1]?.interaction === 'one-step', titles: cards.map((card) => card.title) }; })()`);
  await evaluate(client, `(() => { document.querySelector('.pathway-card[data-type="2"]')?.click(); document.querySelector('.level-button[data-stage="lower"]')?.click(); document.querySelector('[data-id-fifteen-direct]')?.click(); })()`);
  await sleep(100);
  const menu = await evaluate(client, `({ cards: document.querySelectorAll('[data-id15-activity]').length, difficultyOnMenu: (document.body.innerText || '').includes('三種難度') })`);
  await evaluate(client, `document.querySelector('[data-id15-activity]')?.click()`);
  await sleep(50);
  const difficultyButtons = await evaluate(client, `(() => [...document.querySelectorAll('[data-id15-difficulty]')].map((button) => ({ id: button.dataset.id15Difficulty, pressed: button.getAttribute('aria-pressed'), text: button.innerText })))()`);
  const levels = {};
  for (const id of ['guided', 'practice', 'independent']) {
    await evaluate(client, `document.querySelector('[data-id15-difficulty="${id}"]')?.click()`);
    await sleep(30);
    await evaluate(client, 'document.querySelector("#id15Start")?.click()');
    await sleep(45);
    levels[id] = await evaluate(client, `(() => ({ choices: document.querySelectorAll('[data-id15-answer]').length, note: document.querySelector('.id15-level-note')?.textContent || '', hint: Boolean(document.querySelector('#id15Hint')), options: [...document.querySelectorAll('[data-id15-answer]')].map((button) => button.textContent.trim()), shapeVisuals: document.querySelectorAll('.id15-shape-preview').length }))()`);
    await evaluate(client, 'document.querySelector("#id15Back")?.click()');
    await sleep(30);
    await evaluate(client, 'document.querySelector("[data-id15-activity]")?.click()');
    await sleep(30);
  }
  await evaluate(client, 'document.querySelector("#id15Back")?.click()');
  await sleep(30);
  await evaluate(client, 'document.querySelectorAll("[data-id15-activity]")[1]?.click()');
  await sleep(30);
  await evaluate(client, `document.querySelector('[data-id15-difficulty=\"independent\"]')?.click()`);
  await sleep(30);
  await evaluate(client, 'document.querySelector("#id15Start")?.click()');
  await sleep(45);
  const oneStep = await evaluate(client, `(() => ({ choices: document.querySelectorAll('[data-id15-answer]').length, stepVisuals: document.querySelectorAll('.id15-step-visual').length, status: document.querySelector('#id15Status')?.textContent || '' }))()`);
  await client.call('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 1, mobile: true });
  await client.call('Page.navigate', { url: `${baseUrl}?idLowerDifficultyMobileAudit=${Date.now()}` });
  await sleep(500);
  await evaluate(client, `(() => { document.querySelector('.pathway-card[data-type=\"2\"]')?.click(); document.querySelector('.level-button[data-stage=\"lower\"]')?.click(); document.querySelector('[data-id-fifteen-direct]')?.click(); })()`);
  await sleep(80);
  await evaluate(client, 'document.querySelector("[data-id15-activity]")?.click()');
  await sleep(50);
  const mobile = await evaluate(client, `(() => { const dialog = document.querySelector('.id15-lab'); const buttons = [...document.querySelectorAll('[data-id15-difficulty], #id15Start, #id15Back')].map((button) => { const box = button.getBoundingClientRect(); return { width: Math.round(box.width), height: Math.round(box.height) }; }); return { overflow: document.documentElement.scrollWidth > window.innerWidth, buttons, narrow: buttons.filter((button) => button.width < 40 || button.height < 40) }; })()`);
  await client.call('Emulation.clearDeviceMetricsOverride', {});
  const result = { api, menu, difficultyButtons, levels, oneStep, mobile, failureCount: 0, failures: [] };
  if (api.count !== 27 || !api.allEight || !api.allLevels || !api.shapeMatch || !api.oneStepMatch) result.failures.push('API 未完整提供初小 27 項、每項 8 題或三種難度。');
  if (menu.cards !== 27 || !menu.difficultyOnMenu) result.failures.push('初小目錄未顯示 27 張活動卡或三種難度提示。');
  if (difficultyButtons.length !== 3 || difficultyButtons.map((button) => button.id).join(',') !== 'guided,practice,independent') result.failures.push('準備頁三種難度按鈕不完整。');
  if (levels.guided.choices !== 2 || levels.practice.choices !== 3 || levels.independent.choices !== 4 || levels.guided.shapeVisuals !== 3 || levels.practice.shapeVisuals !== 4 || levels.independent.shapeVisuals !== 5 || !levels.guided.hint || !levels.practice.hint || levels.independent.hint || Object.values(levels).some((level) => !level.note)) result.failures.push('三種難度的選項數量、提示或難度標記不符合設定。');
  if (oneStep.choices !== 4 || oneStep.stepVisuals !== 5 || !oneStep.status.includes('一件事')) result.failures.push('一步指令小助手未提供完整圖示目標、選項或低文字提示。');
  if (mobile.overflow || mobile.narrow.length) result.failures.push('375px 初小難度選擇器有橫向溢出或過小控制項。');
  result.failureCount = result.failures.length;
  console.log(JSON.stringify(result, null, 2));
  client.close();
} finally { chrome.kill('SIGTERM'); }
