import { Reveal } from "@/components/Reveal";
import PageMeta from "@/components/PageMeta";
import Faq from "@/components/Faq";
import { campFaqs } from "@/content/searchPages";
import { pageSeo } from "@/lib/pageSeo.mjs";
import { campEventSchema } from "@/lib/schema.mjs";
import EventCTA from "@/components/EventCTA";
import { events, EVENT_REGISTRATION_URL, holidayCampsFlyer, SIGNUP_LABEL, VENUE, WHATSAPP_URL } from "@/content/events";
import { asset } from "@/lib/images";

export default function Events() {
  const featured = events.find((e) => e.featured);
  const camps = events.filter((e) => !e.featured);

  return (
    <>
      <PageMeta
        {...pageSeo("/events")}
        jsonLd={
          featured?.startDate
            ? campEventSchema({
                name: featured.title,
                description: featured.description,
                startDate: featured.startDate,
                endDate: featured.endDate,
                registrationUrl: EVENT_REGISTRATION_URL,
                price: featured.price,
              })
            : undefined
        }
      />

      {/* HERO */}
      <div className="relative bg-[#0D0C18] min-h-[52vh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C18]/60 to-transparent" />
        <div className="relative z-10 px-6 md:px-14 pb-12 pt-28">
          <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-white/35 mb-3 block">Events</span>
          <h1 className="font-serif text-[clamp(2.4rem,5vw,5rem)] font-bold text-white tracking-tight leading-tight mb-3">Holiday AI camps<br />for kids in Nairobi.</h1>
          <p className="text-base text-white/60 max-w-lg leading-relaxed">Creative AI bootcamps and holiday programmes in Nairobi, from age 10 to Form 4 leavers.</p>
        </div>
      </div>

      {/* CONTENT */}
      <section className="relative z-10 bg-[#0D0C18] px-6 md:px-14 py-20">
        <div className="max-w-6xl mx-auto space-y-8">
          {featured && (
            <Reveal>
              <div className={`bg-white/5 border border-white/10 rounded-3xl overflow-hidden grid grid-cols-1 ${featured.image ? "lg:grid-cols-[1fr_0.7fr]" : ""}`}>
                <div className="p-8 md:p-10">
                  <span className="inline-block bg-[#E8693A] text-white text-xs font-bold tracking-[1.5px] uppercase px-4 py-2 rounded-full mb-5">{featured.badge}</span>
                  <h2 className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-bold text-white mb-3">{featured.title}</h2>
                  <p className="text-base text-white/70 leading-relaxed mb-6">{featured.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {[
                      { label: "Date", value: featured.dates },
                      { label: "Time", value: featured.time },
                      { label: "Price", value: featured.price ?? "N/A" },
                      { label: "Venue", value: VENUE },
                    ].map((row) => (
                      <div key={row.label}>
                        <span className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#1A7A97] block mb-1">{row.label}</span>
                        <span className="text-sm text-white/80">{row.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {featured.highlights.map((h) => (
                      <span key={h} className="text-xs text-white/70 bg-white/10 border border-white/15 px-3 py-1.5 rounded-full">{h}</span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <a href={EVENT_REGISTRATION_URL} target="_blank" rel="noopener noreferrer" className="inline-flex bg-[#E8693A] hover:bg-[#C4561A] text-white font-bold text-sm px-8 py-4 rounded-full transition-all font-sans">
                      {SIGNUP_LABEL}
                    </a>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex bg-white/10 border border-white/20 text-white font-semibold text-sm px-8 py-4 rounded-full hover:bg-white/20 transition-all font-sans">
                      WhatsApp AkiliNest
                    </a>
                  </div>
                </div>
                {featured.image && (
                  <div className="relative flex items-center justify-center bg-white/5 p-4 lg:max-w-[220px]">
                  <img
                      src={asset(featured.image)}
                      alt={`${featured.title} flyer`}
                      width="600"
                      height="450"
                      className="max-h-[200px] w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                )}
              </div>
            </Reveal>
          )}

          <Reveal delay={80}>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 mb-10">
              <span className="inline-block bg-[#7F5AF0]/30 text-[#7BCFE8] text-xs font-bold tracking-[1.5px] uppercase px-4 py-2 rounded-full mb-5">
                Holiday Camps
              </span>
              <h3 className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] font-bold text-white mb-3">
                {holidayCampsFlyer.tagline}
              </h3>
              <p className="text-base text-white/70 leading-relaxed mb-6 max-w-2xl">
                {holidayCampsFlyer.ages}. Think first, create boldly, use AI wisely.
              </p>
              <div className="bg-white/8 border border-white/12 rounded-xl px-5 py-4 mb-6">
                <span className="text-[10px] font-bold uppercase tracking-wide text-[#7BCFE8] block mb-1">
                  Next bootcamp
                </span>
                <span className="text-sm text-white/85">
                  The next bootcamps will be in 2027. Dates are not set yet. Ask us, or take private classes online or at home.
                </span>
              </div>
              <div className="bg-white/8 border border-white/12 rounded-xl px-5 py-4 mb-6">
                <span className="text-[10px] font-bold uppercase tracking-wide text-[#7BCFE8] block mb-1">
                  Saturday AI classes
                </span>
                <span className="text-sm text-white/85">
                  We are introducing Saturday AI classes for ages 10 to Form 4 leavers.{" "}
                  <a href="https://wa.me/254702820845" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-white hover:no-underline">Ask us for the start date and details</a>{" "}
                  on WhatsApp 0702 820 845.
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                {[holidayCampsFlyer.duration, ...holidayCampsFlyer.highlights].map((item) => (
                  <span key={item} className="text-xs text-white/70 bg-white/10 border border-white/15 px-3 py-1.5 rounded-full">
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/private-ai-tutor-nairobi" className="inline-flex justify-center bg-[#E8693A] hover:bg-[#C4561A] text-white font-bold text-sm px-8 py-4 rounded-full transition-all font-sans">
                  See private classes
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center bg-white/10 border border-white/20 text-white font-semibold text-sm px-8 py-4 rounded-full hover:bg-white/20 transition-all font-sans">
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            {camps.length > 0 && (
              <>
            <h3 className="font-serif text-2xl font-bold text-white mb-6">Choose your intake</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {camps.map((camp) => (
                <div key={camp.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/25 transition-colors">
                  <span className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#7BCFE8] block mb-2">{camp.badge}</span>
                  <h4 className="font-serif text-lg font-bold text-white mb-2">{camp.title}</h4>
                  <p className="text-sm text-[#1A7A97] font-semibold mb-1">{camp.dates}</p>
                  <p className="text-sm text-white/55 mb-4">{camp.time}{camp.duration ? ` · ${camp.duration}` : ""}</p>
                  <p className="text-sm text-white/65 leading-relaxed mb-4">{camp.description}</p>
                  <a href={EVENT_REGISTRATION_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#E8693A] hover:text-white transition-colors font-sans">
                    {SIGNUP_LABEL}
                  </a>
                </div>
              ))}
            </div>
              </>
            )}
          </Reveal>
        </div>
      </section>

      <Faq items={campFaqs} heading="Holiday camp questions" eyebrow="Before you ask" surface="white" />

      <EventCTA />
    </>
  );
}
