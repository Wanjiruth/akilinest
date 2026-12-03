import { useEffect } from "react";
import { Link } from "wouter";
import PageMeta from "@/components/PageMeta";
import YouthSignupForm from "@/components/YouthSignupForm";
import { pageSeo } from "@/lib/pageSeo.mjs";
import { asset } from "@/lib/images";
import { kidsCoursesSchema } from "@/lib/schema.mjs";
import { AGES } from "@/content/site";
import { kidsStages } from "@/content/kids";
import { youthFocus, YOUTH_PRINCIPLE } from "@/content/positioning";

/**
 * AI classes: everything we teach and what it costs, on one page (Ruth,
 * 3 Dec 2026). It replaces AI for Kids, AI for Youth, Classes & prices, the
 * programme stages and the camps page; those URLs 301 here (root vercel.json).
 *
 * Ruth: it must not read like a catalogue. So one short list, one WhatsApp
 * button per class with the class named in the message, and how booking works.
 *
 * Prices are only the confirmed ones: KES 1,500 per hour per student online,
 * KES 20,000 for a three-week bootcamp. Anything else says "ask us".
 */

const WHATSAPP_NUMBER = "254702820845";

/** wa.me link with the class named, so the parent's first message says what they want. */
function askAbout(what: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello AkiliNest, I'd like to ask about the ${what}.`)}`;
}

type Option = {
  id: string;
  name: string;
  /** How the class is named in the WhatsApp message. */
  ask: string;
  who: string;
  how: string;
  price: string;
  note?: string;
};

const options: Option[] = [
  {
    id: "online",
    name: "Online classes",
    ask: "online AI classes",
    who: "Ages 10 to Form 4 leavers",
    how: "Live classes online, from home",
    price: "KES 1,500 per hour per student",
  },
  {
    id: "saturday",
    name: "Saturday AI classes",
    ask: "Saturday AI classes",
    who: "Ages 10 to Form 4 leavers",
    how: "AI classes on Saturdays",
    price: "Ask us",
    note: "Ask us for the start date.",
  },
  {
    id: "private",
    name: "Private tutor, online",
    ask: "private AI tutor classes online",
    who: "Learners who want a private tutor",
    how: "Private online classes. A class lasts two hours.",
    price: "KES 1,500 per hour per student",
  },
  {
    id: "home",
    name: "At-home classes",
    ask: "at-home AI classes",
    who: "Families in Nairobi",
    how: "A tutor comes to your home",
    price: "Ask us",
    note: "The price depends on where you live.",
  },
  {
    id: "bootcamps",
    name: "Holiday bootcamps",
    ask: "holiday AI bootcamps",
    who: "Ages 10 to Form 4 leavers",
    how: "Three weeks in the school holidays, in Nairobi",
    price: "KES 20,000",
    note: "Next intake: 2027. Dates are not set yet.",
  },
];

const steps = [
  { title: "Message us", line: "Tap the WhatsApp button next to the class you want." },
  { title: "We answer", line: "We reply with times, the next start date and any questions for you." },
  { title: "Book", line: "Pick a time that works, and your child's place is booked." },
];

const stages = [
  { name: "Explorers", age: "Ages 10 to 12", line: "Learn how AI works and question what it says.", href: "/ai-classes-for-kids-10-12-nairobi" },
  { name: "Builders", age: "Ages 13 to 14", line: "Make real digital things: stories, games, websites.", href: "/ai-for-teens-nairobi" },
  { name: "Innovators", age: "15 to Form 4 leavers", line: "Take on real problems with research and ethics.", href: "/ai-for-teens-nairobi" },
];

/** Learners' own work, as shown on the live site before December 2026. */
const work = [
  { img: "work-explorers.webp", alt: "An infographic a learner designed with AI: Is AI creative?" },
  { img: "work-builders.webp", alt: "A school marketplace app a learner designed with AI" },
];

const eyebrow = "text-[12px] font-bold tracking-[2px] uppercase text-[#0B4D5F] mb-3 block font-sans";
const h2 = "font-serif text-[clamp(1.8rem,3.4vw,2.5rem)] font-bold text-[#0D0C18] tracking-tight leading-tight";
const waButton =
  "inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white font-bold text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap font-sans";

function WhatsAppButton({ o }: { o: Option }) {
  return (
    <a
      href={askAbout(o.ask)}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={`button-ask-${o.id}`}
      aria-label={`Ask about ${o.name} on WhatsApp`}
      className={waButton}
    >
      Ask on WhatsApp
    </a>
  );
}

