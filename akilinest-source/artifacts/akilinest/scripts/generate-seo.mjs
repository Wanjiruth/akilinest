/**
 * Post-build SEO generator: creates per-route HTML shells with crawlable
 * meta tags and visible text content for search engines and social scrapers.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Same source the pages render from, so the schema cannot drift from the copy. */
const faqs = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "../src/content/faqs.json"), "utf8"),
);

/**
 * Insight articles are parsed straight out of insights.ts at build time, so
 * there is no second copy of the metadata to fall out of step with the pages.
 */
function readSections(src) {
  const un = (v) => v.replace(/\\"/g, '"').replace(/\\n/g, "\n");
  const out = [];
  const re = /(?:heading:\s*"((?:[^"\\]|\\.)*)",\s*)?paragraphs:\s*\[([\s\S]*?)\n\s*\],/g;
  for (const m of src.matchAll(re)) {
    out.push({
      heading: m[1] ? un(m[1]) : undefined,
      paragraphs: [...m[2].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((p) => un(p[1])),
    });
  }
  return out;
}

/** Headings and paragraphs for the crawlable shell: the article a reader sees. */
function sectionsToHtml(sections) {
  const html = sections
    .map((s) => (s.heading ? `<h2>${esc(s.heading)}</h2>\n      ` : "") +
      s.paragraphs.map((p) => `<p>${richTextToHtml(p)}</p>`).join("\n      "))
    .join("\n      ");
  return html;
}

function readInsights() {
  const src = fs.readFileSync(path.resolve(__dirname, "../src/content/insights.ts"), "utf8");
  const unescape = (v) => v.replace(/\\"/g, '"').replace(/\\n/g, "\n");
  const out = [];
  const re =
    /slug:\s*"([^"]+)",\s*\n\s*title:\s*"((?:[^"\\]|\\.)*)",\s*\n\s*description:\s*\n?\s*"((?:[^"\\]|\\.)*)",\s*\n\s*audience:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(src))) {
    const rest = src.slice(m.index + m[0].length);
    const next = rest.search(/\n  \{\n    slug:/);
    const own = next === -1 ? rest : rest.slice(0, next);
    const first = /paragraphs:\s*\[\s*\n\s*"((?:[^"\\]|\\.)*)"/.exec(own);
    const date = /date:\s*"([^"]+)"/.exec(own);
    out.push({
      slug: m[1],
      title: unescape(m[2]),
      description: unescape(m[3]),
      audience: m[4],
      date: date?.[1],
      sections: readSections(own),
      body: first ? unescape(first[1]) : unescape(m[3]),
    });
  }
  return out;
}

const insightPosts = readInsights();

/**
 * The same builders the React pages use, so the shell a scraper reads and the
 * head a browser renders cannot disagree. Course and Event data is regex-read
 * from the content modules for the same reason the insights are above: one copy.
 */
const { PAGE_SEO } = await import("../src/lib/pageSeo.mjs");

/**
 * Title, description and h1 come from the shared module; `body` stays here
 * because it is shell-only prose that the app never renders.
 */
function seo(path) {
  const entry = PAGE_SEO[path];
  if (!entry) throw new Error(`No PAGE_SEO entry for "${path}"`);
  const { keywords, ...rest } = entry;
  return { path, ...rest };
}

const {
  organizationSchema,
  websiteSchema,
  blogPostingSchema,
  kidsCoursesSchema,
  standaloneCourse,
  campEventSchema,
} = await import("../src/lib/schema.mjs");

