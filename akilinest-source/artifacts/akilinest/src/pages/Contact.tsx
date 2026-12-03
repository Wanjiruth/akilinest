import PageMeta from "@/components/PageMeta";
import ContactStrip from "@/components/ContactStrip";
import { pageSeo } from "@/lib/pageSeo.mjs";
import { SOCIAL_LINKS } from "@/content/contact";

export default function Contact() {
  return (
    <>
      <PageMeta {...pageSeo("/contact")} />

      <section className="bg-[#F9F5EE] px-6 md:px-14 pt-28 md:pt-36 pb-2">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-serif text-[clamp(2.4rem,5.5vw,4rem)] font-bold leading-[1.05] tracking-tight text-[#0D0C18] mb-4">
            Contact us
          </h1>
          <p className="text-lg md:text-xl text-[#4A4860] font-sans">
            WhatsApp is the fastest way to reach us. We are in Nairobi, Kenya.
          </p>
        </div>
      </section>

      <ContactStrip heading="WhatsApp, call or email" />

      <section className="bg-white px-6 md:px-14 py-12 md:py-14 border-t border-black/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-2xl font-bold text-[#0D0C18] mb-4">Follow us</h2>
          <div className="flex flex-wrap gap-3">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-[#F9F5EE] border border-black/8 rounded-full px-6 py-3 text-base font-semibold text-[#0D0C18] hover:border-[#0B4D5F] transition-colors font-sans"
              >
                {s.label} {s.handle}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
