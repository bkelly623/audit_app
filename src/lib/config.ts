export const BRAND = {
  name: "247ROI",
  tagline: "AI Infrastructure Blueprint",
  fullTitle: "247ROI Infrastructure Blueprint",
  subtitle: "AI Visibility · Google Search · Reputation · Social",
  phone: "9175727734",
  phoneDisplay: "(917) 572-7734",
  email: "contact@247roi.com",
  siteUrl: "https://get247roi.com",
  schedulingUrl: process.env.NEXT_PUBLIC_SCHEDULING_URL || "#schedule",
} as const;

export const AUDIT_LIMITS = {
  maxAuditsPerPhoneDays: 90,
  maxAuditsPerPhone: 1,
} as const;

export const ATHENA = {
  webhookUrl: process.env.ATHENA_WEBHOOK_URL || "",
  callbackSecret: process.env.ATHENA_CALLBACK_SECRET || "",
  botId: "athena_bot_bot_bot",
} as const;
