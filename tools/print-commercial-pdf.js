const fs = require("fs");
const http = require("http");
const path = require("path");
const { spawn } = require("child_process");

const root = process.cwd();
const htmlPath = path.resolve(root, process.argv[2] || "AI-for-Revenue-Operations-Commercial-Edition.print.html");
const pdfPath = path.resolve(root, process.argv[3] || "AI-for-Revenue-Operations-Commercial-Edition.pdf");
const chromePath = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const port = 9223;

function getJson(url) {
  return new Promise((resolve, reject) => {
    http
      .get(url, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          try {
            resolve(JSON.parse(body));
          } catch (error) {
            reject(error);
          }
        });
      })
      .on("error", reject);
  });
}

async function waitForChrome() {
  const deadline = Date.now() + 10000;
  while (Date.now() < deadline) {
    try {
      return await getJson(`http://127.0.0.1:${port}/json/version`);
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  throw new Error("Chrome remote debugging endpoint did not start.");
}

function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  const listeners = new Map();

  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
      return;
    }
    if (message.method && listeners.has(message.method)) {
      for (const listener of listeners.get(message.method)) listener(message.params || {});
    }
  };

  function send(method, params = {}) {
    const messageId = ++id;
    ws.send(JSON.stringify({ id: messageId, method, params }));
    return new Promise((resolve, reject) => pending.set(messageId, { resolve, reject }));
  }

  function once(method) {
    return new Promise((resolve) => {
      const listener = (params) => {
        const list = listeners.get(method) || [];
        listeners.set(
          method,
          list.filter((item) => item !== listener),
        );
        resolve(params);
      };
      listeners.set(method, [...(listeners.get(method) || []), listener]);
    });
  }

  return new Promise((resolve, reject) => {
    ws.onopen = () => resolve({ send, once, close: () => ws.close() });
    ws.onerror = reject;
  });
}

async function main() {
  const chrome = spawn(chromePath, [
    "--headless",
    "--disable-gpu",
    "--no-sandbox",
    `--remote-debugging-port=${port}`,
    "--user-data-dir=/tmp/chrome-revops-pdf",
    "about:blank",
  ]);

  chrome.stderr.on("data", () => {});
  chrome.stdout.on("data", () => {});

  try {
    await waitForChrome();
    const targets = await getJson(`http://127.0.0.1:${port}/json/list`);
    const page = targets.find((target) => target.type === "page" && target.webSocketDebuggerUrl);
    if (!page) throw new Error("No Chrome page target was available for PDF rendering.");
    const cdp = await connect(page.webSocketDebuggerUrl);

    await cdp.send("Page.enable");
    const loaded = cdp.once("Page.loadEventFired");
    await cdp.send("Page.navigate", { url: `file://${htmlPath}` });
    await loaded;

    const footerTemplate = `
      <div style="width:100%; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; font-size:8px; color:#6b7280; padding:0 38px;">
        <div style="border-top:1px solid #D9DEE8; padding-top:6px; display:flex; justify-content:space-between; align-items:center;">
          <span>AI for Revenue Operations | Commercial Edition</span>
          <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
        </div>
      </div>`;

    const result = await cdp.send("Page.printToPDF", {
      landscape: false,
      displayHeaderFooter: true,
      printBackground: true,
      preferCSSPageSize: true,
      headerTemplate: "<div></div>",
      footerTemplate,
      marginTop: 0.35,
      marginBottom: 0.45,
      marginLeft: 0.35,
      marginRight: 0.35,
    });

    fs.writeFileSync(pdfPath, Buffer.from(result.data, "base64"));
    cdp.close();
  } finally {
    chrome.kill();
  }

  console.log(pdfPath);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
