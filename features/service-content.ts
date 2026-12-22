import { aiServices } from "@/features/home/content";

/**
 * Stable anchors and illustrations for the owner's six AI services. The
 * anchors predate the AI-agency positioning and stay unchanged so shared
 * links and footer links keep working.
 */
const anchors = {
  support: "customer-support",
  marketing: "digital-marketing",
  code: "web-development",
  assistant: "virtual-assistance",
  admin: "admin-business-support",
  leads: "lead-generation-sales",
} as const satisfies Record<(typeof aiServices)[number]["icon"], string>;

export const serviceDetails = aiServices.map(({ icon, title, text }) => ({
  id: anchors[icon],
  image: anchors[icon],
  title,
  text,
}));