function readKidsStages() {
  const src = fs.readFileSync(path.resolve(__dirname, "../src/content/kids.ts"), "utf8");
  const re = /name:\s*"([^"]+)",\s*\n\s*age:\s*"([^"]+)",[\s\S]*?about:\s*\n?\s*"((?:[^"\\]|\\.)*)"/g;
  const out = [];
  let m;
  while ((m = re.exec(src))) out.push({ name: m[1], age: m[2], about: m[3].replace(/\\"/g, '"') });
  return out;
}

function readProgramme(constName) {
  const src = fs.readFileSync(path.resolve(__dirname, "../src/content/pathways.ts"), "utf8");
  const block = new RegExp(
    `export const ${constName} = \\{\\s*\\n\\s*name:\\s*"([^"]+)",\\s*\\n\\s*format:\\s*\\n?\\s*"((?:[^"\\\\]|\\\\.)*)"`,
  ).exec(src);
  if (!block) throw new Error(`Could not read ${constName} out of pathways.ts`);
  return { name: block[1], format: block[2].replace(/\\"/g, '"') };
}

function readFeaturedCamp() {
  const src = fs.readFileSync(path.resolve(__dirname, "../src/content/events.ts"), "utf8");
  const reg = /EVENT_REGISTRATION_URL\s*=\s*"([^"]+)"/.exec(src);
  const title = /title:\s*"([^"]+)",\s*\n\s*dates:/.exec(src);
  const start = /startDate:\s*"([^"]+)"/.exec(src);
  const end = /endDate:\s*"([^"]+)"/.exec(src);
  const desc = /description:\s*\n?\s*"((?:[^"\\]|\\.)*)"/.exec(src);
  if (!title || !start) return null;
  return {
    name: title[1],
    description: desc ? desc[1].replace(/\\"/g, '"') : title[1],
    startDate: start[1],
    endDate: end ? end[1] : undefined,
    registrationUrl: reg ? reg[1] : undefined,
  };
}

const kidsStages = readKidsStages();

/** Search pages and camp FAQs load straight from the TypeScript; Node 24 strips the types. */
const { searchPages, campFaqs } = await import("../src/content/searchPages.ts");
const searchPageShells = searchPages.map((page) => ({
  ...seo(page.path),
  jsonLd: () => faqPage(page.faqs),
  body: [
    ...page.lead,
    ...page.sections.flatMap((s) => [s.heading + ".", ...s.paragraphs, ...(s.bullets ?? []), s.note ?? ""]),
    ...page.faqs.flatMap((f) => [f.q, f.a]),
  ]
    .filter(Boolean)
    .join(" "),
}));
const featuredCamp = readFeaturedCamp();

const faqPage = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});
const DIST = path.resolve(__dirname, "../dist/public");
const SITE = "https://akilinest.co.ke";

