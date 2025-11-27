

/**
 * 从 localStorage 安全读取并解析 JSON
 * @param {string} key
 * @param {*} fallback 解析失败或空值时的默认值
 * @returns {*} 解析后的对象或 fallback
 */
export function loadFromStorage(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch(e) {
    return fallback
  }
}

/**
 * 安全写入 JSON 到 localStorage
 * @param {string} key
 * @param {*} value
 */
export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.warn('[storage] write failed:', e)
  }
}