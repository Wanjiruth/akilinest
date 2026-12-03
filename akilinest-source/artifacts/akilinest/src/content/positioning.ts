/**
 * The AkiliNest positioning copy: who we are, who we serve, and why.
 *
 * AkiliNest is an education and youth-development organisation, not an AI
 * training company with two products. That distinction is the point of this
 * module. The homepage, /about, /teams and the two new audience pages all say
 * it, and they have to say it the same way, so the sentences live here once
 * rather than being retyped into four components that then drift.
 *
 * Three audiences, one world:
 *   Kids          foundations for an AI-shaped world
 *   Youth         practical AI capability for work, opportunity and daily life
 *   Organisations a partner who designs and implements youth programmes
 *
 * The Kids side keeps every page and URL it already had; what changes is the
 * language wrapped around it.
 */

import faqs from "./faqs.json";

/** The sentence the whole brand hangs from. Used on /about and the homepage. */
export const ANCHOR =
  "We help young people build the capabilities to use AI well, navigate changing opportunities and create meaningful futures.";

/**
 * The one number the site states about reach. It is the founder's own count,
 * given on 2026-09-13: more than 1,000 children taught technology so far. Do not
 * round it up, and do not attach a start year to it.
 */
export const LEARNERS_PROOF = "More than 1,000 children taught technology skills by our team.";

/**
 * "The best" is the founder's positioning, decided on 2026-09-13: AkiliNest
 * teaches kids and upskills youth, where competitors do one or the other.
 * Wherever the site says it, these reasons sit next to it, so the claim always
 * comes with something a parent can check. Only add a reason that is true.
 */
export const BEST_HEADING = "The best AI training for kids and youth in Kenya, and why we can say so.";

export const whyAkiliNest = [
  {
    title: "Kids and youth, under one roof",
    desc: "Creative AI bootcamps for young people from age 10 to Form 4 leavers in the school holidays, and AI upskilling that keeps young people relevant in the job market and growing their enterprises.",
  },
  {
    title: "More than 1,000 children taught",
    desc: "Our team has taught more than 1,000 children technology skills.",
  },
  {
    title: "Measured against an international standard",
    desc: "The kids programme is mapped to the AI Literacy Framework from the OECD and the European Commission.",
  },
  {
    title: "Selected for H.E.R.O. 2026",
    desc: "One of 20 startups chosen from 324 applications across 23 countries.",
  },
] as const;

/** What AkiliNest is, in one sentence. The homepage hero subhead. */
export const MISSION =
  "AkiliNest is an education and youth-development organisation helping young people build the knowledge, capabilities and confidence to learn, create, work and make informed decisions in an AI-driven world.";

/**
 * The three audiences, in the order they appear everywhere: youngest first,
 * then the organisations that reach them at scale.
 *
 * Kids and Youth are their own top-level sections. Organisations sits under
 * the /teams umbrella with the corporate and educator pathways, because those
 * three all describe the same buyer: an organisation commissioning work.
 */
export const audiences = [
  {
    key: "kids",
    name: "AI for Kids",
    lead: "Build the foundations.",
    desc: "We build the foundations: creativity, critical thinking, communication, problem-solving and responsible use of technology.",
    cta: "Explore the kids programme",
    href: "/ai-classes",
  },
  {
    key: "youth",
    name: "AI for Youth",
    lead: "Build practical capability.",
    desc: "We upskill young people with practical AI, so they stay relevant in the job market and grow the skills to build better enterprises.",
    cta: "Explore AI for youth",
    href: "/ai-classes#youth",
  },
  {
    key: "organisations",
    name: "For Organisations",
    lead: "Build programmes that reach further.",
    desc: "We design and implement education and youth programmes that respond to changing skills, employment and technology needs.",
    cta: "Explore partnerships",
    href: "/teams#organisations",
  },
] as const;

/**
 * The problem the organisation exists to answer, stated once.
 *
 * The 39% figure is the World Economic Forum's Future of Jobs Report 2025.
 * Named in the copy rather than left as "research shows", because a programme
 * manager evaluating us will want to check it.
 */
export const PROBLEM_HEADING =
  "AI is changing what young people need to know and how they will work.";

export const problemLead = [
  "AI is already changing how people learn, create and work. The World Economic Forum's Future of Jobs Report 2025 estimates that 39% of workers' existing skill sets may be transformed or become outdated by 2030. At the same time, demand is growing for both technology skills and human capabilities such as creative thinking and analytical thinking.",
  "But access to AI tools is only one part of the equation.",
] as const;

