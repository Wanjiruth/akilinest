/**
 * Builds copies of every blog post to republish off the site: Medium, Substack,
 * LinkedIn, Blogger. Each copy credits akilinest.co.ke as the original and links
 * back, so the posts bring readers and search engines to the site rather than
 * competing with it.
 *
 * Output goes to <repo root>/syndication, which .vercelignore keeps off the
 * live site. Run with: node scripts/export-syndication.mjs
 *
 * Reads posts.ts directly; Node 24 strips the TypeScript types on import.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { blogPosts } from "../src/content/blog/posts.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE = "https://akilinest.co.ke";
const OUT = path.resolve(__dirname, "../../../../syndication");

/** Tags links so Google Analytics shows which platform sent each visitor. */
function tracked(href, platform, slug) {
  const url = href.startsWith("/") ? `${SITE}${href}` : href;
  if (!url.startsWith(SITE)) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}utm_source=${platform}&utm_medium=syndication&utm_campaign=${slug}`;
}

const esc = (v) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function mdParagraph(text, platform, slug) {
  return text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => `[${label}](${tracked(href, platform, slug)})`);
}

function htmlParagraph(text, platform, slug) {
  return esc(text).replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (_, label, href) => `<a href="${tracked(href, platform, slug)}">${label}</a>`,
  );
}

const ABOUT =
  "AkiliNest teaches AI to young people from age 10 to Form 4 leavers in Nairobi, Kenya: online classes, Saturday AI classes and holiday bootcamps, where children think first and then create with AI.";

function markdown(post, platform, { excerpt = false } = {}) {
  const original = `${SITE}/blog/${post.slug}`;
  const sections = excerpt ? post.sections.slice(0, 2) : post.sections;
  const lines = [`# ${post.title}`, "", `*${post.description}*`, ""];
  if (!excerpt) lines.push(`*Originally published on [AkiliNest](${tracked(original, platform, post.slug)}).*`, "");
  for (const section of sections) {
    if (section.heading) lines.push(`## ${section.heading}`, "");
    for (const p of section.paragraphs) lines.push(mdParagraph(p, platform, post.slug), "");
  }
  if (excerpt) {
    lines.push(`**Read the full guide on AkiliNest:** ${tracked(original, platform, post.slug)}`, "");
  }
  lines.push(
    "---",
    "",
    `${ABOUT} Learn more at [akilinest.co.ke](${tracked("/what-we-offer", platform, post.slug)}), call 0742 238 684 or WhatsApp 0702 820 845.`,
    "",
  );
  return lines.join("\n");
}

function html(post, platform) {
  const original = `${SITE}/blog/${post.slug}`;
  const parts = [
    `<h1>${esc(post.title)}</h1>`,
    `<p><em>${esc(post.description)}</em></p>`,
    `<p><em>Originally published on <a href="${tracked(original, platform, post.slug)}">AkiliNest</a>.</em></p>`,
  ];
  for (const section of post.sections) {
    if (section.heading) parts.push(`<h2>${esc(section.heading)}</h2>`);
    for (const p of section.paragraphs) parts.push(`<p>${htmlParagraph(p, platform, post.slug)}</p>`);
  }
  parts.push(
    "<hr />",
    `<p>${esc(ABOUT)} Learn more at <a href="${tracked("/what-we-offer", platform, post.slug)}">akilinest.co.ke</a>, call 0742 238 684 or WhatsApp 0702 820 845.</p>`,
  );
  return `${parts.join("\n")}\n`;
}

fs.rmSync(OUT, { recursive: true, force: true });
const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

for (const post of posts) {
  const dir = path.join(OUT, post.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "medium-substack.md"), markdown(post, "medium"));
  fs.writeFileSync(path.join(dir, "linkedin-facebook-excerpt.md"), markdown(post, "linkedin", { excerpt: true }));
  fs.writeFileSync(path.join(dir, "blogger.html"), html(post, "blogger"));
}

const readme = `# AkiliNest blog syndication kit

Copies of every AkiliNest blog post, ready to republish on other platforms so
the articles exist beyond akilinest.co.ke and point readers back to the site.
Regenerate after editing posts: \`node scripts/export-syndication.mjs\` from
\`akilinest-source/artifacts/akilinest\`.

Every link back to the site carries UTM tags, so Google Analytics shows which
platform each visitor came from.

## Where each file goes

| Platform | File | How |
|---|---|---|
| **Medium** | none needed | Profile → Stories → **Import a story** → paste the akilinest.co.ke/blog URL. Medium copies the article and marks akilinest.co.ke as the original (canonical) automatically. |
| **Substack** | \`medium-substack.md\` | New post → paste. In post settings, set the canonical URL to the akilinest.co.ke link at the top of the file. |
| **Blogger / WordPress.com** | \`blogger.html\` | New post → HTML view → paste. |
| **LinkedIn articles, Facebook page** | \`linkedin-facebook-excerpt.md\` | Paste as an article or post. It is the first part of the article with a "read the full guide" link: LinkedIn cannot mark a canonical, so a full copy there could outrank the original. |

## Pace

One or two posts a week, not all ten on one day. Spread out, each one is a
fresh mention of AkiliNest; dumped at once they read as a content farm.

## Posts, newest first

${posts.map((p) => `- ${p.date}: [${p.title}](${SITE}/blog/${p.slug}) → \`${p.slug}/\``).join("\n")}
`;
fs.writeFileSync(path.join(OUT, "README.md"), readme);
console.log(`Wrote ${posts.length} posts to ${OUT}`);
