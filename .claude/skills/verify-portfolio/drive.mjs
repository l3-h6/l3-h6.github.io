#!/usr/bin/env node
// Drives the site in headless Firefox over WebDriver BiDi. Needs only Node 22+ and Firefox.
// usage: drive.mjs <name> [--path /] [--section writing] [--click "css"] [--size 1500x900] [--base http://localhost:3000]
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";

const { values: opt, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    path: { type: "string", default: "/" },
    section: { type: "string" },
    click: { type: "string" },
    size: { type: "string", default: "1500x900" },
    base: { type: "string", default: "http://localhost:3000" },
  },
});
const [name] = positionals;
if (!name) throw new Error("usage: drive.mjs <name> [--path] [--section] [--click] [--size] [--base]");
const [width, height] = opt.size.split("x").map(Number);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const port = await new Promise((resolve) => {
  const server = createServer().listen(0, "127.0.0.1", () => {
    const free = server.address().port;
    server.close(() => resolve(free));
  });
});
const profile = mkdtempSync(join(tmpdir(), "verify-portfolio-"));
const firefox = spawn(
  "firefox",
  ["--headless", "--no-remote", "--profile", profile, "--remote-debugging-port", String(port)],
  { stdio: "ignore" },
);
const exited = new Promise((resolve) => firefox.once("exit", resolve));

const connect = async () => {
  for (let attempt = 0; attempt < 60; attempt++) {
    const socket = new WebSocket(`ws://127.0.0.1:${port}/session`);
    const opened = await new Promise((resolve) => {
      socket.onopen = () => resolve(true);
      socket.onerror = () => resolve(false);
    });
    if (opened) return socket;
    await sleep(250);
  }
  throw new Error("Firefox did not open its debugging port");
};

try {
  const socket = await connect();
  const pending = new Map();
  const errors = [];
  let id = 0;
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === "log.entryAdded" && message.params.level === "error") errors.push(message.params.text);
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.type === "error") request.reject(new Error(message.message));
    else request.resolve(message.result);
  };
  const send = (method, params) =>
    new Promise((resolve, reject) => {
      pending.set(++id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });

  await send("session.new", { capabilities: {} });
  await send("session.subscribe", { events: ["log.entryAdded"] });
  const { context } = await send("browsingContext.create", { type: "tab" });
  await send("browsingContext.setViewport", { context, viewport: { width, height } });

  const evaluate = async (expression) => {
    const result = await send("script.evaluate", { expression, target: { context }, awaitPromise: true });
    if (result.type !== "success") throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };

  await send("browsingContext.navigate", { context, url: opt.base + opt.path, wait: "complete" });
  await sleep(6000); // preloader and intro animation

  if (opt.section) {
    const top = await evaluate(
      `document.getElementById(${JSON.stringify(opt.section)}).getBoundingClientRect().top + scrollY`,
    );
    await evaluate(`window.scrollTo(0, ${top + 40})`);
    await sleep(3000); // scroll-driven scene change
  }
  if (opt.click) {
    await evaluate(`document.querySelector(${JSON.stringify(opt.click)}).scrollIntoView({ block: "center" })`);
    await sleep(1500);
    const rect = JSON.parse(
      await evaluate(`(() => {
        const r = document.querySelector(${JSON.stringify(opt.click)}).getBoundingClientRect();
        return JSON.stringify({ x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) });
      })()`),
    );
    await send("input.performActions", {
      context,
      actions: [
        {
          type: "pointer",
          id: "mouse",
          actions: [
            { type: "pointerMove", ...rect },
            { type: "pointerDown", button: 0 },
            { type: "pointerUp", button: 0 },
          ],
        },
      ],
    });
    await sleep(3000);
  }

  const page = JSON.parse(
    await evaluate(`JSON.stringify({
      url: location.href,
      title: document.title,
      lang: document.documentElement.lang,
      headings: [...document.querySelectorAll("h1, h2, h3")].map((e) => e.innerText.trim()).filter(Boolean),
      links: [...new Set([...document.querySelectorAll("a[href]")].map((e) => e.getAttribute("href")))],
    })`),
  );
  const { data } = await send("browsingContext.captureScreenshot", { context });
  mkdirSync(".verify", { recursive: true });
  writeFileSync(`.verify/${name}.png`, Buffer.from(data, "base64"));
  writeFileSync(`.verify/${name}.json`, JSON.stringify({ ...page, errors }, null, 2));
  console.log(JSON.stringify({ ...page, errors, screenshot: `.verify/${name}.png` }, null, 2));
  if (errors.length) process.exitCode = 1;
} finally {
  firefox.kill();
  await exited;
  rmSync(profile, { recursive: true, force: true });
}
