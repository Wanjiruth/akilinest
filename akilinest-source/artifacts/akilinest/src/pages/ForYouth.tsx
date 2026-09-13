import { useState } from "react";
import { Link } from "wouter";
import { Reveal } from "@/components/Reveal";
import PageMeta from "@/components/PageMeta";
import { pageSeo } from "@/lib/pageSeo.mjs";
import CredibilityStrip from "@/components/CredibilityStrip";
import TeamEnquiryForm from "@/components/TeamEnquiryForm";
import YouthSignupForm from "@/components/YouthSignupForm";
import { asset, IMAGES } from "@/lib/images";
import { youthFocus, YOUTH_PRINCIPLE } from "@/content/positioning";

/**
 * The youth audience: practical AI capability for work, opportunity and
 * everyday life. Deliberately more serious in tone than the kids pages.
 * Young people here are entering a labour market, not a holiday camp.
 */
type Signup = "person" | "organisation";

export default function ForYouth() {
  // Young people signing up for themselves come first. The page used to offer
  // only the organisation form, which left an individual with no way in.
  const [signup, setSignup] = useState<Signup>("person");

  function openSignup(who: Signup) {
    setSignup(who);
    document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <PageMeta {...pageSeo("/for-youth")} />

      {/* HERO */}
      <section className="relative bg-[#F9F5EE] overflow-hidden border-b border-black/5">
        <div
          aria-hidden
          className="absolute -top-40 -right-24 w-[500px] h-[500px] rounded-full bg-[#0B4D5F]/5"
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-14 pt-32 md:pt-40 pb-16 md:pb-20">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#0B4D5F] mb-5 block font-sans">
              For Youth
            </span>
            <h1 className="font-serif text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight text-[#0D0C18] mb-6 max-w-3xl">
              AI capabilities for work, opportunity and everyday life.
            </h1>

            <p className="text-base md:text-lg text-[#4A4860] max-w-2xl leading-relaxed mb-6 font-sans">
              Young people are moving into a labour market where AI is becoming part of how
              organisations research, communicate, create and get work done.
            </p>

            <div className="max-w-2xl mb-8">
              <p className="text-base text-[#4A4860] leading-relaxed mb-3 font-sans">
                The question is no longer simply:
              </p>
              <p className="font-serif text-[clamp(1.2rem,2.2vw,1.7rem)] font-bold text-[#4A4860]/70 leading-snug mb-4">
                &ldquo;Do you know about AI?&rdquo;
              </p>
              <p className="text-base text-[#4A4860] leading-relaxed mb-3 font-sans">It is:</p>
              <p className="font-serif text-[clamp(1.3rem,2.4vw,1.9rem)] font-bold text-[#0B4D5F] leading-snug">
                &ldquo;Can you use it to become more capable?&rdquo;
              </p>
            </div>

            <p className="text-base md:text-lg text-[#4A4860] max-w-2xl leading-relaxed mb-9 font-sans">
              AkiliNest upskills young people with practical AI, so they stay relevant in the job
              market and grow the skills to build better enterprises: at work, in a job search, in
              their studies and in their own businesses.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openSignup("person")}
                data-testid="button-youth-hero-cta"
                className="inline-flex items-center justify-center w-full sm:w-auto bg-[#E8693A] text-white font-bold text-base px-9 py-4 rounded-full hover:bg-[#C4561A] hover:-translate-y-0.5 hover:shadow-xl transition-all font-sans"
              >
                Sign up for AI training
              </button>
              <button
                type="button"
                onClick={() => openSignup("organisation")}
                data-testid="button-youth-hero-organisation"
                className="inline-flex items-center justify-center w-full sm:w-auto text-sm font-bold text-[#0D0C18] px-8 py-4 rounded-full border-2 border-[#0D0C18]/12 hover:border-[#0B4D5F]/50 hover:text-[#0B4D5F] transition-all font-sans"
              >
                Bring a group of young people
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <CredibilityStrip />

      {/* WHAT WE FOCUS ON */}
      <section className="bg-white px-6 md:px-14 py-20 md:py-24">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#0B4D5F] mb-4 block font-sans">
              What we focus on
            </span>
            <h2 className="font-serif text-[clamp(1.9rem,3.6vw,3rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-4 max-w-2xl">
              Five places AI changes what a young person can do.
            </h2>
            <p className="text-base text-[#4A4860] max-w-xl mb-12 font-sans leading-relaxed">
              Each one is a capability applied to real situations, not a tour of the tools.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {youthFocus.map((focus, i) => (
              <Reveal key={focus.key} delay={i * 70}>
                <div
                  className="bg-[#F9F5EE] border border-black/8 rounded-3xl p-8 h-full flex flex-col"
                  data-testid={`card-youth-${focus.key}`}
                >
                  <span className="font-serif text-sm font-bold text-[#0B4D5F]/50 tabular-nums mb-3 block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-[#0D0C18] mb-3">
                    {focus.name}
                  </h3>
                  <p className="text-sm text-[#4A4860] leading-relaxed font-sans">{focus.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* THE PRINCIPLE */}
      <section className="bg-[#0B4D5F] px-6 md:px-14 py-20 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-white/60 mb-6 block font-sans">
              The principle
            </span>
            <blockquote className="font-serif text-[clamp(1.7rem,4vw,3rem)] font-bold text-white tracking-tight leading-tight">
              {YOUTH_PRINCIPLE}
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* WHERE IT RUNS */}
      <section className="bg-white px-6 md:px-14 py-20 md:py-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <img
              src={asset(IMAGES.sessionScreen)}
              alt="A young person working through a task on screen during an AkiliNest session in Nairobi"
              width="1400"
              height="933"
              loading="lazy"
              decoding="async"
              className="rounded-3xl object-cover w-full aspect-[4/3] shadow-lg"
            />
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-serif text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-5">
              How youth programmes run.
            </h2>
            <p className="text-base text-[#4A4860] leading-relaxed mb-6 font-sans">
              Youth cohorts run with partner organisations: universities and colleges, youth
              programmes, employability and enterprise initiatives, and community organisations
              already working with young people. We design the cohort around the group in front of
              us, and around what those young people are actually trying to reach.
            </p>
            <p className="text-base text-[#4A4860] leading-relaxed mb-6 font-sans">
              Signing up on your own? Tell us about yourself below, and we will contact you about
              training you can join.
            </p>
            <Link
              href="/teams/organisations"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0D0C18] hover:text-[#E8693A] transition-colors font-sans group"
            >
              Reaching young people through your organisation?
              <span className="w-6 h-px bg-current transition-all group-hover:w-10" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ENQUIRY */}
      <section
        id="enquire"
        className="bg-[#F9F5EE] px-6 md:px-14 py-20 md:py-24 scroll-mt-20 border-t border-black/5"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#0B4D5F] mb-4 block font-sans">
              {signup === "person" ? "Sign up" : "Start a conversation"}
            </span>
            <h2 className="font-serif text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-5">
              {signup === "person"
                ? "Get practical AI skills for what you are working towards."
                : "Tell us about the young people you work with."}
            </h2>
            <p className="text-base text-[#4A4860] leading-relaxed font-sans">
              {signup === "person"
                ? "Tell us where you are now and what you want AI to help with: work, a job search, your studies or a business. We will contact you about training you can join."
                : "Who they are, what they are working towards, and where AI capability would make the most difference to them. We will come back with what a cohort could look like."}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="bg-white border border-black/8 rounded-3xl p-7 md:p-9">
              <div role="tablist" aria-label="Who is signing up" className="grid grid-cols-2 gap-2 bg-[#F9F5EE] rounded-full p-1.5 mb-7">
                {([
                  { key: "person", label: "I'm a young person" },
                  { key: "organisation", label: "I'm an organisation" },
                ] as const).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={signup === tab.key}
                    onClick={() => setSignup(tab.key)}
                    className={`text-sm font-bold py-2.5 rounded-full transition-colors font-sans ${
                      signup === tab.key ? "bg-[#0B4D5F] text-white" : "text-[#4A4860] hover:text-[#0D0C18]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              {signup === "person" ? <YouthSignupForm /> : <TeamEnquiryForm variant="youth" />}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
