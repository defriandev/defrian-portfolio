const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://defrian-portfolio.vercel.app";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
