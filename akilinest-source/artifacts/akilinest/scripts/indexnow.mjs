/**
 * Tells Bing, Yandex, Seznam and Naver that every URL in the live sitemap has
 * changed, through IndexNow. Bing's index also feeds DuckDuckGo, Yahoo and
 * ChatGPT search. Google does not take IndexNow; for Google, submit the sitemap
 * in Search Console. Run after a deploy is live: node scripts/indexnow.mjs
 *
 * The key file public/dc51e4364d8ff3005fffb9431d856571.txt proves we own the domain.
 */
const SITE = "https://akilinest.co.ke";
const KEY = "dc51e4364d8ff3005fffb9431d856571";

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "akilinest.co.ke", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
