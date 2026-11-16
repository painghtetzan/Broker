// import { WebSocketService } from "../services/websocket.service";

// // Define strict types matching your Rust ServerMessage enum
// export interface SubscribedPayload {
//     type: "subscribed";
//     ticker: string;
// }

// export interface UnsubscribedPayload {
//     type: "unsubscribed";
//     ticker: string;
// }

// export interface PriceUpdatePayload {
//     type: "price_update";
//     ticker: string;
//     price: number;
//     updated_at: number;
//     total_shares: number;
//     market_cap: number;
//     turnover: number;
//     turnover_rate: number;
//     all_time_high: number;
//     all_time_low: number;
// }

// export interface ErrorPayload {
//     type: "error";
//     code: string;
//     message: string;
// }

// export type ServerMessage = 
//     | SubscribedPayload 
//     | UnsubscribedPayload 
//     | PriceUpdatePayload 
//     | ErrorPayload;

// type EventCallback = (payload: any) => void;
// export class WebSocketRouter {
//     private wsService: WebSocketService;
//     private static instance: WebSocketRouter;

//     private constructor(wsService: WebSocketService) {
//         this.wsService = wsService;
//         this.setupGlobalRouting();
//     }

//     public static getInstance(wsService?: WebSocketService): WebSocketRouter {
//         if (!WebSocketRouter.instance) {
//             if (!wsService) throw new Error("WebSocketRouter requires a WebSocketService instance on initialization.");
//             WebSocketRouter.instance = new WebSocketRouter(wsService);
//         }
//         return WebSocketRouter.instance;
//     }

//     private setupGlobalRouting(): void {
//         // Only catch global system emergencies like backend errors here
//         this.wsService.on("error", (data) => {
//             console.error(`[WS Backend Error] Code: ${data.code} | Message: ${data.message}`);
//         });
//     }

//     public subscribe(type: string, callback: EventCallback): () => void {
//         this.wsService.on(type, callback);
//         return () => {
//             this.wsService.off(type, callback);
//         };
//     }

//     public sendAction(action: string, payload: any = {}): void {
//         this.wsService.send(action, payload);
//     }
// }