import {
  CALL_DISPLAY,
  CALL_URL,
  EMAIL,
  EMAIL_URL,
  WHATSAPP_ASK_URL,
  WHATSAPP_DISPLAY,
} from "@/content/site";

/** WhatsApp, call, email: three big buttons, nothing else. */
export default function ContactStrip({ heading = "Talk to us" }: { heading?: string }) {
  const item =
    "flex flex-col justify-center bg-white border border-black/8 rounded-2xl px-6 py-5 hover:border-[#0B4D5F] hover:shadow-md transition-all";
  return (
    <section className="bg-[#F9F5EE] px-6 md:px-14 py-16 md:py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold text-[#0D0C18] tracking-tight leading-tight mb-8">
          {heading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href={WHATSAPP_ASK_URL} target="_blank" rel="noopener noreferrer" className={item} data-testid="link-contact-whatsapp">
            <span className="text-xs font-bold tracking-[1.5px] uppercase text-[#0B4D5F] mb-1 font-sans">WhatsApp</span>
            <span className="text-xl font-bold text-[#0D0C18] font-sans">{WHATSAPP_DISPLAY}</span>
          </a>
          <a href={CALL_URL} className={item} data-testid="link-contact-call">
            <span className="text-xs font-bold tracking-[1.5px] uppercase text-[#0B4D5F] mb-1 font-sans">Call</span>
            <span className="text-xl font-bold text-[#0D0C18] font-sans">{CALL_DISPLAY}</span>
          </a>
          <a href={EMAIL_URL} className={item} data-testid="link-contact-email">
            <span className="text-xs font-bold tracking-[1.5px] uppercase text-[#0B4D5F] mb-1 font-sans">Email</span>
            <span className="text-xl font-bold text-[#0D0C18] font-sans break-all">{EMAIL}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
