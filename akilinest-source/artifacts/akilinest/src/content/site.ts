/**
 * The whole simplified site in one place: what we offer, and how to reach us.
 *
 * Ruth, 2 Dec 2026: "too wordy... I scrolled and I'm lost". A parent should
 * open the site, see what we do, and leave. So: short sentences, three offers,
 * no programme stages, no organisations or youth pages.
 *
 * Only confirmed facts go here. Saturday classes and bootcamps have no dates
 * yet, so they say "ask us" rather than guessing.
 */
export const AGES = "Ages 10 to Form 4 leavers";

export const WHATSAPP_DISPLAY = "0702 820 845";
export const CALL_DISPLAY = "0742 238 684";
export const EMAIL = "akilinest@gmail.com";
export const EMAIL_URL = `mailto:${EMAIL}`;
export const CALL_URL = "tel:+254742238684";
export const WHATSAPP_ASK_URL =
  "https://wa.me/254702820845?text=Hi%20AkiliNest%2C%20I%27d%20like%20to%20ask%20about%20your%20AI%20classes";
export const WHATSAPP_PARTNER_URL =
  "https://wa.me/254702820845?text=Hi%20AkiliNest%2C%20I%27d%20like%20to%20partner%20with%20you";

export const PROOF = "More than 1,000 children taught technology skills by our team.";

export type Offer = {
  id: string;
  name: string;
  /** One short line for the homepage card. */
  short: string;
  /** Two to four short lines for the What we offer page. */
  points: string[];
  /** The line set in bold: a price, or what to ask. */
  key: string;
  img: string;
  alt: string;
};

export const offers: Offer[] = [
  {
    id: "online",
    name: "Online classes",
    short: "AI classes online, from home.",
    key: "KES 1,500 per hour per student",
    points: [
      "Your child learns AI online, from home.",
      "Every class ends with something your child made.",
      "Home classes: ask us. The price depends on where you live.",
    ],
    img: "images/learner-laptop.webp",
    alt: "A learner working on a laptop during an AkiliNest class",
  },
  {
    id: "saturday",
    name: "Saturday AI classes",
    short: "AI classes on Saturdays.",
    key: "Ask us for the start date",
    points: ["New AI classes on Saturdays.", "Message us and we will tell you the start date."],
    img: "images/learner-typing.webp",
    alt: "A learner typing on a laptop",
  },
  {
    id: "bootcamps",
    name: "Bootcamps",
    short: "Holiday AI bootcamps.",
    key: "Next bootcamps: 2027",
    points: ["Holiday AI bootcamps.", "The next ones are in 2027. Dates are not set yet.", "Message us to hear when dates are set."],
    img: "images/class-wide.webp",
    alt: "Learners with laptops at an AkiliNest bootcamp",
  },
];

export const EDUCATORS_LINE = "We also train educators. Ask us for details.";
