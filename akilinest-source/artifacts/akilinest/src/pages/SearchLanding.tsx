import { Link, useLocation } from "wouter";
import { Reveal } from "@/components/Reveal";
import PageMeta from "@/components/PageMeta";
import Faq from "@/components/Faq";
import EventCTA from "@/components/EventCTA";
import { pageSeo } from "@/lib/pageSeo.mjs";
import { CAMPS_ANNOUNCED, EVENT_REGISTRATION_URL } from "@/content/events";
import { CALL_NUMBER, CALL_TEL_URL } from "@/content/contact";
import { LEARNERS_PROOF } from "@/content/positioning";
import { findSearchPage, type SearchPage } from "@/content/searchPages";
import NotFound from "./not-found";

/**
 * One layout for the pages in content/searchPages.ts. The copy differs page to
 * page; the structure stays the same so each reads as part of the site rather
 * than a bolted-on landing page.
 */
export default function SearchLanding() {
  const [location] = useLocation();
  const page = findSearchPage(location.replace(/\/$/, ""));
  if (!page) return <NotFound />;
  return <SearchLandingPage page={page} />;
}

/** Kids pages register through the live intake form; external links leave the SPA. */
function PrimaryCta({ page }: { page: SearchPage }) {
  const className =
    "inline-flex items-center justify-center w-full sm:w-auto bg-[#E8693A] text-white font-bold text-base px-9 py-4 rounded-full hover:bg-[#C4561A] hover:-translate-y-0.5 hover:shadow-xl transition-all font-sans";
  if (page.closing === "private") {
    return (
      <a href={page.primaryCta.href} target="_blank" rel="noopener noreferrer" className={className}>
        {page.primaryCta.label}
      </a>
    );
  }
  if (page.closing === "camp" && CAMPS_ANNOUNCED) {
    return (
      <a href={EVENT_REGISTRATION_URL} target="_blank" rel="noopener noreferrer" className={className}>
        {page.primaryCta.label}
      </a>
    );
  }
  return (
    <Link href={page.closing === "camp" ? "/contact" : page.primaryCta.href} className={className}>
      {page.closing === "camp" ? "Join the waiting list" : page.primaryCta.label}
    </Link>
  );
}

function SearchLandingPage({ page }: { page: SearchPage }) {
  return (
    <>
      <PageMeta {...pageSeo(page.path)} />

      {/* HERO */}
      <section className="relative bg-[#F9F5EE] overflow-hidden border-b border-black/5">
        <div
          aria-hidden
          className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-[#0B4D5F]/5"
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-14 pt-32 md:pt-40 pb-14 md:pb-16">
          <Reveal>
            <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#0B4D5F] mb-5 block font-sans">
              {page.eyebrow}
            </span>
            <h1 className="font-serif text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[1.05] tracking-tight text-[#0D0C18] mb-6 max-w-3xl">
              {page.h1}
            </h1>
            {page.lead.map((p) => (
              <p key={p} className="text-base md:text-lg text-[#4A4860] max-w-2xl leading-relaxed mb-4 font-sans">
                {p}
              </p>
            ))}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-8">
              <PrimaryCta page={page} />
              <a
                href={CALL_TEL_URL}
                className="inline-flex items-center justify-center w-full sm:w-auto text-sm font-bold text-[#0D0C18] px-8 py-4 rounded-full border-2 border-[#0D0C18]/12 hover:border-[#0B4D5F]/50 hover:text-[#0B4D5F] transition-all font-sans"
              >
                Call {CALL_NUMBER}
              </a>
            </div>
            {page.closing === "camp" ? (
              <p className="mt-6 text-sm font-semibold text-[#0B4D5F] font-sans">{LEARNERS_PROOF}</p>
            ) : null}
          </Reveal>

          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-12">
            {page.facts.map((fact) => (
              <div key={fact.label} className="bg-white border border-black/8 rounded-2xl px-5 py-4">
                <dt className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#0B4D5F] mb-1 font-sans">
                  {fact.label}
                </dt>
                <dd className="text-sm font-semibold text-[#0D0C18] leading-snug font-sans">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SECTIONS */}
      <section className="bg-white px-6 md:px-14 py-20 md:py-24">
        <div className="max-w-3xl mx-auto space-y-16">
          {page.sections.map((section) => (
            <Reveal key={section.heading}>
              <article>
                <h2 className="font-serif text-[clamp(1.7rem,3.2vw,2.4rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-5">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-base text-[#4A4860] leading-relaxed mb-4 font-sans">
                    {p}
                  </p>
                ))}
                {section.link ? (
                  <a
                    href={section.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-[#0B4D5F] underline underline-offset-4 hover:no-underline font-sans"
                  >
                    {section.link.label}
                  </a>
                ) : null}
                {section.bullets ? (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mt-6 bg-[#F9F5EE] border border-black/8 rounded-2xl p-6">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-[#E8693A] mt-2 shrink-0" />
                        <span className="text-sm text-[#0D0C18] leading-snug font-sans">{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.note ? (
                  <p className="mt-5 text-sm font-semibold text-[#0B4D5F] font-sans">{section.note}</p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Faq
        items={page.faqs}
        heading={page.closing === "schools" ? "Questions schools ask" : page.closing === "private" ? "Questions people ask" : "Questions parents ask"}
        eyebrow="Before you get in touch"
        surface="cream"
      />

      {/* RELATED */}
      <section className="bg-white px-6 md:px-14 py-16 md:py-20 border-t border-black/5">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-2xl font-bold text-[#0D0C18] mb-6">Read next</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {page.related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group flex items-center justify-between gap-4 bg-[#F9F5EE] border border-black/8 rounded-2xl px-5 py-4 text-sm font-semibold text-[#0D0C18] hover:text-[#E8693A] transition-colors font-sans"
              >
                {r.label}
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {page.closing === "camp" ? <EventCTA /> : null}
      {page.closing === "private" ? (
        <section className="bg-[#F9F5EE] px-6 md:px-14 py-16 md:py-20 border-t border-black/5">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-[#0D0C18] mb-3">Ready to ask for a class?</h2>
            <p className="text-base text-[#4A4860] leading-relaxed mb-6 font-sans">
              Tell us the learner&rsquo;s age and where you live. We will reply with the days we have.
            </p>
            <PrimaryCta page={page} />
          </div>
        </section>
      ) : null}
    </>
  );
}
