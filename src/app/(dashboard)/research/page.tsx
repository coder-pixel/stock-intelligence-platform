import { SavedResearchWorkspace } from "@/components/dashboard/saved-research-workspace"
import { getIntelligenceItems } from "@/services"

export const metadata = { title: "Saved research" }

export default async function ResearchPage() {
  const items = await getIntelligenceItems()
  return <SavedResearchWorkspace items={items} />
}