export default function AiClasses() {
  // Old pages redirect to #bootcamps, #youth and so on: jump after the router
  // has scrolled to the top.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 80);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <PageMeta {...pageSeo("/ai-classes")} jsonLd={kidsCoursesSchema(kidsStages)} />

      {/* INTRO */}
      <section className="bg-[#F9F5EE] px-6 md:px-14 pt-28 md:pt-36 pb-10 md:pb-12">
        <div className="max-w-4xl mx-auto">
          <span className={eyebrow}>{AGES} &middot; Nairobi, Kenya</span>
          <h1 className="font-serif text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.05] tracking-tight text-[#0D0C18] mb-4">
            AI classes for kids and young people in Nairobi.
          </h1>
          <p className="text-lg md:text-xl text-[#4A4860] leading-relaxed font-sans">
            Find the class that fits your child, then ask us anything on WhatsApp.
          </p>
        </div>
      </section>

      {/* WHICH CLASS FITS */}
      <section className="bg-white px-6 md:px-14 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className={`${h2} mb-6`}>Which class fits?</h2>
          <ul className="divide-y divide-black/10 border-y border-black/10">
            {options.map((o) => (
              <li
                key={o.id}
                id={o.id}
                className="scroll-mt-28 py-6 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 md:gap-8 md:items-center"
              >
                <div>
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-[#0D0C18] mb-1.5">{o.name}</h3>
                  <p className="text-base text-[#4A4860] font-sans">
                    {o.who} &middot; {o.how}
                  </p>
                  <p className="mt-1.5 text-base font-sans">
                    <span className="font-bold text-[#0B4D5F]">{o.price}</span>
                    {o.note && <span className="text-[#4A4860]"> &middot; {o.note}</span>}
                  </p>
                </div>
                <WhatsAppButton o={o} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW BOOKING WORKS */}
      <section className="bg-[#F9F5EE] px-6 md:px-14 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className={`${h2} mb-6`}>How booking works</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="font-sans">
                <span className="font-serif text-3xl font-bold text-[#E8693A] block mb-1">{i + 1}</span>
                <span className="block text-lg font-bold text-[#0D0C18] mb-1">{s.title}</span>
                <span className="block text-base text-[#4A4860]">{s.line}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-base text-[#4A4860] font-sans">
            Questions first?{" "}
            <Link href="/faq" className="font-bold text-[#0B4D5F] underline">
              Read the FAQ
            </Link>{" "}
            or{" "}
            <a href={askAbout("AI classes")} target="_blank" rel="noopener noreferrer" className="font-bold text-[#0B4D5F] underline">
              WhatsApp 0702 820 845
            </a>
            .
          </p>
        </div>
      </section>

      {/* BY AGE */}
      <section id="stages" className="bg-white px-6 md:px-14 py-12 md:py-16 scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <span className={eyebrow}>AI for kids</span>
          <h2 className={`${h2} mb-6`}>What your child does, by age</h2>
          <ul className="flex flex-col gap-4 mb-10">
            {stages.map((s) => (
              <li key={s.name} className="font-sans">
                <Link href={s.href} className="group">
                  <span className="font-serif text-xl font-bold text-[#0D0C18] group-hover:text-[#E8693A] transition-colors">
                    {s.name}
                  </span>
                  <span className="text-sm font-semibold text-[#0B4D5F]"> &middot; {s.age}</span>
                </Link>
                <span className="block text-base text-[#4A4860]">{s.line}</span>
              </li>
            ))}
          </ul>
          <p className="text-base text-[#4A4860] font-sans mb-5">
            Some of what learners have made. Our classes are mapped to the OECD and European Commission AI Literacy Framework.
          </p>
          <div className="grid grid-cols-2 gap-4 max-w-xl">
            {work.map((w) => (
              <img
                key={w.img}
                src={asset(w.img)}
                alt={w.alt}
                width="600"
                height="800"
                loading="lazy"
                className="w-full aspect-[3/4] object-cover rounded-2xl border border-black/8"
              />
            ))}
          </div>
        </div>
      </section>

      {/* YOUTH */}
      <section id="youth" className="bg-[#F9F5EE] px-6 md:px-14 py-12 md:py-16 scroll-mt-24">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <span className={eyebrow}>AI for youth</span>
            <h2 className={`${h2} mb-3`}>AI for work, opportunity and everyday life.</h2>
            <p className="text-base text-[#4A4860] font-sans mb-5">{YOUTH_PRINCIPLE}</p>
            <p className="text-base text-[#24222F] font-sans">
              {youthFocus.map((f) => f.name).join(" · ")}
            </p>
            <p className="mt-5 text-base text-[#4A4860] font-sans">
              Running a youth programme? See{" "}
              <Link href="/teams" className="font-bold text-[#0B4D5F] underline">
                Organisations
              </Link>
              .
            </p>
          </div>
          <div className="bg-white border border-black/8 rounded-3xl p-6">
            <h3 className="font-serif text-xl font-bold text-[#0D0C18] mb-4">Sign up</h3>
            <YouthSignupForm />
          </div>
        </div>
      </section>
    </>
  );
}
