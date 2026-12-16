export  type clientRequestType = "subscribe" | "unsubscribe"

export type PriceUpdate = {
    type: "price_update"
    ticker: string
    name:string
    tickerType:string
    price: number
    change: number
    changePct: number
    updatedAt: number
    volume: number
    avgVolume: number | null
    marketCap: number | null
    turnover: number
    turnoverRate: number | null
    peRatio: number | null
    eps: number | null
    totalShares: number | null
    floatShares: number | null
    allTimeHigh: number
    allTimeLow: number
}