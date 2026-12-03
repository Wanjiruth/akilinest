/**
 * One title, description, keyword set and H1 per route.
 *
 * These used to be written twice: once in each page's <PageMeta>, and again in
 * scripts/generate-seo.mjs for the prerendered shell. Nothing kept the copies
 * honest, so they drifted. The homepage advertised only the kids programmes on
 * every shared link for months; /faq and /pis served a different <title>
 * depending on whether the crawler ran JavaScript; and /events invited people
 * to a waiting list in one copy while the other announced the intake as open.
 *
 * Plain .mjs, like schema.mjs, because both consumers have to read it: Vite for
 * the app, and Node for the generator. Types are in pageSeo.d.ts.
 *
 * `h1` is the shell's crawlable heading and must match what the page component
 * actually renders. `keywords` is only read by the app; Google ignores the tag,
 * so the shell does not bother emitting it.
 */
export const PAGE_SEO = {
  "/": {
    title: "AkiliNest | AI Classes for Kids & Youth in Kenya",
    description:
      "AI classes for young people from age 10 to Form 4 leavers in Nairobi: online classes at KES 1,500 per hour per student, Saturday AI classes and holiday bootcamps in 2027. WhatsApp 0702 820 845.",
    keywords: ["AI for kids Kenya", "AI classes for kids Nairobi", "AkiliNest", "online AI classes Kenya", "AI for youth Kenya"],
    h1: "Preparing young people for an AI-shaped world.",
  },
  "/ai-classes": {
    title: "AI Classes for Kids & Youth in Nairobi: Online, Private, Bootcamps | AkiliNest",
    description:
      "AI classes in Nairobi from age 10 to Form 4 leavers: online classes at KES 1,500 per hour per student, Saturday AI classes, private and at-home classes, and three-week holiday bootcamps (KES 20,000, next in 2027). AI upskilling for youth too.",
    keywords: [
      "AI for kids Nairobi",
      "AI for kids Kenya",
      "AI classes for kids Nairobi",
      "AI bootcamp for kids Nairobi",
      "online AI classes Kenya",
      "Saturday AI classes Nairobi",
      "private AI tutor Nairobi",
      "AI training for youth Kenya",
      "AI skills for youth Kenya",
    ],
    h1: "AI classes for kids and young people in Nairobi.",
  },
  "/about": {
    title: "About AkiliNest | Education & Youth Development in Kenya",
    description:
      "AkiliNest is an education and youth-development organisation based in Nairobi, working across AI literacy, career development and youth empowerment through practical, project-based learning.",
    keywords: [
      "AkiliNest",
      "youth development organisation Kenya",
      "AI literacy Kenya",
      "about AkiliNest",
    ],
    h1: "Young people deserve more than access to technology.",
  },
  "/teams": {
    title: "AI Training & Youth Programmes for Schools and Organisations in Kenya | AkiliNest",
    description:
      "AI training in Kenya for schools and organisations: corporate AI training for workplace teams, AI training for teachers, youth AI cohorts, and programme partnerships for education and youth development.",
    keywords: [
      "corporate AI training Kenya",
      "AI training for teams Kenya",
      "AI training Kenya",
      "AI training for teachers Kenya",
      "AI for schools Kenya",
      "youth programmes Kenya",
      "AI upskilling Kenya",
    ],
    h1: "AI training and youth programmes for organisations in Kenya.",
  },
  "/blog": {
    title: "Parent Guides: Raising Kids in the AI Era, for Kenyan Parents | AkiliNest",
    description:
      "Research-backed guides for Kenyan parents: AI safety, CBC gaps, extracurriculars, future skills, and creative programmes for young people from age 10 to Form 4 leavers.",
    keywords: [
      "parenting AI era Nairobi",
      "extracurricular activities kids Nairobi",
      "creative classes children Kenya",
      "CBC curriculum gaps",
      "ChatGPT safe for kids",
      "parent guides AI Kenya",
    ],
    h1: "Parent guides",
  },
  "/contact": {
    title: "Contact AkiliNest | AI for Kids, Youth & Teams in Nairobi",
    description:
      "Ask about AI classes for kids or book a team discovery call. Call 0742 238 684, WhatsApp 0702 820 845 or email akilinest@gmail.com.",
    keywords: ["contact AkiliNest", "AI training Kenya", "AI bootcamp Nairobi"],
    h1: "Tell us what you are trying to do.",
  },
  "/faq": {
    title: "AI Training FAQ for Parents & Teams in Kenya | AkiliNest",
    description:
      "Answers to what Kenyan parents actually ask: Is AI safe? Will my child stop thinking? How is AkiliNest different from school? Ages 10 to Form 4 leavers.",
    keywords: [
      "AkiliNest FAQ",
      "AI safe for kids",
      "creative programmes Nairobi",
      "children AI education Kenya",
    ],
    h1: "AI training questions parents actually ask.",
  },
  "/future-skills-report": {
    title: "The Future Skills Report 2026: What Kenyan Kids Need | AkiliNest",
    description:
      "Research-backed report for Kenyan parents: the six skills children need before 2030, what schools are missing, and what the data says about AI and young minds.",
    keywords: [
      "future skills children 2030",
      "Nairobi kids skills AI era",
      "critical thinking children Kenya",
      "AI education report parents",
    ],
  },
  "/hero-2026": {
    title: "AkiliNest Selected for H.E.R.O. 2026 | Harmonic Innovation Group",
    description:
      "AkiliNest was selected for H.E.R.O. 2026, the Harmonic Euro-African Ramp-up Orbit acceleration and internationalisation programme. One of 20 startups selected from 324 applications across 23 countries.",
    keywords: ["H.E.R.O. 2026", "Harmonic Euro-African Ramp-up Orbit", "AkiliNest"],
    h1: "AkiliNest selected for H.E.R.O. 2026.",
  },
  "/parents-guide": {
    title: "The Nairobi Parent's Guide to Raising Thinkers in the AI Era | AkiliNest",
    description:
      "Is AkiliNest right for your family? A complete guide for Kenyan parents: who it's for, what to expect, how to start, and what children actually learn.",
    keywords: [
      "Nairobi parent guide AI children",
      "creative programmes kids Nairobi",
      "extracurricular activities Nairobi",
      "raising kids AI era Kenya",
    ],
  },
  "/pis": {
    title: "AI Workshops for Parents in Nairobi | AkiliNest",
    description:
      "Five thoughtful parent sessions for Kenyan families: AI safety, screens, creation, digital identity, and future skills. Not fear-based.",
    keywords: ["parenting AI era Nairobi", "parent workshops Kenya", "raising kids technology Africa"],
    h1: "AI workshops for parents in Nairobi.",
  },
  "/privacy": {
    title: "Privacy Policy | AkiliNest",
    description:
      "How AkiliNest collects, uses, and protects your personal information.",
  },
  "/ai-classes-for-kids-10-12-nairobi": {
    title: "AI Classes for Kids Aged 10 to 12 in Nairobi | AkiliNest",
    description:
      "AI classes for kids aged 10 to 12 in Nairobi. The Explorers stage teaches children to question AI, not just use it. Small-group holiday bootcamps, next in 2027.",
    keywords: [
      "AI classes for kids Nairobi",
            "AI classes for 10 year olds Nairobi",
      "AI for primary school kids Kenya",
    ],
    h1: "AI classes for kids aged 10 to 12 in Nairobi.",
  },
  "/ai-for-teens-nairobi": {
    title: "AI Classes for Teens in Nairobi, 13 to Form 4 Leavers | AkiliNest",
    description:
      "AI classes for teenagers in Nairobi, age 13 to Form 4 leavers. Builders make real digital products; Innovators tackle real problems with research and ethics.",
    keywords: [
      "AI for teens Nairobi",
      "AI classes for teenagers Kenya",
      "AI bootcamp for teens Nairobi",
      "tech holiday programme teens Nairobi",
    ],
    h1: "AI classes for teens in Nairobi, age 13 to Form 4 leavers.",
  },
  "/ai-for-schools-kenya": {
    title: "AI for Schools in Kenya | Teacher Training & Learner Programmes | AkiliNest",
    description:
      "AI for schools in Kenya: a six-session AI programme for teaching teams, and AI learning for learners designed with your school. On site, aligned to Kenya's Data Protection Act.",
    keywords: [
      "AI for schools Kenya",
      "AI programme for schools Kenya",
      "AI curriculum for schools Kenya",
      "AI in schools Nairobi",
    ],
    h1: "AI for schools in Kenya.",
  },
  "/terms": {
    title: "Terms of Service | AkiliNest",
    description:
      "Terms and conditions for AkiliNest programmes, enrolment, and website use.",
  },
  "/private-ai-tutor-nairobi": {
    title: "Private AI Tutor in Nairobi, Online or at Home | AkiliNest",
    description:
      "Private AI classes in Nairobi, online or at home. Online: KES 1,500 per hour per student. Home classes: ask us. WhatsApp 0702 820 845.",
    keywords: ["private AI tutor Nairobi", "AI tutor for kids Kenya", "online AI classes Kenya"],
    h1: "Private AI tutor in Nairobi, online or at home.",
  },
};

/**
 * Props for <PageMeta>. Throws rather than silently rendering an untitled page:
 * a typo'd route is a bug worth failing the build over, not a blank <title>.
 */
export function pageSeo(path) {
  const entry = PAGE_SEO[path];
  if (!entry) throw new Error(`No PAGE_SEO entry for "${path}"`);
  const { h1, ...meta } = entry;
  return { ...meta, path };
}