/** What young people need beyond access to the tools. */
export const youngPeopleNeed = [
  {
    title: "How to use AI well",
    desc: "Not just what tool to open, but how to use it to learn, research, communicate, create and solve problems.",
  },
  {
    title: "How to think alongside AI",
    desc: "AI can generate answers quickly. Young people still need judgement, critical thinking and the ability to question what they receive.",
  },
  {
    title: "How to prepare for changing opportunities",
    desc: "Career pathways are evolving. Young people need exposure to emerging fields and the capabilities that will remain valuable.",
  },
  {
    title: "How to turn knowledge into capability",
    desc: "Knowing about AI is different from being able to use it effectively in real situations.",
  },
] as const;

export const OUR_RESPONSE =
  "We turn AI from something young people hear about into something they can understand, use and apply meaningfully.";

/**
 * The five capabilities the kids programme builds. Deliberately not framed as
 * job preparation: children do not need to be prepared for a specific job yet,
 * they need what holds underneath whichever job arrives.
 */
export const kidsCapabilities = [
  {
    title: "Think critically",
    desc: "Question, investigate and make sense of information.",
  },
  {
    title: "Create",
    desc: "Turn ideas into stories, games, websites, animations and other projects.",
  },
  {
    title: "Solve problems",
    desc: "Move from ideas to practical solutions.",
  },
  {
    title: "Communicate",
    desc: "Develop and express ideas clearly.",
  },
  {
    title: "Use AI responsibly",
    desc: "Understand AI as a tool that can extend their capabilities without replacing their own thinking.",
  },
] as const;

/** The five areas the youth work covers. */
export const youthFocus = [
  {
    key: "work",
    name: "AI for Work",
    desc: "Use AI to research, write, organise information, communicate and improve everyday workflows.",
  },
  {
    key: "employability",
    name: "AI for Employability",
    desc: "Build practical capabilities that complement what employers increasingly expect from workers.",
  },
  {
    key: "learning",
    name: "AI for Learning",
    desc: "Use AI to understand difficult topics, research effectively, explore ideas and support independent learning.",
  },
  {
    key: "careers",
    name: "AI & Career Exploration",
    desc: "Use AI to research careers, understand industries, identify skills and make more informed choices.",
  },
  {
    key: "entrepreneurship",
    name: "AI for Entrepreneurship",
    desc: "Use AI to explore opportunities, research markets, develop ideas and support early-stage business work.",
  },
] as const;

export const YOUTH_PRINCIPLE = "AI should amplify your capability, not replace your thinking.";

/** The sectors partner organisations work in. */
export const partnerSectors = [
  "Education",
  "Youth development",
  "Employability",
  "Entrepreneurship",
  "Digital inclusion",
  "Career development",
] as const;

/** What AkiliNest does for a partner organisation. */
export const partnerServices = [
  {
    key: "design",
    name: "Programme Design",
    desc: "We develop practical learning experiences around the needs of a specific community or target group.",
  },
  {
    key: "curriculum",
    name: "Curriculum Development",
    desc: "We create accessible, age-appropriate content around AI, work, careers and practical capability.",
  },
  {
    key: "implementation",
    name: "Programme Implementation",
    desc: "We deliver programmes directly or work with partner teams and facilitators.",
  },
  {
    key: "capacity",
    name: "Capacity Building",
    desc: "We equip educators, facilitators and youth-serving organisations with practical AI knowledge.",
  },
  {
    key: "community",
    name: "Community Engagement",
    desc: "We design programmes around the realities of the communities they are intended to serve.",
  },
  {
    key: "impact",
    name: "Learning & Impact",
    desc: "We document what works, gather feedback and use implementation insights to improve programmes.",
  },
] as const;

/** How a partnership runs, first conversation to hand-back. */
export const partnerProcess = [
  {
    title: "A first conversation",
    desc: "You tell us who the young people are and the outcome you are working towards. No proposal yet.",
  },
  {
    title: "Scoping",
    desc: "We work out what the programme needs: who delivers it, where, for how long, and what it will cost.",
  },
  {
    title: "Design",
    desc: "Curriculum, sessions and materials built around the community the programme is meant to serve.",
  },
  {
    title: "Delivery",
    desc: "We run it, prepare your facilitators to run it, or both.",
  },
  {
    title: "Learning",
    desc: "We document what worked and what did not, and hand those insights back to you.",
  },
] as const;

export const partnerFaqs = faqs.partnerFaqs;

export const PARTNER_CTA_HEADING =
  "Have a youth-development challenge you're trying to solve?";
export const PARTNER_CTA_SUB = "Let's explore what an AkiliNest programme could look like.";
export const PARTNER_CTA_LABEL = "Partner with us";
