/**
 * Phone numbers, kept in one place. Calls and WhatsApp are different lines:
 * 0742 238 684 takes calls, 0702 820 845 stays the WhatsApp number every
 * wa.me link on the site already points at.
 */
export const CALL_NUMBER = "0742 238 684";
export const CALL_NUMBER_INTL = "+254 742 238 684";
export const CALL_TEL_URL = "tel:+254742238684";

export const WHATSAPP_NUMBER_DISPLAY = "+254 702 820 845";

/** Social profiles that link back to the site. Also listed as sameAs in schema.mjs. */
export const SOCIAL_LINKS = [
  { label: "Instagram", handle: "@akilinestkids", url: "https://www.instagram.com/akilinestkids/" },
  { label: "TikTok", handle: "@akili.nest", url: "https://www.tiktok.com/@akili.nest" },
] as const;
