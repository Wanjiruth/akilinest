import type { BlogPost } from "@/content/blog";
import { Link } from "wouter";
import RichText from "@/components/RichText";
import { AGES, WHATSAPP_ASK_URL } from "@/content/site";

export default function BlogPostBody({ post }: { post: BlogPost }) {
  return (
    <article className="max-w-none font-sans">
      {post.sections.map((section, i) => (
        <div key={i} className="mb-10">
          {section.heading ? (
            <h2 className="font-serif text-[26px] leading-snug font-bold text-[#0D0C18] mb-4">{section.heading}</h2>
          ) : null}
          {section.paragraphs.map((p, j) => (
            <RichText key={j} text={p} className="text-lg text-[#24222F] leading-[1.75] mb-5 font-sans" />
          ))}
        </div>
      ))}

      <div className="mt-12 p-8 bg-[#0B4D5F] rounded-2xl">
        <h3 className="font-serif text-2xl font-bold text-white mb-3">AI classes for kids</h3>
        <p className="text-lg text-white/90 mb-7 font-sans">
          {AGES}. Online classes, Saturday AI classes and bootcamps.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/ai-classes"
            className="inline-flex items-center justify-center bg-[#E8693A] text-white font-bold text-base px-8 py-4 rounded-full hover:bg-[#C4561A] transition-colors font-sans"
          >
            What we offer
          </Link>
          <a
            href={WHATSAPP_ASK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-white/10 border border-white/25 text-white font-bold text-base px-8 py-4 rounded-full hover:bg-white/15 transition-colors font-sans"
          >
            WhatsApp us
          </a>
        </div>
      </div>
    </article>
  );
}
