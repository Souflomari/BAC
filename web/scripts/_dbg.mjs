import { chromium } from "playwright-core";
const [,, cle, ...acts] = process.argv;
const nav = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const page = await nav.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: "no-preference" });
const errs = [];
page.on("pageerror", (e) => errs.push("PAGEERR " + e.stack));
page.on("console", (m) => { if (m.type() === "error") errs.push("CONSOLE " + m.text() + " @ " + JSON.stringify(m.location())); });
await page.goto("http://localhost:5300/pilote/muscle", { waitUntil: "networkidle" });
await page.waitForFunction(() => document.querySelector("[data-pilote]")?.__lecon);
await page.evaluate((cle) => { const L = document.querySelector("[data-pilote]").__lecon; const i = L.STEPS.findIndex((s) => s.k === cle); localStorage.setItem("pilote:muscle:reprise", JSON.stringify({ sig: L.STEPS.map((s) => s.k).join(","), cur: i, ans: {}, first: {}, essais: {} })); }, cle);
await page.reload({ waitUntil: "networkidle" });
await page.waitForFunction(() => document.querySelector("[data-pilote]")?.__lecon);
await page.waitForTimeout(500);
for (const a of acts) { if (a.startsWith("click:")) { await page.click(a.slice(6)); await page.waitForTimeout(150); } }
console.log(await page.evaluate(() => document.querySelector("#count").textContent + " | " + document.querySelector("#next").textContent + " | disabled=" + document.querySelector("#next").disabled));
console.log(errs.join("\n"));
await nav.close();
