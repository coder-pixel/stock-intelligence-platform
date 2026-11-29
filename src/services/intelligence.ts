import type { Importance, IntelligenceCategory, IntelligenceItem, RelationshipTag, SourceType } from "@/types/domain"

export interface IntelligenceFilters {
  query: string
  companyId: string
  category: IntelligenceCategory | "all"
  importance: Importance | "all"
  relationship: RelationshipTag | "all"
  sourceType: SourceType | "all"
  dateFrom: string
  dateTo: string
  sort: "latest" | "oldest" | "importance"
  savedOnly: boolean
}

export const defaultIntelligenceFilters: IntelligenceFilters = {
  query: "",
  companyId: "all",
  category: "all",
  importance: "all",
  relationship: "all",
  sourceType: "all",
  dateFrom: "",
  dateTo: "",
  sort: "latest",
  savedOnly: false,
}

const importanceRank: Record<Importance, number> = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3,
}

export function filterIntelligenceItems(
  items: IntelligenceItem[],
  filters: IntelligenceFilters,
  companyNameById: ReadonlyMap<string, string>,
  savedItemIds: readonly string[] = [],
) {
  const query = filters.query.trim().toLocaleLowerCase()
  const filtered = items.filter((item) => {
    const companyMatch = filters.companyId === "all" || item.companyIds.includes(filters.companyId)
    const itemRelationships = item.relationships?.length ? item.relationships : [item.relationship]
    const sourceMatches = filters.sourceType === "all" || item.sourceType === filters.sourceType || item.additionalSources?.some((source) => source.type === filters.sourceType)
    const searchText = [item.title, item.summary, item.sourceName, ...(item.additionalSources?.map((source) => source.name) ?? []), ...(item.tags ?? []), ...item.companyIds.map((id) => companyNameById.get(id) ?? "")].join(" ").toLocaleLowerCase()
    const start = item.publishedAt.slice(0, 10)
    return companyMatch &&
      (!query || searchText.includes(query)) &&
      (filters.category === "all" || item.category === filters.category) &&
      (filters.importance === "all" || item.importance === filters.importance) &&
      (filters.relationship === "all" || itemRelationships.includes(filters.relationship)) &&
      sourceMatches &&
      (!filters.dateFrom || start >= filters.dateFrom) &&
      (!filters.dateTo || start <= filters.dateTo) &&
      (!filters.savedOnly || savedItemIds.includes(item.id))
  })

  return filtered.sort((left, right) => {
    if (filters.sort === "importance") {
      return importanceRank[left.importance] - importanceRank[right.importance] || Date.parse(right.publishedAt) - Date.parse(left.publishedAt)
    }
    const dateOrder = Date.parse(left.publishedAt) - Date.parse(right.publishedAt)
    return filters.sort === "oldest" ? dateOrder : -dateOrder
  })
}
