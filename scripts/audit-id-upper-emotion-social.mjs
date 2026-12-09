import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const port = 9379;
const baseUrl = pathToFileURL(resolve(process.cwd(), 'index.html')).href;
const sleep = (ms) => new Promise((resolveSleep) => setTimeout(resolveSleep, ms));
const chrome = spawn('chromium', ['--headless', '--no-sandbox', '--disable-gpu', '--allow-file-access-from-files', `--remote-debugging-port=${port}`, '--user-data-dir=/tmp/id-upper-emotion-social-audit', 'about:blank'], { stdio: 'ignore' });
function connect(url) { return new Promise((resolveConnect, reject) => { const socket = new WebSocket(url); const pending = new Map(); let id = 0; socket.addEventListener('open', () => resolveConnect({ call(method, params = {}) { const requestId = ++id; socket.send(JSON.stringify({ id: requestId, method, params })); return new Promise((done, fail) => pending.set(requestId, { resolve: done, reject: fail })); }, close() { socket.close(); } })); socket.addEventListener('message', ({ data }) => { const message = JSON.parse(data); const item = pending.get(message.id); if (!item) return; pending.delete(message.id); message.error ? item.reject(new Error(message.error.message)) : item.resolve(message.result); }); socket.addEventListener('error', () => reject(new Error('browser connection failed'))); }); }
async function target() { for (let i = 0; i < 50; i += 1) { try { const tabs = await fetch(`http://127.0.0.1:${port}/json`).then((response) => response.json()); const page = tabs.find((tab) => tab.type === 'page'); if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl; } catch {} await sleep(120); } throw new Error('browser not found'); }
async function evaluate(client, expression) { const result = await client.call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); return result.result.value; }
try {
  const client = await connect(await target());
  await client.call('Page.enable');
  await client.call('Page.navigate', { url: `${baseUrl}?upperEmotionSocialAudit=${Date.now()}` });
  await sleep(750);
  const api = await evaluate(client, "(() => { const activities = window.ID_FIFTEEN_CATALOGUE_LAB?.activityCards('upper') || []; const space = activities[4]; const weather = activities[5]; const fields = (item) => item?.rounds?.length === 8 && item.rounds.every((round) => round.scene && round.prompt && round.answer && round.hint && round.choices?.length === 4 && round.choices.includes(round.answer)); return { count: activities.length, spaceInteraction: space?.interaction, weatherInteraction: weather?.interaction, spaceFields: fields(space), weatherFields: fields(weather) }; })()");
  await evaluate(client, "document.querySelector('.pathway-card[data-type=\"2\"]')?.click(); document.querySelector('.level-button[data-stage=\"upper\"]')?.click(); document.querySelector('[data-id-fifteen-direct]')?.click();");
  await sleep(120);
  const menu = await evaluate(client, "({ cards: document.querySelectorAll('[data-id15-activity]').length, upper: (document.body.innerText || '').includes('高小') })");
  async function inspect(index, visualClass, phrase) {
    await evaluate(client, `document.querySelectorAll('[data-id15-activity]')[${index}]?.click()`); await sleep(35); await evaluate(client, "document.querySelector('#id15Start')?.click()"); await sleep(50);
    return evaluate(client, `(() => { const first = document.querySelector('[data-id15-answer]'); first?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); const pressing = Boolean(first?.classList.contains('is-pressing')); first?.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); const controls = [...document.querySelectorAll('[data-id15-answer],#id15Read,#id15Hint,#id15Break,#id15Back')]; return { choices: document.querySelectorAll('[data-id15-answer]').length, visuals: document.querySelectorAll('${visualClass}').length, status: document.querySelector('#id15Status')?.textContent || '', phrase: (document.querySelector('#id15Status')?.textContent || '').includes('${phrase}'), overflow: document.documentElement.scrollWidth > innerWidth, narrow: controls.filter((element) => { const box = element.getBoundingClientRect(); return box.width < 40 || box.height < 40; }).length, read: Boolean(document.querySelector('#id15Read')), breakButton: Boolean(document.querySelector('#id15Break')), pressing, touchAction: first ? getComputedStyle(first).touchAction : '' }; })()`);
  }
  const space = await inspect(4, '.id15-social-visual', '距離');
  await evaluate(client, "document.querySelector('#id15Back')?.click()"); await sleep(25);
  const weather = await inspect(5, '.id15-weather-visual', '情緒');
  await client.call('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 1, mobile: true });
  await client.call('Page.navigate', { url: `${baseUrl}?upperEmotionSocialMobileAudit=${Date.now()}` }); await sleep(550);
  await evaluate(client, "document.querySelector('.pathway-card[data-type=\"2\"]')?.click(); document.querySelector('.level-button[data-stage=\"upper\"]')?.click(); document.querySelector('[data-id-fifteen-direct]')?.click();"); await sleep(120);
  const mobile = {};
  for (const [index, selector] of [[4, '.id15-social-visual'], [5, '.id15-weather-visual']]) { await evaluate(client, `document.querySelectorAll('[data-id15-activity]')[${index}]?.click()`); await sleep(35); await evaluate(client, "document.querySelector('#id15Start')?.click()"); await sleep(50); mobile[index] = await evaluate(client, `({ visuals: document.querySelectorAll('${selector}').length, overflow: document.documentElement.scrollWidth > innerWidth, narrow: [...document.querySelectorAll('[data-id15-answer],#id15Read,#id15Break,#id15Back')].filter((element) => { const box = element.getBoundingClientRect(); return box.width < 40 || box.height < 40; }).length })`); if (index === 4) { await evaluate(client, "document.querySelector('#id15Back')?.click()"); await sleep(25); } }
  const failures = [];
  if (api.count !== 15 || api.spaceInteraction !== 'social-match' || api.weatherInteraction !== 'weather-match' || !api.spaceFields || !api.weatherFields) failures.push('高小情緒社交題庫或 API 不完整。');
  for (const [name, item] of [['space', space], ['weather', weather]]) if (item.choices !== 4 || item.visuals !== 5 || !item.phrase || !item.read || !item.breakButton || !item.pressing || item.touchAction !== 'manipulation' || item.overflow || item.narrow) failures.push(`${name} 桌面互動、提示或觸控不合格。`);
  if (mobile[4].visuals !== 5 || mobile[4].overflow || mobile[4].narrow || mobile[5].visuals !== 5 || mobile[5].overflow || mobile[5].narrow) failures.push('高小手機版情緒社交圖像或觸控尺寸不合格。');
  console.log(JSON.stringify({ api, menu, space, weather, mobile, failureCount: failures.length, failures }, null, 2));
} finally { chrome.kill('SIGTERM'); }
