import { Link } from "wouter";
import { Reveal } from "@/components/Reveal";
import PageMeta from "@/components/PageMeta";
import { pageSeo } from "@/lib/pageSeo.mjs";
import CredibilityStrip from "@/components/CredibilityStrip";
import TeamEnquiryForm from "@/components/TeamEnquiryForm";
import Faq from "@/components/Faq";
import { asset, IMAGES } from "@/lib/images";
import {
  partnerFaqs,
  partnerProcess,
  partnerSectors,
  partnerServices,
  PARTNER_CTA_HEADING,
  PARTNER_CTA_SUB,
} from "@/content/positioning";

/**
 * The partner pathway. Not a services menu: organisations working on youth
 * outcomes usually already know what they want to achieve, and are looking
 * for someone who can turn that into a programme that runs. So the page leads
 * with the translation work, and the six capabilities sit underneath it.
 */
export default function TeamsOrganisations() {
  return (
    <>
      <PageMeta {...pageSeo("/teams/organisations")} />

      {/* HERO */}
      <section className="relative bg-[#F9F5EE] overflow-hidden border-b border-black/5">
        <div
          aria-hidden
          className="absolute -bottom-48 -left-32 w-[540px] h-[540px] rounded-full bg-[#0B4D5F]/5"
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-14 pt-32 md:pt-40 pb-16 md:pb-20">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-6">
              <Link
                href="/teams"
                className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#0B4D5F]/70 hover:text-[#0B4D5F] transition-colors font-sans"
              >
                &larr; AkiliNest Teams
              </Link>
            </nav>
            <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#0B4D5F] mb-5 block font-sans">
              For Organisations
            </span>
            <h1 className="font-serif text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight text-[#0D0C18] mb-6 max-w-3xl">
              Helping organisations prepare young people for what comes next.
            </h1>

            <p className="text-base md:text-lg text-[#4A4860] max-w-2xl leading-relaxed mb-9 font-sans">
              Many organisations are already working to improve education, employability,
              entrepreneurship and youth opportunity. AkiliNest helps translate those goals into
              practical programmes.
            </p>
            <a
              href="#enquire"
              data-testid="button-organisations-hero-cta"
              className="inline-flex items-center justify-center bg-[#E8693A] text-white font-bold text-base px-9 py-4 rounded-full hover:bg-[#C4561A] hover:-translate-y-0.5 hover:shadow-xl transition-all font-sans"
            >
              Partner with us
            </a>
          </Reveal>
        </div>
      </section>

      <CredibilityStrip />

      {/* WHO WE WORK WITH */}
      <section className="bg-white px-6 md:px-14 py-20 md:py-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#0B4D5F] mb-4 block font-sans">
              Who we work with
            </span>
            <h2 className="font-serif text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-6">
              Organisations supporting young people.
            </h2>
            <ul className="flex flex-wrap gap-2.5">
              {partnerSectors.map((sector) => (
                <li
                  key={sector}
                  className="inline-flex items-center gap-2 bg-[#F9F5EE] border border-black/8 rounded-full px-4 py-2"
                >
                  <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-[#E8693A]" />
                  <span className="text-sm font-semibold text-[#0D0C18] font-sans">{sector}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <img
              src={asset(IMAGES.pitchGroup)}
              alt="AkiliNest facilitators with partner organisations at an event in Nairobi"
              width="1400"
              height="933"
              loading="lazy"
              decoding="async"
              className="rounded-3xl object-cover w-full aspect-[4/3] shadow-lg"
            />
          </Reveal>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="bg-[#F9F5EE] px-6 md:px-14 py-20 md:py-24 border-y border-black/5">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#0B4D5F] mb-4 block font-sans">
              What we do
            </span>
            <h2 className="font-serif text-[clamp(1.9rem,3.6vw,3rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-4 max-w-2xl">
              From a goal on paper to a programme that runs.
            </h2>
            <p className="text-base text-[#4A4860] max-w-xl mb-12 font-sans leading-relaxed">
              We can take on the whole arc or join at the point where you need us.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partnerServices.map((service, i) => (
              <Reveal key={service.key} delay={i * 60}>
                <div
                  className="bg-white border border-black/8 rounded-3xl p-8 h-full flex flex-col"
                  data-testid={`card-partner-${service.key}`}
                >
                  <span className="font-serif text-sm font-bold text-[#0B4D5F]/50 tabular-nums mb-3 block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-[#0D0C18] mb-3">
                    {service.name}
                  </h3>
                  <p className="text-sm text-[#4A4860] leading-relaxed font-sans">{service.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CAPACITY BUILDING BRIDGE */}
      <section className="bg-white px-6 md:px-14 py-20 md:py-24">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-5 max-w-2xl">
              Building the capability of the people who deliver.
            </h2>
            <p className="text-base text-[#4A4860] max-w-2xl leading-relaxed mb-10 font-sans">
              A programme only reaches as far as the people running it. Where a partner&rsquo;s own
              teachers, facilitators or staff will be delivering, we equip them first, through the
              same structured programmes we run for educator and workplace teams.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal>
              <Link href="/teams/educators" data-testid="link-partner-educators">
                <div className="group bg-[#F9F5EE] border border-black/8 rounded-3xl p-8 md:p-9 h-full flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer">
                  <h3 className="font-serif text-2xl font-bold text-[#0D0C18] mb-3">
                    Educator teams
                  </h3>
                  <p className="text-sm text-[#4A4860] leading-relaxed mb-8 flex-1 font-sans">
                    For teachers, trainers and learning teams: a six-session programme covering
                    practical classroom use, safe handling of learner data, and a rollout plan the
                    institution keeps.
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0D0C18] group-hover:text-[#E8693A] transition-colors font-sans">
                    Explore educator programmes
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={80}>
              <Link href="/teams/corporate" data-testid="link-partner-corporate">
                <div className="group bg-[#F9F5EE] border border-black/8 rounded-3xl p-8 md:p-9 h-full flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer">
                  <h3 className="font-serif text-2xl font-bold text-[#0D0C18] mb-3">
                    Workplace teams
                  </h3>
                  <p className="text-sm text-[#4A4860] leading-relaxed mb-8 flex-1 font-sans">
                    For programme, operations and communications staff: the same six-session
                    structure applied to the work an organisation already has in front of it.
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0D0C18] group-hover:text-[#E8693A] transition-colors font-sans">
                    Explore workplace programmes
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#0B4D5F] px-6 md:px-14 py-20 md:py-24">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-white/50 mb-4 block font-sans">
              How a partnership works
            </span>
            <h2 className="font-serif text-[clamp(1.9rem,3.6vw,3rem)] font-bold text-white tracking-tight leading-tight mb-12 max-w-2xl">
              From a first conversation to what we learned.
            </h2>
          </Reveal>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {partnerProcess.map((step, i) => (
              <li key={step.title} className="bg-white/5 border border-white/10 rounded-3xl p-6 h-full">
                <span className="font-serif text-sm font-bold text-[#7BCFE8] tabular-nums mb-3 block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed font-sans">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq
        items={partnerFaqs}
        heading="Questions organisations ask"
        eyebrow="Before you get in touch"
        surface="white"
      />

      {/* ENQUIRY */}
      <section
        id="enquire"
        className="bg-[#F9F5EE] px-6 md:px-14 py-20 md:py-24 scroll-mt-20 border-t border-black/5"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
          <Reveal>
            <h2 className="font-serif text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-5">
              {PARTNER_CTA_HEADING}
            </h2>
            <p className="text-base md:text-lg text-[#4A4860] leading-relaxed mb-6 font-sans">
              {PARTNER_CTA_SUB}
            </p>
            <ul className="space-y-2.5">
              {[
                "Tell us the outcome you are working towards",
                "We scope what a programme would need to look like",
                "Design, delivery or both, depending on what you already have",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span aria-hidden className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0B4D5F] shrink-0" />
                  <span className="text-sm text-[#4A4860] font-sans">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <div className="bg-white border border-black/8 rounded-3xl p-7 md:p-9">
              <TeamEnquiryForm variant="partner" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
