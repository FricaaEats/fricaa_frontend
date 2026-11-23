// Captures the SMS opt-in proof images for the Telnyx toll-free verification.
// Usage:
//   npm run dev                                   (in another terminal, for the default URL)
//   node scripts/capture-sms-optin.mjs            (uses http://localhost:5173)
//   SITE_URL=https://fricaafoods.ca node scripts/capture-sms-optin.mjs
//
// Reads the page; never changes the app. Does not submit the form or click Pay.

import { chromium } from "playwright";
import { mkdir, copyFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = (process.env.SITE_URL || "http://localhost:5173").replace(/\/$/, "");
const TZ = "America/Vancouver";
const PROOF_DIR = path.join(ROOT, "sms-optin-proof");
const PUBLIC_DIR = path.join(ROOT, "public", "sms-optin");

const FAKE = {
  name: "Test Customer",
  email: "test@example.com",
  phone: "250-555-0123",
  address: "123 Bowen Rd, Nanaimo, BC V9S 1G4",
};

// The sentence the carriers will read. Verified against the page below, not assumed.
const CONSENT_SENTENCE = "Text me order updates from Fricaa Foods. Msg & data rates may apply. Reply STOP to opt out.";

// Used only for the "SMS is not required" check, so the captcha does not block the
// Pay button. Screenshots use the real Turnstile widget.
const TURNSTILE_STUB = `window.turnstile = {
  render(el, opts) { setTimeout(() => opts.callback("stub-token"), 0); return "stub"; },
  reset() {}, remove() {}
};`;

const results = [];
function record(kind, name, pass, detail = "") {
  results.push({ kind, name, pass });
  const tag = pass ? "PASS" : kind === "warn" ? "WARN" : "FAIL";
  console.log(`${tag}  ${name}${detail ? `  (${detail})` : ""}`);
}
const check = (name, pass, detail) => record("check", name, pass, detail);
const warn = (name, pass, detail) => record("warn", name, pass, detail);

// Noon in Vancouver on the next open weekday, so the checkout is not in the closed state.
async function pickOpenTime() {
  const { BUSINESS_HOURS, FORCE_CLOSED } = await import(
    pathToFileURL(path.join(ROOT, "src", "data", "businessHours.js")).href
  );
  if (FORCE_CLOSED) {
    throw new Error("FORCE_CLOSED is true in src/data/businessHours.js, so checkout would show the closed screen.");
  }
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
  });
  const parts = (d) => Object.fromEntries(fmt.formatToParts(d).map((p) => [p.type, p.value]));

  for (let i = 1; i <= 14; i++) {
    const p = parts(new Date(Date.now() + i * 864e5));
    const y = Number(p.year), m = Number(p.month), d = Number(p.day);
    const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    const hours = BUSINESS_HOURS[weekday];
    if (!hours || hours.open === null || hours.close === null) continue;
    if (hours.open > 12 || hours.close <= 12) continue;
    // Noon Pacific is UTC-7 in summer and UTC-8 in winter; try both.
    for (const offset of [7, 8]) {
      const instant = new Date(Date.UTC(y, m - 1, d, 12 + offset));
      const q = parts(instant);
      if (Number(q.hour) === 12 && Number(q.day) === d) return instant;
    }
  }
  throw new Error("No open weekday found in the next 14 days with noon inside business hours.");
}

async function openContext(browser, { stubCaptcha }) {
  const context = await browser.newContext({
    timezoneId: TZ,
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 2,
  });
  if (stubCaptcha) {
    await context.route("https://challenges.cloudflare.com/**", (route) =>
      route.fulfill({ contentType: "application/javascript", body: TURNSTILE_STUB }),
    );
  }
  return context;
}

// Puts one dish in the cart (via the menu, or a localStorage seed as a fallback),
// then opens checkout with the clock frozen inside business hours.
async function openCheckout(context, openAt) {
  const page = await context.newPage();
  await page.clock.install({ time: openAt });
  await page.clock.setFixedTime(openAt);

  await page.goto(`${SITE_URL}/menu`, { waitUntil: "domcontentloaded" });
  const addButton = page.locator('button[aria-label^="Add "][aria-label$=" to order"]').first();
  let cartSource = "menu";
  try {
    await addButton.waitFor({ timeout: 15000 });
    await addButton.click();
    await page.waitForFunction(() => localStorage.getItem("fricaa-cart") !== null, null, { timeout: 5000 });
  } catch {
    cartSource = "localStorage seed (no add button found on /menu)";
    await page.evaluate(() =>
      localStorage.setItem(
        "fricaa-cart",
        JSON.stringify([{ dish: { id: "proof-dish", name: "Jollof Rice", price: 15 }, qty: 1 }]),
      ),
    );
  }
  console.log(`      cart filled via: ${cartSource}`);

  await page.goto(`${SITE_URL}/checkout`, { waitUntil: "domcontentloaded" });
  await page.locator("#name").waitFor({ timeout: 15000 });
  await page.locator("text=Delivery details").waitFor({ timeout: 15000 });
  return page;
}

