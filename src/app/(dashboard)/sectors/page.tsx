import { Layers3 } from "lucide-react"
import { FeatureScaffold } from "@/components/layout/feature-scaffold"

export const metadata = { title: "Sector insights" }

export default function SectorsPage() {
  return <FeatureScaffold title="Sector insights" eyebrow="Understand the wider picture" description="Explore how sector developments connect to the companies and themes you follow." icon={Layers3} capabilities={["Browse industry and sector context", "See the companies represented in your research", "Follow themes across your watchlists"]} nextStep="Sector coverage is a scaffold until connected to a licensed, current market data source." />
}
