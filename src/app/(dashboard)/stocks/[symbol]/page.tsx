import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { StockProfile } from "@/components/dashboard/stock-profile"
import { getCompanyIntelligence, getStockByIdentifier } from "@/services"

interface StockPageProps {
  params: Promise<{ symbol: string }>
}

export async function generateMetadata({ params }: StockPageProps): Promise<Metadata> {
  const { symbol } = await params
  const stock = await getStockByIdentifier(decodeURIComponent(symbol))
  return { title: stock ? `${stock.name} · Stock research` : "Company not found" }
}

export default async function StockPage({ params }: StockPageProps) {
  const { symbol } = await params
  const stock = await getStockByIdentifier(decodeURIComponent(symbol))
  if (!stock) notFound()
  const intelligence = await getCompanyIntelligence(stock.id)
  return <StockProfile stock={stock} intelligence={intelligence} />
}