async function fillFakeDetails(page) {
  await page.fill("#name", FAKE.name);
  await page.fill("#email", FAKE.email);
  await page.fill("#phone", FAKE.phone);
  await page.fill("#address", FAKE.address);
  await page.keyboard.press("Escape"); // close any address suggestion list
}

function consentLocators(page) {
  return {
    age: page.locator("label", { hasText: "18 years of age" }),
    terms: page.locator("label", { hasText: "Terms of Service" }),
    privacy: page.locator("label", { hasText: "Privacy Policy" }),
    area: page.locator("label", { hasText: "only delivers within Nanaimo" }),
    sms: page.locator("label", { hasText: "Text me order updates" }),
  };
}

async function runChecks(browser, openAt) {
  const context = await openContext(browser, { stubCaptcha: true });
  const page = await openCheckout(context, openAt);
  await fillFakeDetails(page);
  const L = consentLocators(page);

  // Phone label
  const phoneLabel = (await page.locator('label[for="phone"]').innerText()).replace(/\s+/g, " ").trim();
  check("Phone field label mentions text updates", /text update/i.test(phoneLabel), `"${phoneLabel}"`);

  // SMS box: unchecked and in its own label
  const smsBox = L.sms.locator('input[type="checkbox"]');
  check("SMS consent checkbox exists and is unchecked by default", (await L.sms.count()) === 1 && !(await smsBox.isChecked()));

  const smsText = (await L.sms.innerText()).replace(/\s+/g, " ").trim();
  check(
    "SMS consent is separate from terms, privacy, age and service-area boxes",
    !/18 years|I agree|I understand/i.test(smsText) && (await L.sms.locator("input").count()) === 1,
  );

  // Consent wording
  check(
    'Consent text contains "Fricaa Foods", "Msg & data rates may apply" and "STOP"',
    smsText.includes("Fricaa Foods") && smsText.includes("Msg & data rates may apply") && /\bSTOP\b/.test(smsText),
    smsText,
  );
  check(
    "Consent text has the expected sentence",
    smsText.includes(CONSENT_SENTENCE),
  );

  // Links
  const hrefs = await L.sms.locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  check("Consent text links to /terms-of-service and /privacy-policy",
    hrefs.includes("/terms-of-service") && hrefs.includes("/privacy-policy"), hrefs.join(", "));

  for (const route of ["/terms-of-service", "/privacy-policy"]) {
    const p = await context.newPage();
    await p.goto(SITE_URL + route, { waitUntil: "domcontentloaded" });
    await p.waitForTimeout(1500);
    const body = await p.evaluate(() => document.body.innerText);
    check(`${route} page loads with content`, body.length > 300 && !/Recipe not found/.test(body), `${body.length} chars`);
    await p.close();
  }

  // SMS not required: tick everything else, leave SMS unticked, Pay should enable.
  for (const key of ["age", "terms", "privacy", "area"]) {
    await L[key].locator('input[type="checkbox"]').check();
  }
  const payEnabled = await page
    .waitForFunction(
      () => {
        const b = [...document.querySelectorAll("button")].find((x) => /^Pay \$/.test(x.textContent.trim()));
        return b && !b.disabled;
      },
      null,
      { timeout: 8000 },
    )
    .then(() => true, () => false);
  check("Pay button is enabled with every box ticked except SMS (captcha stubbed)", payEnabled);

  const payText = (await page.locator("button", { hasText: /^Pay \$/ }).first().innerText()).trim();
  check("Pay button text does not mention text messages or SMS", !/text|sms/i.test(payText), `"${payText}"`);

  // Policy pages: warnings only
  for (const [route, label] of [["/terms-of-service", "Terms of Service"], ["/privacy-policy", "Privacy Policy"]]) {
    const p = await context.newPage();
    await p.goto(SITE_URL + route, { waitUntil: "domcontentloaded" });
    await p.waitForTimeout(1500);
    const text = (await p.evaluate(() => document.body.innerText)).replace(/\s+/g, " ");
    warn(`${label} mentions STOP (opt-out)`, /\bSTOP\b/.test(text));
    warn(
      `${label} says mobile/SMS consent is not shared with third parties for marketing`,
      /(mobile|phone|sms|text)[^.]{0,160}(not|never)[^.]{0,60}(shar|sell|sold|disclos)[^.]{0,160}(third|marketing)/i.test(text),
    );
    await p.close();
  }

  await context.close();
  return { phoneLabel };
}

