import { spawn } from 'node:child_process';

const port = 9493;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const chrome = spawn('chromium', ['--headless', '--no-sandbox', '--disable-gpu', '--allow-file-access-from-files', `--remote-debugging-port=${port}`, '--user-data-dir=/tmp/spld-stroke-quality', 'about:blank'], { stdio: 'ignore' });

async function target() {
  for (let i = 0; i < 60; i += 1) {
    try {
      const tabs = await fetch(`http://127.0.0.1:${port}/json`).then((response) => response.json());
      const page = tabs.find((item) => item.type === 'page');
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(100);
  }
  throw new Error('no browser');
}

function connect(url) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(url);
    const pending = new Map();
    let id = 0;
    socket.onopen = () => resolve({
      call(method, params = {}) {
        const callId = ++id;
        socket.send(JSON.stringify({ id: callId, method, params }));
        return new Promise((ok, fail) => pending.set(callId, [ok, fail]));
      }
    });
    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data);
      const pair = pending.get(message.id);
      if (!pair) return;
      pending.delete(message.id);
      message.error ? pair[1](new Error(message.error.message)) : pair[0](message.result);
    };
    socket.onerror = () => reject(new Error('socket'));
  });
}

const client = await connect(await target());
const evaluate = async (expression) => (await client.call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
const url = `file://${process.cwd()}/index.html?strokeAudit=${Date.now()}`;

try {
  await client.call('Page.navigate', { url });
  await sleep(900);
  await evaluate('window.SPLD_P1_LAB.openActivity("stroke")');
  await sleep(100);
  const total = await evaluate("window.SPLD_P1_LAB.activityCards('lower').find((a) => a.id === 'spld-p1-stroke').rounds.length");
  const rounds = [];
  for (let i = 0; i < total; i += 1) {
    rounds.push(await evaluate('(() => ({progress: document.querySelector(".spld-lab-progress span")?.textContent.trim(), target: document.querySelector(".spld-stroke-target strong")?.textContent, slots: document.querySelectorAll(".spld-stroke-slot").length, path: document.querySelectorAll(".spld-stroke-path>span").length, clue: Boolean(document.querySelector(".spld-stroke-clue")), options: document.querySelectorAll(".spld-stroke-option").length}))()'));
    const steps = await evaluate(`window.SPLD_P1_LAB.activityCards('lower').find((a) => a.id === 'spld-p1-stroke').rounds[${i}].steps`);
    for (let j = 0; j < steps.length; j += 1) {
      await evaluate(`document.querySelector('[data-stroke="${steps[j]}-${j + 1}"]')?.click()`);
      await sleep(100);
    }
    await sleep(1250);
  }
  await sleep(1200);
  const done = await evaluate('document.querySelector(".spld-lab-result h2")?.textContent || ""');
  const sizes = [];
  for (const [width, height] of [[375, 812], [768, 1024], [1024, 768]]) {
    await client.call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: true });
    await client.call('Page.navigate', { url: `${url}&w=${width}` });
    await sleep(600);
    await evaluate('window.SPLD_P1_LAB.openActivity("stroke")');
    await sleep(100);
    sizes.push(await evaluate(`(() => ({w:${width}, overflow: document.documentElement.scrollWidth > innerWidth, narrow: [...document.querySelectorAll('.spld-stroke-option,#spldLabRead,#spldLabHint,#spldLabBack')].map((x) => { const r = x.getBoundingClientRect(); return [r.width, r.height]; }).filter((x) => x[0] < 40 || x[1] < 40).length, glyphs: document.querySelectorAll('.spld-stroke-glyph').length, path: document.querySelectorAll('.spld-stroke-path>span').length}))()`));
  }
  const failureCount = total < 24 || rounds.some((round) => round.slots !== round.path || !round.clue || !round.options || round.options < 1) || !done.includes('筆劃拼圖') || sizes.some((size) => size.overflow || size.narrow || size.glyphs < 2) ? 1 : 0;
  console.log(JSON.stringify({ total, rounds, done, sizes, failureCount }, null, 2));
} finally {
  chrome.kill('SIGTERM');
}
