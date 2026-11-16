// import { useEffect, useState } from "react";
// import { WebSocketRouter } from "../routers/ws-router";

// export function useWebSocket<T = any>(responseType: string): { data: T | null; send: (action: string, payload?: any) => void } {
//     const [data, setData] = useState<T | null>(null);
//     const router = WebSocketRouter.getInstance();

//     useEffect(() => {
//         const unsubscribe = router.subscribe(responseType, (payload: T) => {
//             setData(payload);
//         });

//         return () => {
//             unsubscribe();
//         };
//     }, [responseType]);

//     return {
//         data,
//         send: (action: string, payload: any) => router.sendAction(action, payload),
//     };
// }