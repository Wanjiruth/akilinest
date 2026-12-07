import { Link } from "wouter";
import PageMeta from "@/components/PageMeta";
import RichText from "@/components/RichText";
import ContactStrip from "@/components/ContactStrip";
import { pageSeo } from "@/lib/pageSeo.mjs";
import { organizationSchema, websiteSchema } from "@/lib/schema.mjs";
import homeFaqs from "@/content/homeFaqs.json";
import { AGES, PROOF } from "@/content/site";
import { asset } from "@/lib/images";
import { BEST_HEADING, OUR_RESPONSE, PROBLEM_HEADING } from "@/content/positioning";

/**
 * Homepage, 3 Dec 2026 (second pass: Ruth cut the offers, audiences and
 * organisations sections, and asked for a formal hero without buttons).
 * Homepage, 3 Dec 2026. Ruth: keep the information the old homepage carried,
 * but make it easy to look at and easy to get around. So every section is a
 * heading, a line or two, and cards or buttons that lead to the page with the
 * detail. No long paragraphs here: the detail lives on its own page.
 *
 * No scroll-triggered reveals: content that waits for an observer stays blank
 * when a phone flings past it.
 */

/** "Where do you want to go?": every main page, one tap away. */
const quickLinks = [
  { title: "AI classes", line: "Every class, side by side, with prices.", href: "/ai-classes" },
  { title: "Schools & organisations", line: "Programmes and teacher training.", href: "/teams" },
  { title: "Parent guides", line: "Short reads on kids and AI.", href: "/blog" },
];


/** The four reasons, cut to one line each. Same facts as positioning.ts. */
const reasons = [
  { title: "Kids and youth, under one roof", line: "Bootcamps for ages 10 to Form 4 leavers, and AI skills for youth." },
  { title: "1,000+ children taught", line: "Our team has taught more than 1,000 children technology skills." },
  { title: "An international standard", line: "Mapped to the OECD and European Commission AI Literacy Framework." },
  { title: "Selected for H.E.R.O. 2026", line: "One of 20 startups chosen from 324 applications in 23 countries." },
];

/** What young people need beyond the tools: four short points. */
const needs = [
  { title: "Use AI well", line: "To learn, create and solve problems." },
  { title: "Think alongside AI", line: "Question the answers they get." },
  { title: "Get ready for new jobs", line: "Know the fields that are growing." },
  { title: "Turn knowing into doing", line: "Use AI in real situations." },
];


/**
 * "Our AI classes, explained": added 7 Dec 2026 at Ruth's request after an SEO
 * check (274 words, two paragraphs, H1 words not in the text). Short blocks of
 * two paragraphs each, so it stays easy to read. Only confirmed facts and prices.
 */
const explained: { title: string; paras: string[]; link?: { label: string; href: string } }[] = [
  {
    title: "What is an AkiliNest AI class?",
    paras: [
      "An AkiliNest AI class is a live, hands-on class where young people in Kenya learn to use artificial intelligence (AI) tools to make real things. Every class ends with something the learner has made: a website, an app, a game or an illustrated storybook.",
      "We also teach the thinking behind the tools. Learners check what AI tells them, spot its mistakes and make their own decisions, so they use AI well instead of copying from it.",
    ],
  },
  {
    title: "Who the AI classes are for",
    paras: [
      "Our AI classes are for young people from age 10 to those who have just finished Form 4. Learners are grouped by age, so a 10-year-old and a Form 4 leaver each learn at the right pace.",
      "Learners build by describing what they want to AI tools, so they do not need to know how to code before they start. Curiosity is enough.",
    ],
  },
  {
    title: "Why AI skills matter now",
    paras: [
      "AI is already part of how people in Kenya study, work and run businesses. The World Economic Forum expects 39% of workers’ skills to change by 2030. Young people who understand AI early can learn faster, create their own work and prepare for jobs that are still growing.",
      "Without guidance, many children meet AI only as a homework shortcut. Our classes prepare them to use it with judgement, to stay safe online and to keep thinking for themselves in an AI-shaped world.",
    ],
  },
  {
    title: "Ways to learn with us",
    paras: [
      "Online classes are live classes from home, at KES 1,500 per hour per student. Saturday AI classes and at-home classes in Nairobi are also available: ask us for dates and prices. Holiday bootcamps run for three weeks in the school holidays at KES 20,000, and the next intake is in 2027.",
      "Schools and organisations can book AI programmes and teacher training for their learners and staff.",
    ],
    link: { label: "See every class and price", href: "/ai-classes" },
  },
  {
    title: "How to book a class",
    paras: [
      "Send us a WhatsApp message on 0702 820 845 or call 0742 238 684. Tell us your child’s age and the class you want, and we will reply with times and the next start date. We are open Monday to Saturday, 8 am to 5 pm.",
      "Before the first class, a parent or guardian of every learner under 18 signs a consent form.",
    ],
    link: { label: "Contact us", href: "/contact" },
  },
];

