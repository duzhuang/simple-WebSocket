/**
 * 负责 WebSocket 帧的编码和解码
 */
class Fame{

    /**
     * 解码 WebSocket 帧
     * @param {Buffer} buffer - 包含 WebSocket 帧数据的缓冲区
     * @returns {Fame} - 解码后的 WebSocket 帧对象
     */
    static decode(buffer) {
        
        console.log("原始 Buffer:", buffer); 
        // 十六进制表示 
        console.log("十六进制:", buffer.toString('hex'));
        // 十进制数组 
        console.log("十进制数组:", Array.from(buffer)); 
        // 尝试 UTF-8 解码 
        console.log("UTF-8 解码:", buffer.toString('utf8'));       

        const isMasked = buffer[1] >> 7;
        console.log("是否掩码:", isMasked);
        const payloadLength = buffer[1] & 0x7f; 
        console.log("有效载荷长度:", payloadLength);
        const mask = buffer.slice(2, 6); 
        console.log("掩码:", mask);
        const data = buffer.slice(6, 6 + payloadLength); 
        console.log("掩码后的数据:", data);
        const unmasked = Buffer.alloc(payloadLength);
        for (let i = 0; i < payloadLength; i++) {
            unmasked[i] = data[i] ^ mask[i % 4];
        }

        console.log("解码后的消息:", unmasked.toString());

        return unmasked.toString();
    }

    /**
     * 编码 WebSocket 帧
     * @param {data} frame - WebSocket 帧对象
     * @returns {Buffer} - 编码后的 WebSocket 帧数据
     */
    static encode(data) {
        const payload = Buffer.from(data);
        const frame = [0x81, payload.length];
        return Buffer.concat([Buffer.from(frame), payload]);
    }

}  

module.exports = Fame;