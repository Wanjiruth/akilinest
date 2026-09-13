import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { youthFocus } from "@/content/positioning";

const WHATSAPP_NUMBER = "254702820845";

/** Kenya's Constitution defines youth as 18 to 34. Under 18 belongs on the teens page. */
const AGE_OPTIONS = ["18 to 20", "21 to 24", "25 to 29", "30 to 34"] as const;

const STAGE_OPTIONS = [
  "Studying",
  "Looking for work",
  "Employed",
  "Running or starting a business",
  "Something else",
] as const;

/**
 * For a young person signing up on their own. The /for-youth page used to offer
 * only the organisation form, which asks for an organisation first, so a
 * 22-year-old who wanted to learn had no way in. Same hand-off as the other
 * forms: VITE_API_URL when configured, otherwise a prefilled WhatsApp message.
 */
export default function YouthSignupForm() {
  const { toast } = useToast();
  const empty = { name: "", phone: "", email: "", age: "", stage: "", focus: "Not sure yet", message: "" };
  const [form, setForm] = useState(empty);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast({ title: "Please add your name and phone number", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      if (apiUrl) {
        const res = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, source: "youth-signup" }),
        });
        if (!res.ok) throw new Error("Server error");
        setForm(empty);
        toast({ title: "You're on the list", description: "We will be in touch about AI training you can join." });
      } else {
        const lines = [
          `Youth AI training sign-up from ${form.name}.`,
          `Phone: ${form.phone}`,
          form.email ? `Email: ${form.email}` : null,
          form.age ? `Age: ${form.age}` : null,
          form.stage ? `Right now: ${form.stage}` : null,
          `Interested in: ${form.focus}`,
          form.message ? `Notes: ${form.message}` : null,
        ].filter(Boolean);
        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
        if (typeof window !== "undefined") window.open(waUrl, "_blank", "noopener,noreferrer");
        toast({ title: "Opening WhatsApp", description: "Send the message to finish signing up." });
      }
    } catch (err) {
      console.error(err);
      toast({
        title: "Something went wrong",
        description: "Please call 0742 238 684 or email akilinest@gmail.com",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full px-4 py-3 border-2 border-black/8 rounded-xl font-sans text-sm text-[#0D0C18] bg-white outline-none focus:border-[#0B4D5F] transition-colors placeholder:text-[#5C5A70]/50";
  const labelClass = "block text-xs font-bold text-[#0D0C18] mb-2 font-sans";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" data-testid="form-youth-signup">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="ys-name" className={labelClass}>
            Your name <span className="text-[#E8693A]">*</span>
          </label>
          <input
            id="ys-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ys-phone" className={labelClass}>
            Phone or WhatsApp <span className="text-[#E8693A]">*</span>
          </label>
          <input
            id="ys-phone"
            type="tel"
            required
            placeholder="07XX XXX XXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ys-email" className={labelClass}>
            Email
          </label>
          <input
            id="ys-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ys-age" className={labelClass}>
            Age
          </label>
          <select
            id="ys-age"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            className={inputClass}
          >
            <option value="">Select your age</option>
            {AGE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ys-stage" className={labelClass}>
            Right now I am
          </label>
          <select
            id="ys-stage"
            value={form.stage}
            onChange={(e) => setForm({ ...form, stage: e.target.value })}
            className={inputClass}
          >
            <option value="">Select one</option>
            {STAGE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ys-focus" className={labelClass}>
            I want AI for
          </label>
          <select
            id="ys-focus"
            value={form.focus}
            onChange={(e) => setForm({ ...form, focus: e.target.value })}
            className={inputClass}
          >
            {[...youthFocus.map((f) => f.name), "Not sure yet"].map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="ys-message" className={labelClass}>
          What are you working towards?
        </label>
        <textarea
          id="ys-message"
          rows={3}
          placeholder="A first job, a better CV, a business idea, finishing a course..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-[#E8693A] hover:bg-[#C4561A] disabled:opacity-60 text-white font-bold text-sm py-4 rounded-full transition-all font-sans"
      >
        {submitting ? "Sending…" : "Sign me up"}
      </button>

      <p className="text-xs text-[#5C5A70] text-center font-sans">
        Under 18? See <a href="/ai-for-teens-nairobi" className="underline underline-offset-2">AI classes for teens</a>.
        We use your details only to contact you about AkiliNest training.
      </p>
    </form>
  );
}
