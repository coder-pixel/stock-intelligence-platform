"use client"

import { useMemo, useState } from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { IntelligenceFeed } from "@/components/dashboard/intelligence-feed"
import { IllustrativeAlert } from "@/components/layout/illustrative-alert"
import type { IntelligenceCategory, IntelligenceItem, RelationshipTag, SourceType, Stock } from "@/types/domain"

interface IntelligenceWorkspaceProps {
  items: IntelligenceItem[]
  stocks: Stock[]
}

export function IntelligenceWorkspace({ items, stocks }: IntelligenceWorkspaceProps) {
  const [category, setCategory] = useState("all")
  const [relationship, setRelationship] = useState("all")
  const [source, setSource] = useState("all")
  const categories = useMemo(() => Array.from(new Set(items.map((item) => item.category))), [items])
  const relationships = useMemo(() => Array.from(new Set(items.map((item) => item.relationship))), [items])
  const filtered = useMemo(() => items.filter((item) =>
    (category === "all" || item.category === category) &&
    (relationship === "all" || item.relationship === relationship) &&
    (source === "all" || item.sourceType === source)
  ), [category, items, relationship, source])
  const filtersActive = category !== "all" || relationship !== "all" || source !== "all"

  function resetFilters() {
    setCategory("all")
    setRelationship("all")
    setSource("all")
  }

  return (
    <div className="flex flex-col gap-6">
      <div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Signal, with context</p><h1 className="text-[27px] font-semibold tracking-[-0.04em] text-foreground sm:text-[32px]">Market intelligence</h1><p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted-foreground">Review company updates in one feed. Filter by source type, content category or why an item relates to a company.</p></div>
      <IllustrativeAlert title="Illustrative items only">These are sample summaries, not actual company announcements. Original-source links are intentionally omitted from this mock dataset.</IllustrativeAlert>
      <section className="rounded-xl border border-border/80 bg-card p-4 sm:p-5" aria-label="Filter intelligence updates">
        <div className="mb-3 flex items-center justify-between gap-3"><p className="text-xs font-semibold text-foreground">Filter updates</p><Button variant="ghost" size="sm" disabled={!filtersActive} onClick={resetFilters}><RotateCcw data-icon="inline-start" aria-hidden="true" />Clear filters</Button></div>
        <FieldGroup className="gap-3 sm:grid sm:grid-cols-3">
          <Field><FieldLabel htmlFor="intelligence-category">Content category</FieldLabel><select id="intelligence-category" value={category} onChange={(event) => setCategory(event.target.value as IntelligenceCategory | "all")} className="h-9 rounded-md border border-input bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="all">All categories</option>{categories.map((value) => <option key={value} value={value}>{value}</option>)}</select></Field>
          <Field><FieldLabel htmlFor="intelligence-relationship">Company relationship</FieldLabel><select id="intelligence-relationship" value={relationship} onChange={(event) => setRelationship(event.target.value as RelationshipTag | "all")} className="h-9 rounded-md border border-input bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="all">All relationships</option>{relationships.map((value) => <option key={value} value={value}>{value}</option>)}</select></Field>
          <Field><FieldLabel htmlFor="intelligence-source">Source type</FieldLabel><select id="intelligence-source" value={source} onChange={(event) => setSource(event.target.value as SourceType | "all")} className="h-9 rounded-md border border-input bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="all">All source types</option><option value="official">Official / primary</option><option value="media">Secondary / media</option></select></Field>
        </FieldGroup>
      </section>
      <p className="-mb-3 text-[11px] text-muted-foreground" aria-live="polite">Showing {filtered.length} of {items.length} sample updates. Primary source examples are prioritized.</p>
      <IntelligenceFeed items={filtered} stocks={stocks} limit={filtered.length} showAllLink={false} />
    </div>
  )
}
