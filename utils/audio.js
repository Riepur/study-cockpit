// 口语朗读：用在线语音合成播放英文句子
let ctx = null

function ensure() {
  if (ctx) return ctx
  ctx = wx.createInnerAudioContext()
  ctx.onError(function (err) {
    console.warn('tts error', err)
    wx.showToast({ title: '语音加载失败，检查网络', icon: 'none' })
  })
  return ctx
}

function play(text, accent) {
  const audio = ensure()
  audio.stop()
  // accent: 1 英音 / 2 美音
  audio.src = 'https://dict.youdao.com/dictvoice?audio=' +
    encodeURIComponent(text) + '&type=' + (accent === 1 ? 1 : 2)
  audio.play()
}

function stop() {
  if (ctx) ctx.stop()
}

module.exports = { play: play, stop: stop }