async function captureScreenshots(browser, openAt) {
  // Captcha is stubbed here too: the frozen clock makes Cloudflare show "Incorrect device time",
  // which must not appear in proof images.
  const context = await openContext(browser, { stubCaptcha: true });
  const page = await openCheckout(context, openAt);
  await fillFakeDetails(page);

  const smsLabel = page.locator("label", { hasText: "Text me order updates" });

  // Close Mapbox's suggestion dropdown (it covers the form) by blurring the address field.
  await page.locator("h2", { hasText: "Delivery details" }).click();
  await page.waitForTimeout(300);

  // Frame the phone field and the consent box together, clear of the sticky navbar.
  await page.evaluate(() => {
    const phone = document.querySelector('label[for="phone"]');
    window.scrollTo(0, phone.getBoundingClientRect().top + window.scrollY - 170);
  });
  await smsLabel.waitFor();

  await mkdir(PROOF_DIR, { recursive: true });
  const files = {
    unchecked: path.join(PROOF_DIR, "01-checkout-consent-unchecked.png"),
    checked: path.join(PROOF_DIR, "02-checkout-consent-checked.png"),
    full: path.join(PROOF_DIR, "03-checkout-full-page.png"),
  };

  await page.screenshot({ path: files.unchecked });
  await smsLabel.locator('input[type="checkbox"]').check();
  await page.waitForTimeout(200);
  await page.screenshot({ path: files.checked });
  await page.screenshot({ path: files.full, fullPage: true });

  await context.close();
  return files;
}

function buildDescription(phoneLabel) {
  return `Customers opt in on the checkout page at ${SITE_URL}/checkout. The phone field is labelled "${phoneLabel}". Below the form is an optional, unchecked checkbox: "${CONSENT_SENTENCE}" followed by links to our Terms of Service and Privacy Policy. Ticking it is not required to place an order.

We send only order-related messages: an order received confirmation (with the total), a notice when the order is out for delivery, a delivery guarantee (if the order does not arrive within 45 minutes, the customer receives 30% off their next order), and a discount code if a delivery is late. Customers can reply STOP to opt out, START to opt back in, or HELP for help.
`;
}

async function main() {
  const openAt = await pickOpenTime();
  console.log(`Site: ${SITE_URL}`);
  console.log(`Frozen clock: ${openAt.toISOString()} (Vancouver noon)\n`);

  const browser = await chromium.launch({ headless: true });
  let phoneLabel = "Mobile number (for text updates)";
  let files;
  try {
    console.log("== Checks ==");
    ({ phoneLabel } = await runChecks(browser, openAt));
    console.log("\n== Screenshots ==");
    files = await captureScreenshots(browser, openAt);
  } finally {
    await browser.close();
  }

  await mkdir(PUBLIC_DIR, { recursive: true });
  for (const f of Object.values(files)) {
    await copyFile(f, path.join(PUBLIC_DIR, path.basename(f)));
  }
  await writeFile(path.join(PROOF_DIR, "opt-in-description.txt"), buildDescription(phoneLabel), "utf8");

  const failed = results.filter((r) => r.kind === "check" && !r.pass).length;
  const warned = results.filter((r) => r.kind === "warn" && !r.pass).length;
  console.log(`\n${results.length - failed - warned} passed, ${failed} failed, ${warned} warnings`);
  console.log("\nSaved:");
  for (const f of Object.values(files)) console.log(`  ${f}`);
  console.log(`  ${path.join(PROOF_DIR, "opt-in-description.txt")}`);
  console.log("\nPublic URLs after deploy:");
  for (const f of Object.values(files)) console.log(`  ${SITE_URL}/sms-optin/${path.basename(f)}`);
  if (SITE_URL.startsWith("http://localhost")) {
    console.log("\nNOTE: SITE_URL is localhost. Re-run with SITE_URL=https://fricaafoods.ca for final images.");
  }
  process.exitCode = failed > 0 ? 1 : 0;
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
