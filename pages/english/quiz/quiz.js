const store = require('../../../utils/store')

const QUESTION_COUNT = 8

Page({
  data: {
    questions: [],
    index: 0,
    current: null,
    options: [],
    answered: false,
    score: 0,
    finished: false,
    empty: false
  },

  onLoad(query) {
    const bank = query.bank || 'cet4'
    const all = store.getAllWords().filter(function (w) {
      // 没有释义的词没法出选择题，先排除
      return w.domain === bank && w.meaning
    })
    const learned = store.getLearnedWords(all)
    const pool = learned.length >= 4 ? learned : all

    if (pool.length < 4) {
      this.setData({ empty: true })
      return
    }

    const questions = buildQuestions(pool, bank)
    this.setData({ questions: questions, empty: questions.length === 0 })
    this.show(0)
  },

  show(i) {
    if (i >= this.data.questions.length) {
      this.setData({ finished: true })
      return
    }
    const q = this.data.questions[i]
    const labels = ['A', 'B', 'C', 'D']
    this.setData({
      index: i,
      current: q,
      options: q.options.map(function (text, idx) {
        return { text: text, label: labels[idx], cls: '' }
      }),
      answered: false
    })
  },

  pick(e) {
    if (this.data.answered) return
    const picked = Number(e.currentTarget.dataset.index)
    const q = this.data.current
    const options = this.data.options.map(function (o, i) {
      return {
        text: o.text,
        label: o.label,
        cls: i === q.correctIndex ? 'right' : i === picked ? 'wrong' : ''
      }
    })
    this.setData({
      options: options,
      answered: true,
      score: this.data.score + (picked === q.correctIndex ? 1 : 0)
    })
    store.recordQuiz(picked === q.correctIndex)
  },

  next() {
    this.show(this.data.index + 1)
  },

  back() {
    wx.navigateBack({
      fail() {
        wx.switchTab({ url: '/pages/english/index/index' })
      }
    })
  }
})

function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const t = a[i]
    a[i] = a[j]
    a[j] = t
  }
  return a
}

function buildQuestions(pool, bank) {
  const picked = shuffle(pool).slice(0, QUESTION_COUNT)
  return picked.map(function (word) {
    const others = shuffle(pool.filter(function (w) {
      return w.id !== word.id
    })).slice(0, 3)

    const options = shuffle([word.meaning].concat(others.map(function (w) {
      return w.meaning
    })))

    return {
      word: word.word,
      phonetic: word.phonetic,
      domain: bank,
      options: options,
      correctIndex: options.indexOf(word.meaning)
    }
  })
}
