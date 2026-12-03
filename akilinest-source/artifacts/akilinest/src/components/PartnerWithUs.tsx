import { EMAIL, EMAIL_URL, WHATSAPP_DISPLAY, WHATSAPP_PARTNER_URL } from "@/content/site";

/** A few lines only: who partners with us, and how to start. */
export default function PartnerWithUs() {
  return (
    <section id="partner" className="bg-[#0B4D5F] px-6 md:px-14 py-16 md:py-20">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold text-white tracking-tight leading-tight mb-4">
          Partner with us
        </h2>
        <p className="text-lg text-white/85 leading-relaxed mb-8 font-sans">
          Want to bring our AI classes to the children you work with? Talk to us.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={WHATSAPP_PARTNER_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="link-partner-whatsapp"
            className="inline-flex items-center justify-center bg-[#E8693A] hover:bg-[#C4561A] text-white font-bold text-base px-8 py-4 rounded-full transition-colors font-sans"
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a
            href={EMAIL_URL}
            data-testid="link-partner-email"
            className="inline-flex items-center justify-center bg-white/10 border border-white/25 text-white font-bold text-base px-8 py-4 rounded-full hover:bg-white/15 transition-colors font-sans break-all"
          >
            {EMAIL}
          </a>
        </div>
      </div>
    </section>
  );
}