const staticPages = [
  {
    ...seo("/"),
    jsonLd: () => [organizationSchema(), websiteSchema()],
    body: "AkiliNest is the best AI training for kids and youth in Kenya. It teaches AI for kids in Nairobi through creative AI bootcamps for children aged 8 to 17, run during the school holidays, and upskills young people so they stay relevant in the job market and grow their enterprises. The kids programme is mapped to the OECD and European Commission AI Literacy Framework, and AkiliNest was selected for H.E.R.O. 2026, one of 20 startups from 324 applications. More than 1,000 children have been taught technology skills by the AkiliNest team. AkiliNest is an education and youth-development organisation based in Nairobi, Kenya. We help young people build the knowledge, capabilities and confidence to learn, create, work and make informed decisions in an AI-driven world. For children aged 8 to 17 we build the foundations: creativity, critical thinking, communication, problem-solving and responsible use of technology. For youth we build practical AI capabilities for learning, work, career development, entrepreneurship and everyday life. For organisations we design and implement education and youth programmes that respond to changing skills, employment and technology needs. The World Economic Forum's Future of Jobs Report 2025 estimates that 39% of workers' existing skill sets may be transformed or become outdated by 2030.",
  },
  {
    ...seo("/ai-training-kenya"),
    body: "AkiliNest is an AI training company based in Nairobi, Kenya. We run practical AI training for workplace teams, AI training for teachers and school leadership, and creative AI bootcamps for young people aged 8 to 17. Kenya has the highest rate of ChatGPT use of any country in the world, at 42.1% of internet users aged 16 and over in the past month, according to the DataReportal and Meltwater Global Digital Report 2025. AI use is running ahead of formal AI training. Team sessions run on site at your offices in Nairobi or at our space, and we work with organisations across Kenya.",
  },
  {
    ...seo("/teams"),
    body: "Technology moves fast, but the human capability to use it effectively is often left behind. AkiliNest works with organisations in Kenya across four pathways: Corporate Teams, Educator and Institutional Teams, Youth Programmes, and Partner Organisations. AI use is running ahead of formal AI training. AkiliNest for Teams: AI Opportunity Session, AI Workflow Bootcamp, Team AI Playbook and AI Adoption Support for workplace and educator teams, youth capability cohorts, and programme design and implementation for organisations working on education, employability and youth development in Kenya.",
  },
  {
    ...seo("/for-youth"),
    body: "Young people are moving into a labour market where AI is becoming part of how organisations research, communicate, create and get work done. The question is no longer whether you know about AI, it is whether you can use it to become more capable. AkiliNest offers AI training and upskilling for young people in Kenya, so they stay relevant in the job market and grow the skills to build better enterprises. Young people can sign up individually, or organisations can bring a group. The training covers five areas: AI for Work, using AI to research, write, organise information and improve everyday workflows; AI for Employability, building capabilities that complement what employers increasingly expect; AI for Learning, using AI to understand difficult topics and support independent study; AI and Career Exploration, researching careers, industries and the skills they require; and AI for Entrepreneurship, exploring opportunities, researching markets and developing early-stage business ideas. AI should amplify your capability, not replace your thinking.",
  },
  {
    ...seo("/teams/organisations"),
    jsonLd: () => faqPage(faqs.partnerFaqs),
    body: "Many organisations are already working to improve education, employability, entrepreneurship and youth opportunity. AkiliNest helps translate those goals into practical programmes, working with organisations across education, youth development, employability, entrepreneurship, digital inclusion and career development. We offer Programme Design, developing practical learning experiences around the needs of a specific community or target group; Curriculum Development, creating accessible, age-appropriate content around AI, work, careers and practical capability; Programme Implementation, delivering directly or working with partner teams and facilitators; Capacity Building, equipping educators, facilitators and youth-serving organisations with practical AI knowledge; Community Engagement, designing programmes around the realities of the communities they serve; and Learning and Impact, documenting what works and using implementation insights to improve programmes.",
  },
  {
    ...seo("/teams/corporate"),
    jsonLd: () => [
      faqPage(faqs.teamFaqs),
      standaloneCourse({
        ...readProgramme("CORPORATE_PROGRAMME"),
        description: readProgramme("CORPORATE_PROGRAMME").format,
        path: "/teams/corporate",
        courseMode: "Blended",
        audience: "Workplace and leadership teams",
        onsite: false,
      }),
    ],
    body: "AkiliNest delivers practical, hands-on corporate AI training for teams across Kenya and East Africa. The AkiliNest 6-Session Corporate AI Program runs as six live sessions plus asynchronous support between them: Session 1 Foundations, Policy and Baseline; Session 2 Prompt Engineering and Core Workflows; Session 3 Department-Specific Use-Case Labs; Session 4 Tools, Integration and Safe Usage; Session 5 Reinforcement and Problem-Solving Clinic; Session 6 Metrics, Governance and Scale Plan, closing with a 90-day scale roadmap. We also offer the Operational Workflow and Readiness Audit, the AkiliNest Custom Playbook, Applied Team Cohorts and Training Academies, and Executive Alignment and Transformation Labs, for organisations in Nairobi and across Kenya.",
  },
  {
    ...seo("/teams/educators"),
    jsonLd: () => [
      faqPage(faqs.educatorFaqs),
      standaloneCourse({
        ...readProgramme("EDUCATOR_PROGRAMME"),
        description: readProgramme("EDUCATOR_PROGRAMME").format,
        path: "/teams/educators",
        courseMode: "Blended",
        audience: "Teachers, school leaders and education teams",
        onsite: false,
      }),
    ],
    body: "AkiliNest delivers practical AI training for teachers and schools in Kenya. The AkiliNest 6-Session Educator AI Program runs for a whole teaching team, often across staff development days: Session 1 Foundations, Learner Data and Baseline; Session 2 Prompting on Real Teaching Work; Session 3 Department Use-Case Labs; Session 4 Tools, Classroom Practice and Safe Usage; Session 5 Reinforcement and Problem-Solving Clinic; Session 6 Standards, Governance and Rollout, closing with a 90-day rollout plan. We also offer the Educator AI Readiness Audit, the Educator AI Integration Playbook, Applied Educator Cohorts and Training Academies, and Educational Leadership and Transformation Labs, building on frameworks like the TSC AI Educator Pathways powered by Microsoft Elevate.",
  },
  {
    ...seo("/kids-ai-bootcamps"),
    jsonLd: () => kidsCoursesSchema(kidsStages),
    body: "AI for kids in Nairobi, Kenya. Your child already uses AI; AkiliNest teaches them to think with it. More than 1,000 children have been taught technology skills by the AkiliNest team. The kids programme is mapped to the AI Literacy Framework published by the OECD and the European Commission in 2026, across its four domains: Engage with AI, Create with AI, Manage AI and Shape AI. AkiliNest runs creative AI classes and holiday bootcamps for children aged 8 to 17 in Nairobi and across Kenya. Four programme stages: Sprouts, Explorers, Builders and Innovators. Children do not need to be prepared for a specific job yet, they need the underlying capabilities that will help them navigate a world where technology and AI are increasingly present: to think critically, questioning and investigating and making sense of information; to create, turning ideas into stories, games, websites and animations; to solve problems, moving from ideas to practical solutions; to communicate, developing and expressing ideas clearly; and to use AI responsibly, understanding it as a tool that extends their capabilities without replacing their own thinking.",
  },
  {
    ...seo("/hero-2026"),
    body: "AkiliNest was selected for H.E.R.O., the Harmonic Euro-African Ramp-up Orbit, supported by Harmonic Innovation Group, BeEntrepreneurs and Startup Africa Roadtrip. One of 20 startups selected from 324 applications across 23 countries.",
  },
  {
    ...seo("/insights"),
    body: "Practical notes on using AI well at work and in the classroom, written from real workshops with Kenyan teams.",
  },
  {
    ...seo("/programme"),
    body: "Four stages of creative intelligence: Sprouts ages 8-10, Explorers 11-12, Builders 13-14, Innovators 15-17.",
  },
  {
    ...seo("/events"),
    jsonLd: () => [...(featuredCamp ? [campEventSchema(featuredCamp)] : []), faqPage(campFaqs)],
    body: "AkiliNest creative AI bootcamps and holiday camps for children aged 8 to 17 at heARTspace, Kabarnet Road, off Ngong Road, Nairobi. The next intake runs November to December 2026, across all four programme stages, with session times confirmed on registration.",
  },
  {
    ...seo("/faq"),
    body: "FAQ: Will AI make my child lazy? How is AkiliNest different from school? What age ranges do you accept?",
  },
  {
    ...seo("/blog"),
    body: "Parent guides covering ChatGPT safety, AI cheating, CBC gaps, extracurricular activities Nairobi, future skills 2030.",
  },
  {
    ...seo("/parents-guide"),
    body: "Nairobi parent guide: who AkiliNest is perfect for, five steps to enrol, requirements to get started.",
  },
  {
    ...seo("/future-skills-report"),
    body: "Future Skills Report 2026: independent reasoning, creative articulation, AI literacy, digital safety, problem framing, ethical technology.",
  },
  {
    ...seo("/about"),
    body: "AkiliNest is an education and youth-development organisation based in Nairobi. We believe young people deserve more than access to technology: the knowledge to understand it, the judgement to use it well, the confidence to create with it, and the opportunity to benefit from it. AkiliNest works across education, AI literacy, career development and youth empowerment, through practical, project-based learning, and helps young people build the capabilities to use AI well, navigate changing opportunities and create meaningful futures.",
  },
  {
    ...seo("/contact"),
    body: "Contact AkiliNest Nairobi. Book a team discovery call, or join the kids bootcamp waiting list. Call 0742 238 684. WhatsApp 0702 820 845. Email akilinest@gmail.com.",
  },
  {
    ...seo("/pis"),
    body: "Parent Intelligence Series for Kenyan families. Five thoughtful sessions on technology and parenting.",
  },
  {
    ...seo("/privacy"),
    body: "AkiliNest privacy policy: your data rights and how we protect your information.",
  },
  ...searchPageShells,
  {
    ...seo("/terms"),
    body: "AkiliNest terms of service: enrolment terms, cancellation policy, and website use.",
  },
];

