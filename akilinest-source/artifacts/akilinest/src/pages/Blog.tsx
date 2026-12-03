import { Link } from "wouter";
import PageMeta from "@/components/PageMeta";
import { pageSeo } from "@/lib/pageSeo.mjs";
import { blogPosts, CATEGORY_LABELS } from "@/content/blog";
import { insights } from "@/content/insights";

/** The longer guides that have their own pages. */
const guides = [
  { title: "The Nairobi parent's guide to raising thinkers in the AI era", line: "Where to start, and what to watch for.", href: "/parents-guide" },
  { title: "Parent Intelligence Series", line: "AI workshops for parents: five sessions on technology and parenting.", href: "/pis" },
  { title: "The Future Skills Report 2026", line: "What Kenyan kids need, and why.", href: "/future-skills-report" },
];

/** Insight articles already published as a parent article are not listed twice. */
const blogSlugs = new Set(blogPosts.map((p) => p.slug));
const teamReads = insights.filter((i) => !blogSlugs.has(i.slug));

/**
 * Parent guides (Ruth, 3 Dec 2026): the Blog, the parents' guides and Insights
 * in one place. Article URLs stay at /blog/* and /insights/* because they rank.
 * The cards used to sit inside scroll-triggered <Reveal> wrappers: on a phone
 * a fast fling skipped the observer and most cards stayed invisible. Plain
 * markup now, so every card shows however the page is scrolled.
 */
export default function Blog() {
  const sorted = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageMeta {...pageSeo("/blog")} />

      <section className="bg-[#F9F5EE] px-6 md:px-14 pt-28 md:pt-36 pb-8">
        <div className="max-w-6xl mx-auto">
          <span className="text-[12px] font-bold tracking-[2px] uppercase text-[#0B4D5F] mb-4 block font-sans">
            For parents
          </span>
          <h1 className="font-serif text-[clamp(2.4rem,5.5vw,4rem)] font-bold leading-[1.05] tracking-tight text-[#0D0C18] mb-4">
            Parent guides
          </h1>
          <p className="text-lg md:text-xl text-[#4A4860] font-sans max-w-2xl">
            Short, practical guides on kids, AI and the future of learning.
          </p>
        </div>
      </section>

      <section className="bg-[#F9F5EE] px-6 md:px-14 pb-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {guides.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group block bg-[#0B4D5F] rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all"
            >
              <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-white/60 mb-2 block font-sans">Guide</span>
              <h2 className="font-serif text-xl font-bold text-white mb-2 leading-snug">{g.title}</h2>
              <p className="text-sm text-white/75 font-sans">{g.line}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#F9F5EE] px-6 md:px-14 pb-5">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] font-bold text-[#0D0C18]">Articles</h2>
        </div>
      </section>

      <section className="bg-[#F9F5EE] px-6 md:px-14 pb-16 md:pb-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              data-testid={`card-post-${post.slug}`}
              className="block bg-white border border-black/8 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all"
            >
              <article className="flex flex-col h-full">
                <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#1A7A97] mb-2 font-sans">
                  {CATEGORY_LABELS[post.category]}
                </span>
                <h2 className="font-serif text-xl font-bold text-[#0D0C18] mb-3 leading-snug">{post.title}</h2>
                <p className="text-sm text-[#5C5A70] leading-relaxed line-clamp-2 mb-4 font-sans">{post.description}</p>
                <span className="mt-auto text-sm font-bold text-[#E8693A] font-sans">Read &rarr;</span>
              </article>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-white px-6 md:px-14 py-14 md:py-16 border-t border-black/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] font-bold text-[#0D0C18] mb-6">For teachers and teams</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {teamReads.map((i) => (
              <Link
                key={i.slug}
                href={`/insights/${i.slug}`}
                className="block py-4 border-b border-black/8 font-serif text-lg font-bold text-[#0D0C18] hover:text-[#E8693A] transition-colors"
              >
                {i.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
