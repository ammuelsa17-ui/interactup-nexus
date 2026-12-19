import { Audience, Initiative, Opportunity } from "@/types";

export function filterInitiatives(
  items: Initiative[],
  query: string,
  category: string,
  audience: string = "all"
): Initiative[] {
  const normalized = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesQuery =
      !normalized ||
      item.title.toLowerCase().includes(normalized) ||
      item.shortTagline.toLowerCase().includes(normalized) ||
      item.description.toLowerCase().includes(normalized) ||
      item.benefits.some((b) => b.toLowerCase().includes(normalized));

    const matchesCategory = category === "all" || item.category === category;

    const matchesAudience =
      audience === "all" || item.audience.includes(audience as Audience);

    return matchesQuery && matchesCategory && matchesAudience;
  });
}

export function filterOpportunities(
  items: Opportunity[],
  query: string,
  type: string,
  audience: string = "all",
  status: string = "all"
): Opportunity[] {
  const normalized = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesQuery =
      !normalized ||
      item.title.toLowerCase().includes(normalized) ||
      item.description.toLowerCase().includes(normalized) ||
      item.eligibility.toLowerCase().includes(normalized) ||
      item.type.toLowerCase().includes(normalized);

    const matchesType = type === "all" || item.type === type;
    const matchesAudience =
      audience === "all" || item.audience.includes(audience as Audience);
    const matchesStatus = status === "all" || item.status === status;

    return matchesQuery && matchesType && matchesAudience && matchesStatus;
  });
}