/**
 * Blog posts are read straight out of posts.ts, the same way insights are.
 * There used to be a hand-maintained copy of every slug, title and description
 * down here under a "keep in sync" comment, which is a promise no one keeps.
 */
function readBlogPosts() {
  const src = fs.readFileSync(path.resolve(__dirname, "../src/content/blog/posts.ts"), "utf8");
  const unescape = (v) => v.replace(/\\"/g, '"').replace(/\\n/g, "\n");
  const out = [];
  for (const chunk of src.split(/\n  \{\n    slug: "/).slice(1)) {
    const slug = chunk.slice(0, chunk.indexOf('"'));
    const title = /title:\s*\n?\s*"((?:[^"\\]|\\.)*)"/.exec(chunk);
    const description = /description:\s*\n?\s*"((?:[^"\\]|\\.)*)"/.exec(chunk);
    const date = /date:\s*"([^"]+)"/.exec(chunk);
    const heroImage = /heroImage:\s*"([^"]+)"/.exec(chunk);
    // Every paragraph, so the shell carries the article rather than a repeat
    // of its own meta description.
    const sections = readSections(chunk);
    const paragraphs = [];
    for (const block of chunk.match(/paragraphs:\s*\[([\s\S]*?)\n\s*\],/g) || []) {
      for (const m of block.matchAll(/"((?:[^"\\]|\\.)*)"/g)) paragraphs.push(unescape(m[1]));
    }
    if (title && description) {
      out.push({
        slug,
        title: unescape(title[1]),
        description: unescape(description[1]),
        date: date?.[1],
        heroImage: heroImage?.[1],
        paragraphs,
        sections,
      });
    }
  }
  return out;
}

