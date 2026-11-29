import { mockDataProvider } from "@/services/mock-provider"

const provider = mockDataProvider

export const getOverviewData = () => provider.getOverview()
export const getStocks = () => provider.getStocks()
export const getStockByIdentifier = (identifier: string) => provider.getStockByIdentifier(identifier)
export const getMarketIndices = () => provider.getMarketIndices()
export const getIntelligenceItems = () => provider.getIntelligenceItems()
export const getCompanyIntelligence = (companyId: string) => provider.getCompanyIntelligence(companyId)
export const getCorporateEvents = () => provider.getCorporateEvents()
export const getFundamentalSnapshots = () => provider.getFundamentalSnapshots()
export const getDefaultWatchlists = () => provider.getDefaultWatchlists()
export { filterIntelligenceItems, defaultIntelligenceFilters } from "@/services/intelligence"
export type { IntelligenceFilters } from "@/services/intelligence"
export { filterStockRecords, matchesStockQuery } from "@/services/search"
