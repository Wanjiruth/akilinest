import { useEffect } from "react";
import PageMeta from "@/components/PageMeta";
import PartnerWithUs from "@/components/PartnerWithUs";
import ContactStrip from "@/components/ContactStrip";
import { pageSeo } from "@/lib/pageSeo.mjs";
import { asset } from "@/lib/images";
import { AGES, EDUCATORS_LINE, offers, WHATSAPP_ASK_URL } from "@/content/site";

export default function WhatWeOffer() {
  // Cards on the homepage link to #online, #saturday and #bootcamps. The
  // router scrolls to the top on every page change, so jump after it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <PageMeta {...pageSeo("/what-we-offer")} />

      <section className="bg-[#F9F5EE] px-6 md:px-14 pt-28 md:pt-36 pb-10 md:pb-14">
        <div className="max-w-6xl mx-auto">
          <span className="text-[12px] font-bold tracking-[2px] uppercase text-[#0B4D5F] mb-4 block font-sans">
            AI for kids &middot; {AGES}
          </span>
          <h1 className="font-serif text-[clamp(2.4rem,5.5vw,4rem)] font-bold leading-[1.05] tracking-tight text-[#0D0C18]">
            What we offer
          </h1>
        </div>
      </section>

      {offers.map((offer, i) => (
        <section
          key={offer.id}
          id={offer.id}
          className={`${i % 2 ? "bg-[#F9F5EE]" : "bg-white"} px-6 md:px-14 py-14 md:py-20 scroll-mt-24`}
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center">
            <div className={i % 2 ? "md:order-2" : ""}>
              <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-3">
                {offer.name}
              </h2>
              <p className="text-xl font-bold text-[#0B4D5F] mb-5 font-sans">{offer.key}</p>
              <ul className="flex flex-col gap-2 mb-7">
                {offer.points.map((p) => (
                  <li key={p} className="flex gap-3 text-lg text-[#24222F] leading-relaxed font-sans">
                    <span aria-hidden className="mt-2.5 w-2 h-2 shrink-0 rounded-full bg-[#E8693A]" />
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP_ASK_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`button-offer-${offer.id}`}
                className="inline-flex items-center justify-center w-full sm:w-auto bg-[#E8693A] text-white font-bold text-base px-8 py-4 rounded-full hover:bg-[#C4561A] transition-colors font-sans"
              >
                Ask on WhatsApp
              </a>
            </div>
            <img
              src={asset(offer.img)}
              alt={offer.alt}
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
              className="w-full rounded-3xl object-cover aspect-[4/3] shadow-md"
            />
          </div>
        </section>
      ))}

      <section className="bg-white px-6 md:px-14 py-12 md:py-14 border-t border-black/5">
        <div className="max-w-6xl mx-auto">
          <p className="font-serif text-2xl md:text-3xl font-bold text-[#0D0C18]">{EDUCATORS_LINE}</p>
        </div>
      </section>

      <PartnerWithUs />
      <ContactStrip />
    </>
  );
}
