import { OverviewContent } from "@/components/dashboard/overview-content"
import { getOverviewData } from "@/services"

export const metadata = { title: "Overview" }

export default async function OverviewPage() {
  const data = await getOverviewData()
  return <OverviewContent data={data} />
}
