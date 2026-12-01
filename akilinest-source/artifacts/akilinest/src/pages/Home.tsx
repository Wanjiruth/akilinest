import { Link } from "wouter";
import { Reveal } from "@/components/Reveal";
import PageMeta from "@/components/PageMeta";
import { pageSeo } from "@/lib/pageSeo.mjs";
import { organizationSchema, websiteSchema } from "@/lib/schema.mjs";
import CredibilityStrip from "@/components/CredibilityStrip";
import RichText from "@/components/RichText";
import homeFaqs from "@/content/homeFaqs.json";
import TeamCTA from "@/components/TeamCTA";
import { asset, IMAGES } from "@/lib/images";
import {
  ANCHOR,
  BEST_HEADING,
  LEARNERS_PROOF,
  whyAkiliNest,
  MISSION,
  OUR_RESPONSE,
  PROBLEM_HEADING,
  audiences,
  problemLead,
  youngPeopleNeed,
} from "@/content/positioning";

/**
 * The homepage used to open on "Practical AI training in Kenya, for teams and
 * for kids", which described a company selling two courses. AkiliNest is an
 * education and youth-development organisation, and the page now says so
 * before it says anything about what can be bought.
 *
 * The image for each audience card lives here rather than in positioning.ts:
 * the copy is shared across pages, the art direction is this page's own.
 */
const audienceArt = {
  kids: {
    img: IMAGES.sessionLaptop,
    alt: "Children working together around a laptop with a facilitator during an AkiliNest session",
  },
  youth: {
    img: IMAGES.sessionScreen,
    alt: "A young person working through a task on screen during an AkiliNest session in Nairobi",
  },
  organisations: {
    img: IMAGES.pitchStage,
    alt: "AkiliNest founders presenting at the H.E.R.O. Kenya programme in Nairobi",
  },
} as const;