const blogSlugs = readBlogPosts();

/**
 * The prerendered copy exists for crawlers that do not run JavaScript. In a real
 * browser it would flash unstyled for a moment before React replaces #root, so
 * this hides it the instant scripting is available. The class lands on <html>
 * before the body paints, so nothing is ever shown and then taken away.
 * Crawlers without JS never get the class and read the markup normally.
 */
const PRERENDER_HEAD = `<style>html.js [data-prerender]{display:none}</style>
  <script>document.documentElement.className+=" js"</script>`;

/**
 * Fonts are linked rather than @imported from the CSS, so every prerendered
 * route needs the same links the Vite shell has, or it renders in a fallback
 * face until the user navigates.
 */
const FONT_HEAD = `<link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&display=swap" />`;

/**
 * Page copy is written as plain prose, so an "&" in a title reaches the HTML
 * bare. Browsers forgive it, but it is invalid in an attribute and there is no
 * reason to hand a social scraper something it has to guess at.
 */
function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Escapes prose, then turns the markdown-style links the articles are written
 * with into real anchors, so the crawlable shell carries the same internal
 * links a reader clicks.
 */
function richTextToHtml(text) {
  return esc(text).replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (_, label, href) => `<a href="${href.startsWith("/") ? SITE + href : href}">${label}</a>`,
  );
}

