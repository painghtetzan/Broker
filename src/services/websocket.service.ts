// type MessageHandler = (data: any) => void;

// export class WebSocketService {
//     private socket: WebSocket | null = null;
//     private url: string;
//     private reconnectAttempts = 0;
//     private maxReconnectAttempts = 10;
//     private reconnectInterval = 1000; // Start with 1 second
//     private listeners: Map<string, MessageHandler[]> = new Map();
//     private isManuallyClosed = false;

//     constructor(url: string) {
//         this.url = url; // Use environment variable if available
//     }

//     /**
//      * Establish the WebSocket connection
//      */
//     public connect(): void {
//         if (this.socket && (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING)) {
//             console.warn('WebSocket is already connected or connecting. Relax.');
//             return;
//         }

//         this.isManuallyClosed = false;
//         console.log(`Connecting to WebSocket at ${this.url}...`);
//         this.socket = new WebSocket(this.url);

//         this.socket.onopen = (event) => {
//             console.log('WebSocket connection established. Try not to break it.');
//             this.reconnectAttempts = 0; // Reset backoff on success
//             this.reconnectInterval = 1000;
//         };

//         this.socket.onmessage = (event) => {
//             try {
//                 const parsedData = JSON.parse(event.data);
//                 this.handleIncomingMessage(parsedData);
//             } catch (err) {
//                 console.error('Failed to parse incoming WebSocket payload as JSON:', event.data);
//             }
//         };

//         this.socket.onerror = (error) => {
//             console.error('WebSocket encountered an error:', error);
//         };

//         this.socket.onclose = (event) => {
//             console.warn(`WebSocket closed. Code: ${event.code}, Reason: ${event.reason || 'No reason provided'}`);
//             this.handleDisconnect();
//         };
//     }

//     /**
//      * Send data to the server (automatically serializes to JSON)
//      */
//     public send(action: string, payload: any): void {
//         if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
//             console.error('Cannot send message. WebSocket is not open. Are you trying to shout into a void?');
//             return;
//         }

//         const message = JSON.stringify({ action, ...payload });
//         this.socket.send(message);
//     }

//     /**
//      * Register a listener for a specific message type/topic
//      */
//     public on(type: string, callback: MessageHandler): void {
//         if (!this.listeners.has(type)) {
//             this.listeners.set(type, []);
//         }
//     this.listeners.get(type)!.push(callback);
//     }

//     /**
//      * Unregister a listener
//      */
//     public off(type: string, callback: MessageHandler): void {
//         const handlers = this.listeners.get(type);
//         if (!handlers) return;
        
//         const index = handlers.indexOf(callback);
//         if (index !== -1) {
//             handlers.splice(index, 1);
//         }
//     }

//     /**
//      * Gracefully close the connection
//      */
//     public disconnect(): void {
//         this.isManuallyClosed = true;
//         if (this.socket) {
//             this.socket.close(1000, 'Client closed connection intentionally.');
//             this.socket = null;
//         }
//         console.log('WebSocket disconnected manually.');
//     }

//     /**
//      * Route incoming messages to registered listeners based on a `type` field
//      */
//     private handleIncomingMessage(data: any): void {
//         // Assuming your backend sends messages with a `type` or `event` property
//         const messageType = data.type || data.event;
        
//         if (!messageType) {
//             console.warn('Received message without a type/event specifier:', data);
//             return;
//         }

//         const handlers = this.listeners.get(messageType);
//         if (handlers) {
//             handlers.forEach(callback => callback(data));
//         }
//     }

//     /**
//      * Handle unexpected drops with exponential backoff
//      */
//     private handleDisconnect(): void {
//         if (this.isManuallyClosed) return;

//         if (this.reconnectAttempts >= this.maxReconnectAttempts) {
//             console.error('Max WebSocket reconnection attempts reached. Giving up. Fix your network.');
//             return;
//         }

//         this.reconnectAttempts++;
//         console.log(`Reconnecting in ${this.reconnectInterval / 1000} seconds... (Attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`);

//         setTimeout(() => {
//             this.connect();
//         }, this.reconnectInterval);

//         // Exponential backoff: double the wait time next time, capped at 30 seconds
//         this.reconnectInterval = Math.min(this.reconnectInterval * 2, 30000);
//     }
// }