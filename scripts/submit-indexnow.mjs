// Notifies Bing (and other IndexNow participants) about every URL in the
// sitemap, per Bing Webmaster Guidelines §4 ("Notify Bing and Copilot
// quickly when URLs change") — run this after any deploy that adds, edits,
// or removes a page, instead of waiting for passive crawl discovery.
//
// Usage: node scripts/submit-indexnow.mjs

import { readFileSync } from "node:fs";

const HOST = "resume-builder-mkhalidh.vercel.app";
const KEY = "5f8bacce8d7b3d8a5270b827b4df56f1";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = new URL("../public/sitemap.xml", import.meta.url);
const ENDPOINT = "https://api.indexnow.org/indexnow";

const sitemap = readFileSync(SITEMAP_PATH, "utf-8");
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) {
  console.error("No <loc> URLs found in sitemap.xml — nothing to submit.");
  process.exit(1);
}

const response = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

console.log(`Submitted ${urlList.length} URLs — IndexNow responded ${response.status}`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}
