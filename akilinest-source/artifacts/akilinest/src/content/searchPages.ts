/**
 * Pages built for one specific search each, the way a parent or a head teacher
 * actually types it: "AI classes for kids 8 to 12 Nairobi", "AI for teens
 * Nairobi", "AI for schools Kenya".
 *
 * Rules, because pages like these slide into spam quickly:
 * - One search intent per page, and never one another page already owns.
 *   /kids-ai-bootcamps owns "AI for kids", /events owns the holiday camp,
 *   /teams/educators owns "AI training for teachers". These pages go narrower.
 * - Every sentence is already true somewhere on the site: the stage lists in
 *   kids.ts, the age article in blog/posts.ts, the educator programme, the
 *   partner services. Nothing about session times or prices, which are not
 *   published, and nothing about session schedules the site has not announced.
 * - Each page has to be worth reading without the others.
 *
 * Plain data with no imports, so scripts/generate-seo.mjs can load it in Node
 * and put the same copy in the crawlable shell.
 */

export type SearchPageSection = {
  heading: string;
  paragraphs: string[];
  /** Topics listed under the paragraphs, e.g. a stage's "What they learn". */
  bullets?: string[];
  /** A short line set apart at the end, e.g. "What you should see at home". */
  note?: string;
};

export type SearchPage = {
  path: string;
  eyebrow: string;
  h1: string;
  lead: string[];
  facts: { label: string; value: string }[];
  sections: SearchPageSection[];
  faqs: { q: string; a: string }[];
  /** Where the reader goes next. */
  primaryCta: { label: string; href: string };
  related: { label: string; href: string }[];
  /** Closing band: kids pages end on the camp CTA, the schools page on a call. */
  closing: "camp" | "schools";
};

const COST_ANSWER =
  "Fees depend on the intake, so we do not publish a fixed price. Call us on 0742 238 684 or WhatsApp 0702 820 845 and we will tell you the current figure and exactly what your child will be doing.";

const WHERE_ANSWER =
  "The holiday bootcamps run at heARTspace, Kabarnet Road, off Ngong Road, Nairobi. The next intake is November to December 2026, and session times are confirmed when you register.";

