import { aiServices } from "@/features/home/content";

/**
 * Stable anchors and illustrations for the owner's six AI services. The
 * anchors predate the AI-agency positioning and stay unchanged so shared
 * links and footer links keep working.
 */
const anchors = [
  "customer-support",
  "digital-marketing",
  "web-development",
  "virtual-assistance",
  "admin-business-support",
  "lead-generation-sales",
] as const;

export const serviceDetails = aiServices.map(({ title, text }, index) => ({
  id: anchors[index],
  image: anchors[index],
  title,
  text,
}));
