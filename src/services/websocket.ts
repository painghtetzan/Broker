// websocket.ts
import { Decoder } from '@msgpack/msgpack';
import { clientRequestType, PriceUpdate } from '../Types/type';
// no import from priceController, and no PriceController() call

const ws = new WebSocket(import.meta.env.VITE_WS_URL);
ws.binaryType = "arraybuffer";

const queue: { requestType: clientRequestType; ticker: string }[] = [];

let onPrice: ((d: PriceUpdate) => void) | null = null;
export function setPriceListener(cb: ((d: PriceUpdate) => void) | null) {
    onPrice = cb;
}

function send(type: clientRequestType, ticker: string) {
    ws.send(JSON.stringify({ type, ticker }));
}

ws.onmessage = (e) => {

    const response = new Decoder().decode(new Uint8Array(e.data)) as any
    if(response.type!=="price_update") return;
    const data = response as PriceUpdate;
    onPrice?.(data);
};

ws.onopen = () => {
    queue.forEach(q => send(q.requestType, q.ticker));
    queue.length = 0;
};

export function sendReqeust(type: clientRequestType, ticker: string) {
    if (ws.readyState === WebSocket.OPEN) {
        send(type, ticker);
    } else {
        queue.push({ requestType: type, ticker });
    }
}