/* 单例 WebSocket 自动重连、心跳、事件派发 */
class SocketClient {
  constructor(url, options = {}) {
    this.url = url
    this.reconnectMax = options.reconnectMax != null ? options.reconnectMax : 5;
    this.reconnectGap  = options.reconnectGap  != null ? options.reconnectGap  : 3000;
    this.heartbeatGap  = options.heartbeatGap  != null ? options.heartbeatGap  : 5000;
    this.heartbeatMsg  = options.heartbeatMsg  != null ? options.heartbeatMsg  : JSON.stringify({ type: 'ping' });

    this.ws = null
    this.reconnectCount = 0
    this.heartbeatTimer = null
    this.reconnectTimer = null
    this.manualClose = false          // 区分人为关闭还是异常断开

    this.listeners = {}               // { event: [fn1, fn2] }
  }

  /* 单例：保证同一个实例 */
  static getInstance(url, opts) {
    if (!this._ins) this._ins = new SocketClient(url, opts)
    return this._ins
  }

  /* 连接 */
  connect() {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) return Promise.resolve()
    return new Promise((resolve, reject) => {
        console.log("this.url",this.url);
        
      this.ws = new WebSocket(this.url)
      this.ws.onopen = e => {
        this.manualClose = false
        this.reconnectCount = 0
        this.emit('open', e)
        this.startHeartbeat()
        resolve()
      }
      this.ws.onmessage = e => {
        this.emit('message', e.data)
      }
      this.ws.onerror = e => {
        this.emit('error', e)
        reject(e)
      }
      this.ws.onclose = e => {
        console.log('close code:', e.code, 'reason:', e.reason)
        this.stopHeartbeat()
        this.emit('close', e)
        if (!this.manualClose && this.reconnectCount < this.reconnectMax) {
          this.reconnectTimer = setTimeout(() => {
            this.reconnectCount++
            this.connect()
          }, this.reconnectGap)
        }
      }
    })
  }

  /* 发送（外部直接调用） */
  send(data) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const str = typeof data === 'object' ? JSON.stringify(data) : data
      this.ws.send(str)
      return true
    } else {
      console.warn('[Socket] 未连接，丢弃消息：', data)
      return false
    }
  }

  /* 关闭 */
  close() {
    this.manualClose = true
    clearTimeout(this.reconnectTimer)
    this.stopHeartbeat()
    this.ws && this.ws.close()
  }

  /* 事件订阅/取消 */
  on(event, fn) {
    (this.listeners[event] || (this.listeners[event] = [])).push(fn)
  }
  off(event, fn) {
    if (!this.listeners[event]) return
    const idx = this.listeners[event].indexOf(fn)
    idx > -1 && this.listeners[event].splice(idx, 1)
  }
  emit(event, ...args) {
    (this.listeners[event] || []).forEach(fn => fn(...args))
  }

  /* 心跳 */
  startHeartbeat() {
    this.stopHeartbeat()
    this.heartbeatTimer = setInterval(() => this.send(this.heartbeatMsg), this.heartbeatGap)
  }
  stopHeartbeat() {
    clearInterval(this.heartbeatTimer)
    this.heartbeatTimer = null
  }
}

export default SocketClient