export default function Home() {
  return (
    <>
      <PageMeta {...pageSeo("/")} jsonLd={[organizationSchema(), websiteSchema()]} />

      {/* HERO */}
      <section className="relative bg-[#F9F5EE] overflow-hidden">
        <div
          aria-hidden
          className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-[#0B4D5F]/5"
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-14 pt-32 md:pt-40 pb-16 md:pb-24">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#0B4D5F] mb-6 block font-sans">
              AkiliNest &middot; The best AI training for kids &amp; youth in Kenya
            </span>
            <h1 className="font-serif text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[1.05] tracking-tight text-[#0D0C18] mb-6 max-w-3xl">
              Preparing young people for an AI-shaped world.
            </h1>

            <p className="text-base md:text-lg text-[#4A4860] max-w-2xl leading-relaxed mb-9 font-sans">
              {MISSION}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <Link
                href="/kids-ai-bootcamps"
                data-testid="button-hero-kids"
                className="inline-flex items-center justify-center w-full sm:w-auto bg-[#E8693A] text-white font-bold text-base px-9 py-4 rounded-full hover:bg-[#C4561A] hover:-translate-y-0.5 hover:shadow-xl transition-all font-sans"
              >
                AI for Kids
              </Link>
              <Link
                href="/for-youth"
                data-testid="button-hero-youth"
                className="inline-flex items-center justify-center w-full sm:w-auto text-sm font-bold text-[#0D0C18] px-8 py-4 rounded-full border-2 border-[#0D0C18]/12 hover:border-[#0B4D5F]/50 hover:text-[#0B4D5F] transition-all font-sans"
              >
                For Youth
              </Link>
              <Link
                href="/teams/organisations"
                data-testid="button-hero-partner"
                className="inline-flex items-center justify-center w-full sm:w-auto text-sm font-bold text-[#0D0C18] px-8 py-4 rounded-full border-2 border-[#0D0C18]/12 hover:border-[#0B4D5F]/50 hover:text-[#0B4D5F] transition-all font-sans"
              >
                Partner With Us
              </Link>
            </div>
            <p className="mt-6 text-sm font-semibold text-[#0B4D5F] font-sans">{LEARNERS_PROOF}</p>
          </Reveal>
        </div>
      </section>

      <CredibilityStrip />

      {/* THREE AUDIENCES */}
      <section className="bg-white px-6 md:px-14 py-20 md:py-24">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#0B4D5F] mb-4 block font-sans">
              Who we work with
            </span>
            <h2 className="font-serif text-[clamp(1.9rem,3.8vw,3.2rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-4 max-w-2xl">
              Different ages. Different needs. One changing world.
            </h2>
            <p className="text-base text-[#4A4860] max-w-xl mb-12 font-sans leading-relaxed">
              What a nine-year-old needs from AI and what a twenty-two-year-old needs from it are
              not the same thing, and neither is served well by a single programme.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audiences.map((audience, i) => {
              const art = audienceArt[audience.key];
              return (
                <Reveal key={audience.key} delay={i * 80}>
                  <Link href={audience.href} data-testid={`card-audience-${audience.key}`}>
                    <div className="group bg-[#F9F5EE] border border-black/8 rounded-3xl overflow-hidden h-full flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer">
                      <img
                        src={asset(art.img)}
                        alt={art.alt}
                        width="1400"
                        height="933"
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[16/10] object-cover"
                      />
                      <div className="p-7 md:p-8 flex flex-col flex-1">
                        <h3 className="font-serif text-2xl font-bold text-[#0D0C18] mb-2">
                          {audience.name}
                        </h3>
                        <p className="text-sm font-semibold text-[#0B4D5F] leading-relaxed mb-3 font-sans">
                          {audience.lead}
                        </p>
                        <p className="text-sm text-[#4A4860] leading-relaxed mb-8 flex-1 font-sans">
                          {audience.desc}
                        </p>
                        <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0D0C18] group-hover:text-[#E8693A] transition-colors font-sans">
                          {audience.cta}
                          <span
                            aria-hidden
                            className="transition-transform group-hover:translate-x-1"
                          >
                            &rarr;
                          </span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY AKILINEST */}
      <section className="bg-[#0B4D5F] px-6 md:px-14 py-20 md:py-24">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-white/60 mb-4 block font-sans">
              Why AkiliNest
            </span>
            <h2 className="font-serif text-[clamp(1.9rem,3.8vw,3.2rem)] font-bold text-white tracking-tight leading-tight mb-12 max-w-3xl">
              {BEST_HEADING}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyAkiliNest.map((reason, i) => (
              <Reveal key={reason.title} delay={i * 70}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-7 h-full">
                  <h3 className="font-serif text-xl font-bold text-white mb-2">{reason.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed font-sans">{reason.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="bg-[#F9F5EE] px-6 md:px-14 py-20 md:py-24 border-t border-black/5">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#0B4D5F] mb-4 block font-sans">
              The problem
            </span>
            <h2 className="font-serif text-[clamp(1.9rem,3.8vw,3.2rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-6 max-w-3xl">
              {PROBLEM_HEADING}
            </h2>
            {problemLead.map((para) => (
              <p
                key={para}
                className="text-base md:text-lg text-[#4A4860] max-w-2xl leading-relaxed mb-5 font-sans"
              >
                {para}
              </p>
            ))}
            <p className="text-base font-semibold text-[#0D0C18] max-w-2xl leading-relaxed mb-12 font-sans">
              Young people also need to know:
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-16">
            {youngPeopleNeed.map((need, i) => (
              <Reveal key={need.title} delay={i * 70}>
                <div className="bg-white border border-black/8 rounded-2xl p-7 h-full">
                  <span className="font-serif text-sm font-bold text-[#0B4D5F]/50 tabular-nums block mb-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-lg md:text-xl font-bold text-[#0D0C18] mb-2">
                    {need.title}
                  </h3>
                  <p className="text-sm text-[#4A4860] leading-relaxed font-sans">{need.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="bg-[#0B4D5F] rounded-3xl px-8 py-12 md:px-14 md:py-16">
              <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-white/50 mb-5 block font-sans">
                Our response
              </span>
              <p className="font-serif text-[clamp(1.5rem,3vw,2.4rem)] font-bold text-white tracking-tight leading-snug max-w-3xl">
                {OUR_RESPONSE}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WORKING THROUGH ORGANISATIONS */}
      <section className="bg-white px-6 md:px-14 py-20 md:py-24 border-t border-black/5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <img
              src={asset(IMAGES.pitchStage2)}
              alt="An AkiliNest founder speaking to an audience of institutions and partners in Nairobi"
              width="1319"
              height="880"
              loading="lazy"
              decoding="async"
              className="rounded-3xl object-cover w-full aspect-[4/3] shadow-lg"
            />
          </Reveal>
          <Reveal delay={100}>
            <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#0B4D5F] mb-4 block font-sans">
              Working with organisations
            </span>
            <h2 className="font-serif text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-5">
              Most young people are reached through someone else.
            </h2>
            <p className="text-base text-[#4A4860] leading-relaxed mb-5 font-sans">
              Schools, youth programmes, employers and community organisations are already in front
              of the young people we exist to serve. We work through them: designing and
              implementing programmes, and building the capability of the teachers, facilitators and
              staff who deliver them.
            </p>
            <p className="text-base text-[#4A4860] leading-relaxed mb-8 font-sans">
              That work also stands on its own. Workplace and educator teams come to us for
              practical AI training whether or not a youth programme is attached.
            </p>
            <Link
              href="/teams"
              data-testid="link-home-teams"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0D0C18] hover:text-[#E8693A] transition-colors font-sans group py-1.5"
            >
              Explore the four pathways
              <span className="w-6 h-px bg-current transition-all group-hover:w-10" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ANCHOR */}
      <section className="bg-[#F9F5EE] px-6 md:px-14 py-20 md:py-24 border-t border-black/5">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <blockquote className="font-serif text-[clamp(1.5rem,3.4vw,2.6rem)] font-bold text-[#0D0C18] tracking-tight leading-snug">
              {ANCHOR}
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* WHAT PARENTS ASK */}
      <section className="bg-white px-6 md:px-14 py-20 md:py-24 border-t border-black/5">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-10">
            {homeFaqs.heading}
          </h2>
          {homeFaqs.items.map((item) => (
            <div key={item.q} className="mb-9">
              <h3 className="font-serif text-xl font-bold text-[#0D0C18] mb-2">{item.q}</h3>
              <RichText text={item.a} className="text-lg text-[#24222F] leading-[1.7] font-sans" />
            </div>
          ))}
        </div>
      </section>

      <TeamCTA
        eyebrow="Start a conversation"
        heading="Tell us who you are trying to reach."
        body="Whether that is your own child, a cohort of young people, or a team that needs to work well with AI, a short call is the fastest way to find the right starting point."
      />
    </>
  );
}