function buildHtml({ title, description, path: pagePath, body, bodyHtml, h1, jsonLd }) {
  const url = `${SITE}${pagePath === "/" ? "" : pagePath}`;
  const fullTitle = title.includes("AkiliNest") ? title : `${title} | AkiliNest`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${url}" />
  <meta property="og:site_name" content="AkiliNest" />
  <meta property="og:title" content="${esc(fullTitle)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}/opengraph.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(fullTitle)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${SITE}/opengraph.jpg" />
  <link rel="icon" type="image/png" href="/logo.png" />
  <link rel="apple-touch-icon" href="/logo.png" />
${(() => { const d = jsonLd?.(); return d ? `  <script type="application/ld+json" data-prerender-ld>${JSON.stringify(d)}</script>\n` : ""; })()}  ${FONT_HEAD}
  ${PRERENDER_HEAD}
</head>
<body>
  <div id="root">
    <main data-prerender>
      <h1>${esc(h1 ?? title.split(" | ")[0])}</h1>
      <p>${esc(description)}</p>
      ${bodyHtml ?? `<p>${esc(body)}</p>`}
      <nav>
        <a href="${SITE}/">Home</a> |
        <a href="${SITE}/ai-training-kenya">AI Training Kenya</a> |
        <a href="${SITE}/kids-ai-bootcamps">AI for Kids</a> |
        <a href="${SITE}/ai-classes-for-kids-8-12-nairobi">AI Classes for Kids 8-12</a> |
        <a href="${SITE}/ai-for-teens-nairobi">AI for Teens</a> |
        <a href="${SITE}/ai-for-schools-kenya">AI for Schools</a> |
        <a href="${SITE}/for-youth">AI for Youth</a> |
        <a href="${SITE}/teams">Teams</a> |
        <a href="${SITE}/teams/corporate">Corporate Teams</a> |
        <a href="${SITE}/teams/educators">Educator Teams</a> |
        <a href="${SITE}/teams/organisations">Partner Organisations</a> |
        <a href="${SITE}/insights">Insights</a> |
        <a href="${SITE}/hero-2026">H.E.R.O. 2026</a> |
        <a href="${SITE}/blog">Parent Guides</a> |
        <a href="${SITE}/about">About</a> |
        <a href="${SITE}/contact">Contact</a>
      </nav>
    </main>
  </div>
  <script type="module" crossorigin src="/assets/index.js"></script>
</body>
</html>`;
}

function assetPrefix(pagePath) {
  const depth = pagePath === "/" ? 0 : pagePath.split("/").filter(Boolean).length;
  return depth === 0 ? "" : "../".repeat(depth);
}

function writeRoute(pagePath, html, indexHtml) {
  const dir = pagePath === "/" ? DIST : path.join(DIST, pagePath.slice(1));
  if (pagePath !== "/") fs.mkdirSync(dir, { recursive: true });

  // Match the built bundle specifically. A bare /<script[^>]+src=/ also matches
  // the Google Analytics tag that sits first in index.html, which produced a
  // malformed src and stopped the app hydrating on every prerendered route.
  const scriptMatch = indexHtml.match(/<script[^>]+src="(\/assets\/[^"]+\.js)"[^>]*><\/script>/);
  const cssMatch = indexHtml.match(/<link[^>]+href="(\/assets\/[^"]+\.css)"[^>]*>/);
  const prefix = assetPrefix(pagePath);

  let patched = html;
  if (scriptMatch) {
    const assetPath = scriptMatch[1].replace(/^\//, "");
    patched = patched.replace("/assets/index.js", `${prefix}${assetPath}`);
  }
  if (cssMatch) {
    const cssPath = cssMatch[1].replace(/^\//, "");
    patched = patched.replace(
      "</head>",
      `  <link rel="stylesheet" crossorigin href="${prefix}${cssPath}">\n</head>`,
    );
  }
  patched = patched.replace('href="/logo.png"', `href="${prefix}logo.png"`);

  // The Google tag lives in index.html, and only the homepage is built from
  // index.html, so every other route shipped without it: a visitor landing on
  // a blog post from Google or Medium was never counted. Copy the same block
  // across rather than a second hand-kept snippet. Search Console verification
  // also depends on this tag, so it must never silently disappear.
  const gtag = indexHtml.match(/<!-- Google tag \(gtag\.js\) -->[\s\S]*?<\/script>\s*<script>[\s\S]*?<\/script>/)?.[0];
  if (!gtag) throw new Error("Google tag not found in index.html; Analytics and Search Console verification depend on it");
  patched = patched.replace("<head>\n", `<head>\n  ${gtag}\n`);

  const outFile = pagePath === "/" ? path.join(DIST, "index.html") : path.join(dir, "index.html");

  if (pagePath === "/") {
    let root = indexHtml;
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] || "AkiliNest";
    root = root.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`); // already escaped by buildHtml
    const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
    if (desc) {
      root = root.replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${desc}"`);
    }
    // Social scrapers never run our JavaScript, so whatever sits in index.html
    // is the card WhatsApp and LinkedIn show forever. Syncing it from the same
    // title and description as the rest of the shell stops the two drifting,
    // which is how the homepage came to advertise only the kids programmes.
    root = root
      .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${title}"`)
      .replace(/<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${title}"`);
    if (desc) {
      root = root
        .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${desc}"`)
        .replace(/<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${desc}"`);
    }
    // The homepage otherwise ships an empty #root, so crawlers that do not run
    // JavaScript (OAI-SearchBot among them) see no copy at all on the one page
    // that matters most. React replaces this markup on hydration.
    // Organization data is emitted by react-helmet at runtime, so it never
    // reaches crawlers that do not execute JavaScript. Emit it statically too,
    // from the same builder the page uses rather than a second copy that drifts.
    const orgLd = [organizationSchema(), websiteSchema()];
    root = root.replace(
      "</head>",
      `  <script type="application/ld+json" data-prerender-ld>${JSON.stringify(orgLd)}</script>\n  ${PRERENDER_HEAD}\n</head>`,
    );

    const fallback = html.match(/<main data-prerender>[\s\S]*?<\/main>/)?.[0];
    if (fallback) {
      // Match the container whether or not a previous run already filled it,
      // so re-running without a fresh vite build still refreshes the copy.
      // The injected markup contains no nested divs, so the lazy match ends on
      // the container's own closing tag whether or not it is already filled.
      root = root.replace(
        /<div id="root">[\s\S]*?<\/div>/,
        `<div id="root">${fallback}</div>`,
      );
    }
    fs.writeFileSync(outFile, root);
  } else {
    fs.writeFileSync(outFile, patched);
  }
}

