/**
 * 文件：server.js
 * 功能：创建一个简单的WebSocket服务器，并监听 upgrade 事件
 * 版本：1.0.0
 */

const http = require('http');
const WebSocketHandshake = require('./handshake');


const server = http.createServer();

server.on('upgrade', (req, socket, head) => {
    if(WebSocketHandshake.isWebSocket(req)){
        WebSocketHandshake.upgrade(req, socket, (wsConn) => {
            wsConn.onMessage((msg) => {
                console.log("收到消息:", msg);
                wsConn.send(msg);
            });
        });
    }else{
        socket.end('HTTP/1.1 400 Bad Request');
    }
});

server.listen(8082, () => {
    console.log('WebSocket服务器已启动，监听端口 8082');
});