const eyebrow = "text-[12px] font-bold tracking-[2px] uppercase text-[#0B4D5F] mb-3 block font-sans";
const h2 = "font-serif text-[clamp(1.9rem,3.8vw,2.8rem)] font-bold text-[#0D0C18] tracking-tight leading-tight";
const arrow = (
  <span aria-hidden className="transition-transform group-hover:translate-x-1">
    &rarr;
  </span>
);

export default function Home() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
    })),
  };

  return (
    <>
      <PageMeta {...pageSeo("/")} jsonLd={[organizationSchema(), websiteSchema(), faqLd]} />

      {/* HERO: the live site's text-only hero, formal; WhatsApp sits in the menu. */}
      <section className="relative bg-[#F9F5EE] overflow-hidden">
        <div aria-hidden className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-[#0B4D5F]/5" />
        <div className="relative max-w-6xl mx-auto px-6 md:px-14 pt-32 md:pt-40 pb-16 md:pb-24">
          <div className="max-w-3xl">
            <span className={eyebrow}>AkiliNest &middot; {AGES} &middot; Nairobi, Kenya</span>
            <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight text-[#0D0C18] mb-6">
              AI classes that prepare young people in Kenya for an AI-shaped world.
            </h1>
            <p className="text-lg md:text-xl text-[#4A4860] leading-relaxed font-sans max-w-xl">
              AI classes where young people learn to use AI well, and to think for themselves first.
            </p>
            <p className="mt-8 pt-6 border-t border-black/10 max-w-xl text-sm font-semibold text-[#0B4D5F] font-sans">{PROOF}</p>
          </div>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="bg-white px-6 md:px-14 py-14 md:py-16 border-t border-black/5">
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2} mb-7`}>Where would you like to go?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickLinks.map((q) => (
              <Link
                key={q.href}
                href={q.href}
                data-testid={`link-quick-${q.href.replace(/\W+/g, "-")}`}
                className="group flex items-center justify-between gap-4 bg-[#F9F5EE] border border-black/8 rounded-2xl px-6 py-5 hover:border-[#0B4D5F] hover:shadow-md transition-all"
              >
                <span>
                  <span className="block font-serif text-xl font-bold text-[#0D0C18]">{q.title}</span>
                  <span className="block text-sm text-[#4A4860] font-sans mt-0.5">{q.line}</span>
                </span>
                <span className="text-2xl text-[#E8693A]">{arrow}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OUR AI CLASSES, EXPLAINED */}
      <section className="bg-[#F9F5EE] px-6 md:px-14 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <span className={eyebrow}>About our AI classes</span>
          <h2 className={`${h2} mb-10 max-w-3xl`}>AI classes for young people in Kenya, explained</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {explained.map((b) => (
              <div key={b.title} className="bg-white border border-black/8 rounded-2xl p-6 md:p-7">
                <h3 className="font-serif text-xl md:text-2xl font-bold text-[#0D0C18] mb-3">{b.title}</h3>
                {b.paras.map((t) => (
                  <p key={t.slice(0, 24)} className="text-base text-[#4A4860] leading-relaxed font-sans mb-3 last:mb-0">
                    {t}
                  </p>
                ))}
                {b.link && (
                  <Link
                    href={b.link.href}
                    className="group inline-flex items-center gap-2 mt-3 text-base font-bold text-[#0B4D5F] hover:text-[#E8693A] transition-colors font-sans"
                  >
                    {b.link.label} {arrow}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY AKILINEST */}
      <section className="bg-[#0B4D5F] px-6 md:px-14 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-14 items-center mb-10">
            <div>
              <span className="text-[12px] font-bold tracking-[2px] uppercase text-white/60 mb-3 block font-sans">
                Why AkiliNest
              </span>
              <h2 className="font-serif text-[clamp(1.9rem,3.8vw,2.8rem)] font-bold text-white tracking-tight leading-tight">
                {BEST_HEADING}
              </h2>
            </div>
            {/* A class photo cropped to hands, laptop and kit: no child's face. */}
            <img
              src={asset("images/session-hands.jpg")}
              alt="Hands on a laptop and a robotics kit during an AkiliNest class"
              width="620"
              height="640"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover rounded-3xl"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {reasons.map((r) => (
              <div key={r.title} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="font-serif text-xl font-bold text-white mb-1">{r.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed font-sans">{r.line}</p>
              </div>
            ))}
          </div>
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 mt-8 text-base font-bold text-white hover:text-[#F7B48F] transition-colors font-sans"
          >
            About AkiliNest {arrow}
          </Link>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section className="bg-[#F9F5EE] px-6 md:px-14 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <span className={eyebrow}>Why it matters</span>
          <h2 className={`${h2} mb-3 max-w-3xl`}>{PROBLEM_HEADING}</h2>
          <p className="text-base md:text-lg text-[#4A4860] max-w-2xl mb-8 font-sans">
            39% of workers&rsquo; skills may change by 2030 (World Economic Forum, Future of Jobs Report 2025). Young people need more than the tools:
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {needs.map((n, i) => (
              <div key={n.title} className="bg-white border border-black/8 rounded-2xl p-5">
                <span className="font-serif text-sm font-bold text-[#E8693A] block mb-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#0D0C18] mb-1">{n.title}</h3>
                <p className="text-sm text-[#4A4860] font-sans">{n.line}</p>
              </div>
            ))}
          </div>
          <div className="bg-[#0B4D5F] rounded-3xl px-7 py-9 md:px-12 md:py-12">
            <span className="text-[12px] font-bold tracking-[2px] uppercase text-white/55 mb-3 block font-sans">
              Our response
            </span>
            <p className="font-serif text-[clamp(1.4rem,2.8vw,2.1rem)] font-bold text-white leading-snug max-w-3xl">
              {OUR_RESPONSE}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#F9F5EE] px-6 md:px-14 py-16 md:py-20 border-t border-black/5">
        <div className="max-w-3xl mx-auto">
          <h2 className={`${h2} mb-8`}>{homeFaqs.heading}</h2>
          <div className="flex flex-col gap-3">
            {homeFaqs.items.map((item) => (
              <details key={item.q} className="group bg-white border border-black/8 rounded-2xl">
                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none px-6 py-5 font-sans text-base md:text-lg font-semibold text-[#0D0C18]">
                  {item.q}
                  <span
                    aria-hidden
                    className="mt-0.5 shrink-0 text-[#0B4D5F] transition-transform duration-200 group-open:rotate-45 text-2xl leading-none"
                  >
                    +
                  </span>
                </summary>
                <RichText
                  text={item.a}
                  className="px-6 pb-6 -mt-1 text-base text-[#4A4860] leading-relaxed font-sans"
                />
              </details>
            ))}
          </div>
          <Link
            href="/faq"
            className="group inline-flex items-center gap-2 mt-7 text-base font-bold text-[#0D0C18] hover:text-[#E8693A] transition-colors font-sans"
          >
            More questions {arrow}
          </Link>
        </div>
      </section>

      <ContactStrip />
    </>
  );
}