function generateSitemap() {
  // lastmod only where the content records a real date; a build timestamp on
  // every URL tells crawlers nothing and teaches them to ignore the field.
  const blogDates = Object.fromEntries([
    ...blogSlugs.map((b) => [`/blog/${b.slug}`, b.date]),
    ...insightPosts.map((p) => [`/insights/${p.slug}`, p.date]),
  ]);
  const urls = [
    ...staticPages.map((p) => p.path),
    ...insightPosts.map((p) => `/insights/${p.slug}`),
    ...blogSlugs.map((b) => `/blog/${b.slug}`),
  ];
  const priority = (u) =>
    u === "/" ? "1.0" : u === "/kids-ai-bootcamps" ? "0.95" : u === "/blog" ? "0.9" : "0.8";

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE}${u === "/" ? "" : u}</loc>${blogDates[u] ? `\n    <lastmod>${blogDates[u]}</lastmod>` : ""}
    <changefreq>${u.startsWith("/blog") ? "weekly" : "monthly"}</changefreq>
    <priority>${priority(u)}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  fs.writeFileSync(path.join(DIST, "sitemap.xml"), xml);
  console.log(`Generated sitemap.xml with ${urls.length} URLs`);
}

function main() {
  if (!fs.existsSync(DIST)) {
    console.error("Dist folder not found. Run vite build first.");
    process.exit(1);
  }

  const indexHtml = fs.readFileSync(path.join(DIST, "index.html"), "utf8");

  // The homepage shell carries the words a visitor reads, and the two article
  // lists carry real links, so a crawler that runs no JavaScript sees both.
  const read = (p) => JSON.parse(fs.readFileSync(path.resolve(__dirname, p), "utf8"));
  const home = read("./homeShell.json");
  const homeFaqs = read("../src/content/homeFaqs.json");
  const list = (base, posts) =>
    `<h2>Articles</h2>\n      <ul>${posts
      .map((p) => `<li><a href="${SITE}${base}/${p.slug}">${esc(p.title)}</a>: ${esc(p.description)}</li>`)
      .join("\n      ")}</ul>`;
  const shells = {
    "/":
      home.map((b) => `<${b.tag}>${esc(b.text)}</${b.tag}>`).join("\n      ") +
      `<h2>${esc(homeFaqs.heading)}</h2>` +
      homeFaqs.items.map((i) => `<h3>${esc(i.q)}</h3>\n      <p>${richTextToHtml(i.a)}</p>`).join("\n      "),
    "/blog": list("/blog", blogSlugs),
    "/insights": list("/insights", insightPosts),
  };

  for (const page of staticPages) {
    const extra = shells[page.path];
    const html = buildHtml(extra ? { ...page, bodyHtml: `<p>${esc(page.body)}</p>\n      ${extra}` } : page);
    writeRoute(page.path, html, indexHtml);
    console.log(`SEO page: ${page.path}`);
  }

  for (const post of insightPosts) {
    const html = buildHtml({
      path: `/insights/${post.slug}`,
      title: `${post.title} | AkiliNest`,
      h1: post.title,
      description: post.description,
      body: post.body,
      bodyHtml: post.sections.length ? sectionsToHtml(post.sections) : undefined,
      jsonLd: () => ({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        author: { "@type": "Organization", name: "AkiliNest" },
        publisher: {
          "@type": "Organization",
          name: "AkiliNest",
          logo: { "@type": "ImageObject", url: `${SITE}/logo.png` },
        },
        mainEntityOfPage: `${SITE}/insights/${post.slug}`,
      }),
    });
    writeRoute(`/insights/${post.slug}`, html, indexHtml);
    console.log(`SEO insight: /insights/${post.slug}`);
  }

  for (const post of blogSlugs) {
    const html = buildHtml({
      path: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      jsonLd: () =>
        post.date
          ? blogPostingSchema({
              title: post.title,
              description: post.description,
              slug: post.slug,
              date: post.date,
              image: post.heroImage,
            })
          : undefined,
      bodyHtml: post.sections.length ? sectionsToHtml(post.sections) : `<p>${esc(post.description)}</p>`,
    });
    writeRoute(`/blog/${post.slug}`, html, indexHtml);
    console.log(`SEO blog: /blog/${post.slug}`);
  }

  // robots.txt
  const robots = `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;
  fs.writeFileSync(path.join(DIST, "robots.txt"), robots);

  // llms.txt: a short, curated summary for AI assistants. Generated here so it
  // is regenerated with every build and cannot drift from the real routes.
  const llms = `# AkiliNest

> AI for kids in Nairobi, Kenya: creative AI classes and holiday bootcamps for children aged 8 to 17. AkiliNest is an education and youth-development organisation in Nairobi, Kenya, helping young people build the knowledge, capabilities and confidence to learn, create, work and make informed decisions in an AI-driven world.

More than 1,000 children have been taught technology skills by the AkiliNest team.

AkiliNest serves three audiences, because what a nine-year-old needs from AI and what a twenty-two-year-old needs from it are not the same thing.

For children aged 8 to 17, we build the foundations: creativity, critical thinking, communication, problem-solving and responsible use of technology. This runs as creative AI bootcamps across four stages: Sprouts (8-10), Explorers (11-12), Builders (13-14) and Innovators (15-17).

For youth, we build practical AI capabilities for learning, work, career development, entrepreneurship and everyday life. AI should amplify a young person's capability, not replace their thinking.

For organisations, we design and implement education and youth programmes that respond to changing skills, employment and technology needs, and we run practical AI training for workplace and educator teams.

The World Economic Forum's Future of Jobs Report 2025 estimates that 39% of workers' existing skill sets may be transformed or become outdated by 2030. Access to AI tools is only one part of the equation: young people also need to know how to use AI well, how to think alongside it, how to prepare for changing opportunities, and how to turn knowledge into capability.

AkiliNest was selected for H.E.R.O. 2026, the Harmonic Euro-African Ramp-up Orbit, one of 20 startups selected from 324 applications across 23 countries.

## For Kids
- AI for kids: creative AI bootcamps for children aged 8-17, mapped to the OECD and European Commission AI Literacy Framework: ${SITE}/kids-ai-bootcamps
- What AI literacy for kids means, explained for parents: ${SITE}/blog/ai-literacy-framework-explained-for-parents
- AI classes for kids aged 8 to 12: ${SITE}/ai-classes-for-kids-8-12-nairobi
- AI classes for teens aged 13 to 17: ${SITE}/ai-for-teens-nairobi
- Programme stages: ${SITE}/programme
- Camps and events: ${SITE}/events
- Parent Intelligence Series: ${SITE}/pis
- Parents' guide: ${SITE}/parents-guide
- Parent guides and articles: ${SITE}/blog

## For Youth
- AI training for young people aged 18 to 34, individually or as a group: ${SITE}/for-youth

## For Organisations
- All four pathways: ${SITE}/teams
- Programme design and implementation partnerships: ${SITE}/teams/organisations
- Corporate and enterprise AI training: ${SITE}/teams/corporate
- AI training for educator teams and teachers: ${SITE}/teams/educators
- AI for schools, teachers and learners: ${SITE}/ai-for-schools-kenya
- AI training in Kenya: ${SITE}/ai-training-kenya
- Book a discovery call: ${SITE}/contact

## Company
- About AkiliNest: ${SITE}/about
- Insights: ${SITE}/insights
- H.E.R.O. 2026 selection: ${SITE}/hero-2026
- FAQ: ${SITE}/faq
- Contact: ${SITE}/contact

## Contact
- Email: akilinest@gmail.com
- Calls: +254 742 238 684
- Instagram: https://www.instagram.com/akilinestkids/
- TikTok: https://www.tiktok.com/@akili.nest
- WhatsApp: +254 702 820 845
- Location: Nairobi, Kenya
- Kids bootcamp venue: heARTspace, Kabarnet Road, off Ngong Road, Nairobi
`;
  fs.writeFileSync(path.join(DIST, "llms.txt"), llms);
  console.log("Generated llms.txt");

  generateSitemap();
  console.log("SEO generation complete.");
}

main();
