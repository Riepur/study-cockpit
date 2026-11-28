// 口语朗读：用在线语音合成播放英文句子
let ctx = null
let pendingPlay = false

function ensure() {
  if (ctx) return ctx
  // iOS 打开静音键时也能播放
  if (wx.setInnerAudioOption) {
    wx.setInnerAudioOption({ obeyMuteSwitch: false, mixWithOther: true })
  }
  ctx = wx.createInnerAudioContext()
  ctx.obeyMuteSwitch = false
  ctx.volume = 1
  // 部分机型设置 src 后立刻 play 无声，等音频可播放后再补一次
  ctx.onCanplay(function () {
    if (!pendingPlay) return
    pendingPlay = false
    if (ctx.paused) ctx.play()
  })
  ctx.onError(function (err) {
    pendingPlay = false
    console.warn('tts error', err)
    wx.showToast({ title: '语音加载失败，检查网络', icon: 'none' })
  })
  return ctx
}

function play(text, accent) {
  if (!text) return
  const audio = ensure()
  audio.stop()
  // accent: 1 英音 / 2 美音
  audio.src = 'https://dict.youdao.com/dictvoice?audio=' +
    encodeURIComponent(text) + '&type=' + (accent === 1 ? 1 : 2)
  pendingPlay = true
  audio.play()
}

function stop() {
  pendingPlay = false
  if (ctx) ctx.stop()
}

module.exports = { play: play, stop: stop }