export const searchPages: SearchPage[] = [
  {
    path: "/ai-classes-for-kids-8-12-nairobi",
    eyebrow: "AI classes for younger children",
    h1: "AI classes for kids aged 8 to 12 in Nairobi.",
    lead: [
      "Between 8 and 12, the goal is not to make a child good at using AI. It is to make sure that when AI arrives, it stretches their thinking instead of replacing it.",
      "AkiliNest teaches this age group in two stages, Sprouts for ages 8 to 10 and Explorers for ages 11 to 12, through creative AI bootcamps in small groups during the school holidays in Nairobi.",
    ],
    facts: [
      { label: "Ages", value: "8 to 12" },
      { label: "Stages", value: "Sprouts (8–10), Explorers (11–12)" },
      { label: "Where", value: "heARTspace, off Ngong Road, Nairobi" },
      { label: "Next intake", value: "November–December 2026" },
    ],
    sections: [
      {
        heading: "Ages 8 to 10: creativity first, AI last",
        paragraphs: [
          "At this age children are building the confidence to have ideas at all, and to show them to other people. A tool that produces a polished result instantly can quietly teach a child that their own version was not good enough.",
          "So Sprouts starts with storytelling, characters, colour and world-building. Children write and draw their own thing first. AI comes in at the end, to illustrate or narrate something the child has already decided, and the child stays clearly the author.",
        ],
        bullets: [
          "Storytelling and character creation",
          "Colours, shapes and emotions",
          "Imagination and world-building",
          "Creative confidence and articulation",
          "Whose idea is it? Giving credit for work",
        ],
        note: "What you should see at home: they can tell you the story without reading it back to you.",
      },
      {
        heading: "Ages 11 to 12: learning to question it",
        paragraphs: [
          "Eleven and twelve is the best age to learn that AI can be wrong, because children this age genuinely enjoy catching a machine out.",
          "Explorers learn roughly how these tools produce text: that they predict rather than know, and that a confident tone is not evidence. They practise checking a claim against another source, and noticing when an answer sounds right but says nothing.",
        ],
        bullets: [
          "How AI works and learns",
          "Prompting with intention",
          "Digital safety and media literacy",
          "Articulating ideas in their own words",
          "Where AI's data comes from, and its cost to the planet",
        ],
        note: "What you should see at home: they tell you the AI got something wrong, and can say how they knew.",
      },
      {
        heading: "How every session runs",
        paragraphs: [
          "The same cycle at both stages. Think first: independent reasoning before any tool is opened. Write creatively: the idea goes into the child's own words. Use AI: to critique, expand and challenge, not to answer. Present: the child explains and defends what they made.",
          "The programme is mapped to the AI Literacy Framework from the OECD and the European Commission, so you can see how this work fits what children internationally are expected to learn about AI.",
        ],
      },
      {
        heading: "Is your child ready?",
        paragraphs: [
          "Signs they are: they can tell you what they think before you tell them what you think, they ask why rather than only what, and they are willing to show you something unfinished.",
          "Signs to slow down: their first instinct on any question is to look it up rather than guess, or they cannot explain something they have just produced. None of this is about intelligence. It is about whether the habit of thinking has had room to form, which is exactly what these stages are built to give it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is 8 too young for AI?",
        a: "Not for the way Sprouts uses it. At 8 to 10, children create their own stories and characters first, and AI only comes in at the end to illustrate or narrate what they have already decided. The skill being built is having ideas, not operating a tool.",
      },
      {
        q: "Will AI make my child lazy?",
        a: "Not when it is used inside a structure. Children think before AI is opened, AI is used to challenge their ideas rather than supply them, and they explain their reasoning in their own words afterwards.",
      },
      {
        q: "Which stage is right for my child?",
        a: "Sprouts is for ages 8 to 10 and Explorers for ages 11 to 12. Stages follow age and readiness rather than school year, so if your child sits near a boundary, message us about them and we will say which fits.",
      },
      { q: "Where and when are the classes?", a: WHERE_ANSWER },
      { q: "How much does it cost?", a: COST_ANSWER },
    ],
    primaryCta: { label: "Register your child", href: "/contact" },
    related: [
      { label: "All four stages", href: "/programme" },
      { label: "What age should kids start learning AI?", href: "/blog/what-age-should-kids-start-learning-ai-akilnest" },
      { label: "Is AI safe for my child?", href: "/blog/is-chatgpt-safe-for-my-child" },
      { label: "AI classes for teens, 13 to 17", href: "/ai-for-teens-nairobi" },
    ],
    closing: "camp",
  },
  {
    path: "/ai-for-teens-nairobi",
    eyebrow: "AI classes for teenagers",
    h1: "AI classes for teens in Nairobi, ages 13 to 17.",
    lead: [
      "Teenagers do not need another app. They need to build real things with AI, and the judgement to know what they are willing to put their name to.",
      "AkiliNest teaches teenagers in two stages, Builders for ages 13 to 14 and Innovators for ages 15 to 17, through creative AI bootcamps in small groups during the school holidays in Nairobi.",
    ],
    facts: [
      { label: "Ages", value: "13 to 17" },
      { label: "Stages", value: "Builders (13–14), Innovators (15–17)" },
      { label: "Where", value: "heARTspace, off Ngong Road, Nairobi" },
      { label: "Next intake", value: "November–December 2026" },
    ],
    sections: [
      {
        heading: "Ages 13 to 14: building real things",
        paragraphs: [
          "By 13 a young person can hold a project across several sessions, which means they can experience what actually teaches judgement: making something, finding out it does not work, and deciding what to change.",
          "Builders make real digital products, using tools such as Figma, Lovable, NotebookLM and Canva. Every project starts from a written creative brief before any tool opens, so they can always say what they were trying to do and whether they did it.",
        ],
        bullets: [
          "Branding and design thinking",
          "AI-assisted content with intent",
          "User research and feedback",
          "Portfolio development",
          "Copyright, credit and AI-made content",
        ],
        note: "What you should see at home: they talk about what they would change next time.",
      },
      {
        heading: "Ages 15 to 17: judgement and consequences",
        paragraphs: [
          "Old enough to work on real problems, and old enough for the ethical questions to be real rather than hypothetical. Whose data is this? Who is affected if this is wrong? What am I willing to put my name to?",
          "Innovators take on original research and real-world problems, and finish with solutions they can defend and communicate with confidence.",
        ],
        bullets: [
          "Advanced AI literacy",
          "Product strategy and innovation",
          "Research methodology",
          "Entrepreneurship and ethical AI",
          "Bias and the data behind AI systems",
        ],
        note: "What you should see at home: they can argue against their own conclusion.",
      },
      {
        heading: "AI and school work",
        paragraphs: [
          "From about 15, academic honesty stops being abstract, because the work starts to count. A teenager who has spent years forming their own position before reaching for a tool has a natural line to hold. One who has not is being asked to invent one under pressure.",
          "That is why every AkiliNest session runs the same way: think first, write the idea in their own words, use AI to challenge it, then present and defend the result.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is this a coding course?",
        a: "Builders make real digital products with design and AI-assisted building tools such as Figma and Lovable, and Innovators work on research, product strategy and real-world problems. The emphasis is on a clear brief, user feedback and judgement. If your teenager wants to go deep on a particular tool, ask us which stage suits them.",
      },
      {
        q: "Will this encourage my teenager to cheat with AI?",
        a: "It works the other way. Every project starts from the young person's own written intent, and ends with them presenting and defending it. A teenager who can explain their reasoning has no need to hide how a tool was used.",
      },
      {
        q: "What will my teenager have at the end?",
        a: "Work they made and can explain. Builders develop a portfolio of digital products; Innovators finish with solutions to real problems that they can defend and communicate.",
      },
      {
        q: "My child is 18 or older. Is there anything for them?",
        a: "Yes. AkiliNest builds practical AI capability for young people beyond school: AI for work, employability, learning, career exploration and entrepreneurship.",
      },
      { q: "Where and when are the classes?", a: WHERE_ANSWER },
      { q: "How much does it cost?", a: COST_ANSWER },
    ],
    primaryCta: { label: "Register your teenager", href: "/contact" },
    related: [
      { label: "All four stages", href: "/programme" },
      { label: "Is my kid cheating with AI?", href: "/blog/is-my-kid-cheating-with-ai" },
      { label: "AI for young people 18 and over", href: "/for-youth" },
      { label: "AI classes for kids, 8 to 12", href: "/ai-classes-for-kids-8-12-nairobi" },
    ],
    closing: "camp",
  },
  {
    path: "/ai-for-schools-kenya",
    eyebrow: "For schools",
    h1: "AI for schools in Kenya.",
    lead: [
      "Most schools are meeting AI from two directions at once: learners who are already using it, and teachers who are expected to respond without having been trained.",
      "AkiliNest works on both sides. We train teaching teams to use AI well and safely, and we design and deliver AI learning for learners, with your own teachers or alongside them.",
    ],
    facts: [
      { label: "For teachers", value: "The 6-Session Educator AI Program" },
      { label: "For learners", value: "Programmes designed with your school" },
      { label: "Where", value: "On site at your school, across Kenya" },
      { label: "Standard", value: "Mapped to the OECD–EC AI Literacy Framework" },
    ],
    sections: [
      {
        heading: "Start with the teachers",
        paragraphs: [
          "The AkiliNest 6-Session Educator AI Program runs as six live sessions for a whole teaching team, with support between sessions, and often fits across staff development days.",
          "Teachers work on their own material, not generic examples: lesson plans, worksheets, report comments. Session one sets out what learner information must never go into an AI tool under Kenya's Data Protection Act 2019. The programme closes with a rollout plan the school keeps.",
        ],
        bullets: [
          "Foundations, learner data and baseline",
          "Prompting on real teaching work",
          "Department use-case labs",
          "Tools, classroom practice and safe usage",
          "Reinforcement and problem-solving clinic",
          "Standards, governance and rollout",
        ],
      },
      {
        heading: "Then the learners",
        paragraphs: [
          "For learners, we develop age-appropriate content around AI and practical capability, and deliver it directly or through your own teachers once they have been prepared.",
          "The learner work draws on the same approach as our kids programme, which is mapped to the AI Literacy Framework published by the OECD and the European Commission: children think first, use AI to challenge their ideas rather than supply them, and explain what they made.",
        ],
      },
      {
        heading: "What schools usually ask first",
        paragraphs: [
          "Whether AI will replace teachers' judgement: it should not, and the sessions are built to protect it. Teachers decide what is accurate, appropriate and worth using; AI drafts and suggests.",
          "Whether they need to change tools: no. We work with whatever the school already runs, whether Google Workspace, Microsoft 365 or a mix, and we are honest about which tasks are worth using AI for at all.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you come to the school?",
        a: "Yes. We run sessions on site and shape them around the school calendar. Many schools use staff development days.",
      },
      {
        q: "Can you work with our learners as well as our teachers?",
        a: "Yes. We design learner programmes with the school and deliver them directly, or prepare your own teachers to deliver them.",
      },
      {
        q: "How do you handle learner privacy?",
        a: "It is part of the programme from the first session. Teams agree what learner information must never be entered into a public AI tool, in line with Kenya's Data Protection Act 2019, and set clear expectations for classroom AI use.",
      },
      {
        q: "What does it cost?",
        a: "Each engagement is scoped and priced with the school, based on the size of the team and what you want to achieve. There is no rate card.",
      },
    ],
    primaryCta: { label: "Talk to us about your school", href: "/teams/educators#enquire" },
    related: [
      { label: "The educator programme, session by session", href: "/teams/educators" },
      { label: "Programme design for organisations", href: "/teams/organisations" },
      { label: "AI for teachers in Kenya", href: "/insights/ai-for-teachers-kenya" },
      { label: "AI literacy for kids, explained", href: "/blog/ai-literacy-framework-explained-for-parents" },
    ],
    closing: "schools",
  },
];

export function findSearchPage(path: string): SearchPage | undefined {
  return searchPages.find((p) => p.path === path);
}

/**
 * Holiday camp questions for /events, which already owns that search. Kept
 * here with the other search copy rather than as a fourth competing page.
 */
export const campFaqs = [
  {
    q: "When is the next holiday AI camp in Nairobi?",
    a: "The next AkiliNest creative AI bootcamp runs November to December 2026. Session times are confirmed when you register.",
  },
  {
    q: "Where does the camp take place?",
    a: "At heARTspace, Kabarnet Road, off Ngong Road, Nairobi.",
  },
  {
    q: "What ages is the camp for?",
    a: "Children aged 8 to 17, across four stages: Sprouts (8 to 10), Explorers (11 to 12), Builders (13 to 14) and Innovators (15 to 17). Groups are small.",
  },
  {
    q: "What will my child do at the camp?",
    a: "Hands-on projects matched to their stage: stories and characters for the youngest, questioning how AI works for 11 and 12, real digital products for 13 and 14, and research and real-world problems for 15 to 17. Every child thinks first, uses AI to challenge their ideas, and presents what they made.",
  },
  {
    q: "How much does the holiday camp cost?",
    a: COST_ANSWER,
  },
  {
    q: "How do I register?",
    a: "Use the registration form on this page, or call 0742 238 684 or WhatsApp 0702 820 845 with your child's age.",
  },
] as const;
