import { Howl, Howler } from 'howler'
import dingMp3 from '@/constants/voice/ding.mp3'
import zhuotouMp3 from '@/constants/voice/zhuotou.mp3'
import addMoneyMp3 from '@/constants/voice/addMoney.mp3'

/* 音频清单 —— 按需补充 */
const manifest = {
  wargeBg: zhuotouMp3,
  betTip: dingMp3,
  addMoney:addMoneyMp3
//   success: 'audio/success.mp3'
}

/* 缓存池：key -> Howl 实例 */
const cache = {}

/* 统一创建 / 缓存 Howl 实例 */
function createSound(key) {
  if (cache[key]) return cache[key]

  const url = manifest[key]
  if (!url) {
    console.warn(`[Audio] 未知音频 key: ${key}`)
    return null
  }

  const sound = new Howl({
    src: [url],
    preload: true,          // 自动预加载
    volume: 0.6             // 默认音量
  })

  cache[key] = sound
  return sound
}

/* 预加载全部音频（可在应用初始化阶段调用） */
export function preloadAll() {
  Object.keys(manifest).forEach(createSound)
}

/* 播放（支持链式调用） */
export function play(key, options = {}) {
  const sound = createSound(key)
  if (!sound) return Promise.resolve()

  return new Promise(resolve => {
    /* 如果当前正在播放，先停止 */
    if (sound.playing()) sound.stop()

    /* 可选淡入 */
    if (options.fadeIn) {
      sound.volume(0)
      sound.play()
      sound.fade(0, options.volume || 1, options.fadeIn * 1000)
    } else {
      sound.volume(options.volume !== undefined ? options.volume : 0.6)
      sound.play()
    }

    /* 播放结束回调 */
    sound.once('end', () => resolve())
  })
}

/* 暂停 */
export function pause(key) {
  const sound = createSound(key)
  sound && sound.pause()
}

/* 停止 */
export function stop(key) {
  const sound = createSound(key)
  sound && sound.stop()
}

/* 淡出后停止 */
export function fadeOut(key, duration = 1) {
  const sound = createSound(key)
  if (!sound) return
  sound.fade(sound.volume(), 0, duration * 1000)
  sound.once('fade', () => sound.stop())
}

/* 全局静音 / 恢复 */
export function muteAll(muted = true) {
  Howler.mute(muted)
}

/* 统一音量调节 0-1 */
export function volumeAll(val) {
  Howler.volume(val)
}

/* 默认导出对象，方便 Vue 原型挂载 */
export default {
  preloadAll,
  play,
  pause,
  stop,
  fadeOut,
  muteAll,
  volumeAll
}