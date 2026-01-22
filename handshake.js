const crypto = require('crypto');
const WebSocketConnection = require('./connection');
class WebSocketHandshake {

    /**
     * 判断请求是否为WebSocket请求
     * @param {http.IncomingMessage} req - HTTP请求对象
     * @returns {boolean} - 如果是WebSocket请求则返回true，否则返回false
     */
    static isWebSocket(req) {
        return req.headers['upgrade'] === 'websocket';
    }

    /**
     * 升级HTTP连接为WebSocket连接
     * @param {http.IncomingMessage} req - HTTP请求对象
     * @param {net.Socket} socket - 与客户端连接的Socket对象
     * @param {function} onConnection - 连接成功后的回调函数，参数为WebSocketConnection对象
     */
    static upgrade(req, socket, onConnection) {
        const key = req.headers['sec-websocket-key'];
        const acceptKey = crypto.createHash('sha1')
            .update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
            .digest('base64');
        
        const responseHeaders = [
            'HTTP/1.1 101 Switching Protocols',
            'Upgrade: websocket',
            'Connection: Upgrade',
            `Sec-WebSocket-Accept: ${acceptKey}`,
            '\r\n'
        ];

        socket.write(responseHeaders.join('\r\n'));

        const wsConn = new WebSocketConnection(socket);
        onConnection(wsConn);
    }


}

module.exports = WebSocketHandshake;