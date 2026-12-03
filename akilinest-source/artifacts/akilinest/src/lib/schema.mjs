/**
 * Structured data (JSON-LD) builders.
 *
 * Plain .mjs rather than .ts so the two things that need this schema can share
 * one copy: the React pages import it through Vite, and scripts/generate-seo.mjs
 * imports it directly in Node to stamp the same JSON into the prerendered
 * shells. Social scrapers and simpler crawlers never run our JavaScript, so the
 * shell is the only structured data they will ever see; a second hand-kept copy
 * would drift the moment anyone edited one side. Types live in schema.d.ts.
 *
 * Rule for anything added here: only describe what the pages actually say.
 * Google treats structured data that outruns the visible content as spam, and
 * for a business selling to schools and companies that is not a risk worth
 * taking for a rich result. That is why there are no prices below — the site
 * does not publish any.
 */

const SITE = "https://akilinest.co.ke";

export const ORG = {
  name: "AkiliNest",
  alternateName: ["Akili Nest", "AkiliNest Kenya"],
  url: `${SITE}/`,
  logo: `${SITE}/logo.png`,
  image: `${SITE}/opengraph.jpg`,
  email: "akilinest@gmail.com",
  /** The calls line. WhatsApp is a separate number, 0702 820 845. */
  telephone: "+254742238684",
  description:
    "AkiliNest teaches AI to young people from age 10 to Form 4 leavers in Nairobi, Kenya: online classes, Saturday AI classes and holiday bootcamps. It also trains educators.",
  knowsAbout: [
    "AI for kids",
    "AI education for children",
    "Creative AI bootcamps",
    "AI literacy",
    "AI training for teachers",
  ],
  sameAs: [
    "https://www.instagram.com/akilinestkids/",
    "https://www.tiktok.com/@akilinest",
    "https://www.linkedin.com/company/akilinest/",
  ],
};

/** No fixed venue: learners are told where when they register. */
export const VENUE_NAME = "Nairobi";

/** The venue's address. Only used for places we actually teach in. */
const venueAddress = () => ({
  "@type": "PostalAddress",
  addressLocality: "Nairobi",
  addressCountry: "KE",
});

/**
 * The organisation's own address stays at city level. There is no fixed
 * venue as of December 2026, and claiming a street we
 * have not confirmed is exactly the kind of detail Google penalises.
 */
const orgAddress = () => ({
  "@type": "PostalAddress",
  addressLocality: "Nairobi",
  addressCountry: "KE",
});

const provider = () => ({
  "@type": "EducationalOrganization",
  name: ORG.name,
  url: ORG.url,
});

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${SITE}/#organization`,
    name: ORG.name,
    alternateName: ORG.alternateName,
    url: ORG.url,
    logo: ORG.logo,
    image: ORG.image,
    description: ORG.description,
    email: ORG.email,
    telephone: ORG.telephone,
    address: orgAddress(),
    areaServed: { "@type": "Country", name: "Kenya" },
    sameAs: ORG.sameAs,
    knowsAbout: ORG.knowsAbout,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: ORG.telephone,
      email: ORG.email,
      areaServed: "KE",
      availableLanguage: ["en", "sw"],
    },
  };
}

/**
 * Google takes the name it shows beside results from WebSite data on the
 * homepage. Without it a young brand can come out as the bare domain.
 */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    name: ORG.name,
    alternateName: ORG.alternateName,
    url: ORG.url,
    publisher: { "@id": `${SITE}/#organization` },
    inLanguage: "en-KE",
  };
}

/**
 * A blog post as BlogPosting, so each article stands on its own in search
 * with a date and a publisher rather than as an anonymous page.
 */
export function blogPostingSchema({ title, description, slug, date, image }) {
  const url = `${SITE}/blog/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: date,
    dateModified: date,
    inLanguage: "en-KE",
    image: image ? `${SITE}/${image.replace(/^\//, "")}` : ORG.image,
    url,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: ORG.name, url: ORG.url },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: ORG.name,
      logo: { "@type": "ImageObject", url: ORG.logo },
    },
  };
}

/**
 * One Course. `offers` is emitted only when a price is passed: schema.org
 * allows an Offer without one, but Google flags the omission, and inventing a
 * figure the page does not show is worse than the warning.
 */
export function courseSchema({
  name,
  description,
  path,
  courseMode = "Onsite",
  audience,
  onsite = true,
  price,
  workload,
}) {
  const url = `${SITE}${path}`;
  const instance = {
    "@type": "CourseInstance",
    courseMode,
    ...(workload ? { courseWorkload: workload } : {}),
    ...(onsite
      ? {
          location: {
            "@type": "Place",
            name: VENUE_NAME,
            address: venueAddress(),
          },
        }
      : {}),
  };

  return {
    "@type": "Course",
    name,
    description,
    url,
    provider: provider(),
    inLanguage: "en",
    ...(audience ? { audience: { "@type": "Audience", audienceType: audience } } : {}),
    hasCourseInstance: instance,
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            category: "Paid",
            price,
            priceCurrency: "KES",
            url,
          },
        }
      : {}),
  };
}

/**
 * The three kids stages as a Course list. One page carrying several courses is
 * an ItemList of Course in Google's model, not loose Course blocks.
 */
export function kidsCoursesSchema(stages) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AkiliNest AI classes",
    itemListElement: stages.map((stage, i) => ({
      "@type": "ListItem",
      position: i + 1,
      // Online classes, as the /ai-classes page prices them: KES 1,500 per
      // hour per student, a class lasting two hours.
      item: courseSchema({
        name: `AkiliNest ${stage.name}: AI classes, ${stage.age.toLowerCase()}`,
        description: `${stage.about} ${stage.age}.`,
        path: "/ai-classes",
        audience: `Learners, ${stage.age.toLowerCase()}`,
        courseMode: "Online",
        onsite: false,
        price: "1500",
        workload: "PT2H",
      }),
    })),
  };
}

/** A single Course wrapped so it can stand alone in a page head. */
export function standaloneCourse(args) {
  return { "@context": "https://schema.org", ...courseSchema(args) };
}

/**
 * The camp intake. Dates come from content/events.ts, which records intakes at
 * the precision they are announced — currently a month range, because session
 * times are only confirmed on registration. Month precision is valid ISO 8601
 * and honest; Google may hold back the date rich result until exact days exist.
 */
export function campEventSchema({ name, description, startDate, endDate, registrationUrl, price }) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name,
    description,
    startDate,
    ...(endDate ? { endDate } : {}),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    image: ORG.image,
    location: {
      "@type": "Place",
      name: VENUE_NAME,
      address: venueAddress(),
    },
    organizer: { "@type": "Organization", name: ORG.name, url: ORG.url },
    ...(registrationUrl || price
      ? {
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            ...(registrationUrl ? { url: registrationUrl } : {}),
            ...(price ? { price, priceCurrency: "KES" } : {}),
          },
        }
      : {}),
  };
}
