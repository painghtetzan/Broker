// priceController.ts
import { useEffect, useState } from "react"
import { sendReqeust, setPriceListener } from "@/services/websocket"
import { PriceUpdate } from "../Types/type"


let watchlist = ['AAPL', 'NVDA', 'BTC', 'ETH']
export function PriceController() {
    
    const [subscribedTicker, setSubscribedTicker] = useState<string[]>(watchlist)
    
    const [priceMap, setPriceMap] = useState<Record<string, PriceUpdate>>({})

    useEffect(() => {
        setPriceListener(data =>
            setPriceMap(prev => ({ ...prev, [data.ticker]: data }))
        )
        return () => setPriceListener(null)
    }, [])

    useEffect(() => {
        subscribedTicker.forEach(t => sendReqeust("subscribe", t))
    }, [subscribedTicker])


    const prices = subscribedTicker
        .map(t => priceMap[t])
        .filter((p): p is PriceUpdate => p !== undefined)
  
    return { subscribedTicker, setSubscribedTicker, watchlist, prices }
}

export function changeWatchList(ticker:string){
    if(watchlist.includes(ticker)){
       watchlist = watchlist.filter((t)=>t!=ticker)
    }else{
       watchlist =[...watchlist,ticker.toUpperCase()]
    }
}