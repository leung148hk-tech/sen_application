import { spawn } from 'node:child_process';
const port = 9523;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const chrome = spawn('chromium', ['--headless=new', '--no-sandbox', '--disable-gpu', '--allow-file-access-from-files', `--remote-debugging-port=${port}`, '--user-data-dir=/tmp/spld-speech-states', 'about:blank'], { stdio: 'ignore' });
function connect(url) { return new Promise((resolve, reject) => { const socket = new WebSocket(url); const pending = new Map(); let id = 0; socket.onopen = () => resolve({ call(method, params = {}) { const callId = ++id; socket.send(JSON.stringify({ id: callId, method, params })); return new Promise((ok, fail) => pending.set(callId, [ok, fail])); } }); socket.onmessage = ({ data }) => { const message = JSON.parse(data); const pair = pending.get(message.id); if (!pair) return; pending.delete(message.id); message.error ? pair[1](new Error(message.error.message)) : pair[0](message.result); }; socket.onerror = () => reject(new Error('socket')); }); }
async function getPage() { for (let i = 0; i < 60; i += 1) { try { const tabs = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()); const page = tabs.find((tab) => tab.type === 'page'); if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl; } catch {} await sleep(100); } throw new Error('no browser'); }
const client = await connect(await getPage());
const evaluate = async (expression) => (await client.call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
try {
  await client.call('Page.navigate', { url: `file://${process.cwd()}/index.html?speechStates=${Date.now()}` });
  await sleep(900);
  const states = await evaluate(`(async () => {
    const originalSynth = window.speechSynthesis;
    const originalUtterance = window.SpeechSynthesisUtterance;
    const run = async (mode) => {
      const events = [];
      function FakeUtterance(text) { this.text = text; this.lang = ''; this.rate = 1; }
      const fakeSynth = { cancel() {}, getVoices() { return [{ lang: 'zh-HK', name: 'Fake Cantonese' }]; }, speak(utterance) { events.push({ type: 'speak', lang: utterance.lang }); utterance.onstart?.(); events.push({ type: 'start' }); if (mode === 'error') { utterance.onerror?.({ error: 'audio-busy' }); events.push({ type: 'error' }); } else { utterance.onend?.(); events.push({ type: 'end' }); } } };
      Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: fakeSynth });
      Object.defineProperty(window, 'SpeechSynthesisUtterance', { configurable: true, value: FakeUtterance });
      window.SPLD_P1_LAB.openActivity('triple');
      document.querySelector('#spldTripleListen').click();
      await new Promise((resolve) => setTimeout(resolve, 20));
      return { mode, events, status: document.querySelector('.spld-triple-status')?.textContent, buttonDisabled: document.querySelector('#spldTripleListen')?.disabled };
    };
    const result = { startEnd: await run('end'), error: await run('error') };
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: originalSynth });
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { configurable: true, value: originalUtterance });
    return result;
  })()`);
  const failureCount = !states.startEnd.events.some((event) => event.type === 'start') || !states.startEnd.events.some((event) => event.type === 'end') || !states.startEnd.status.includes('已讀完') || !states.error.events.some((event) => event.type === 'error') || !states.error.status.includes('未能播放') ? 1 : 0;
  console.log(JSON.stringify({ states, failureCount }, null, 2));
} finally { chrome.kill('SIGTERM'); }
