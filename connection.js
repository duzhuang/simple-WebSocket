
const Fame = require('./frame');

/**
 * 负责 WebSocket 帧的收发
 */
class WebSocketConnection {
    
    /**
     * 构造函数
     * @param {net.Socket} socket - 与客户端连接的Socket对象
     */
    constructor(socket) {
        this.socket = socket;
        this.socket.on('data', (buffer) => {
            const msg = Fame.decode(buffer);
            console.log("收到消息:", msg);

            if(this.onMessageHandler){
                this.onMessageHandler(msg);
            }
        });
    }

    
    onMessage(handler){
        this.onMessageHandler = handler;
    }


    send(data){
        const frame = Fame.encode(data);
        this.socket.write(frame);
    }
    
}

module.exports = WebSocketConnection;