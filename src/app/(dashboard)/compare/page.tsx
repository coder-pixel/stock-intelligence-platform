import { ChartNoAxesCombined } from "lucide-react"
import { FeatureScaffold } from "@/components/layout/feature-scaffold"

export const metadata = { title: "Compare stocks" }

export default function ComparePage() {
  return <FeatureScaffold title="Stock comparison" eyebrow="Compare with context" description="Bring company fundamentals and market context into one clear comparison workspace." icon={ChartNoAxesCombined} capabilities={["Select companies from your watchlists", "Review comparable company metrics side by side", "Save a comparison alongside your research"]} nextStep="Start with a focused peer group and the metrics that matter to your analysis." />
}
