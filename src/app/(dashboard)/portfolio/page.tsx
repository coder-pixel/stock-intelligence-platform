import { BriefcaseBusiness } from "lucide-react"
import { FeatureScaffold } from "@/components/layout/feature-scaffold"

export const metadata = { title: "My portfolio" }

export default function PortfolioPage() {
  return <FeatureScaffold title="Portfolio workspace" eyebrow="Your holdings, in context" description="A private place to organize holdings and see their relationship to the research on your watchlists." icon={BriefcaseBusiness} capabilities={["Record positions and your own notes", "Group holdings by thesis or sector", "Review upcoming company events"]} nextStep="Portfolio values and holdings are intentionally not fabricated in this demo. Add a real data source before building valuation features." />
}
