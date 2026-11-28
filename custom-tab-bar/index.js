Component({
  data: {
    selected: 0,
    list: [
      { pagePath: '/pages/today/today', text: '今日' },
      { pagePath: '/pages/english/index/index', text: '英语' },
      { pagePath: '/pages/news/index/index', text: '资讯' },
      { pagePath: '/pages/tips/index/index', text: '技巧' }
    ]
  },
  methods: {
    switchTab(e) {
      const index = e.currentTarget.dataset.index
      const url = this.data.list[index].pagePath
      wx.switchTab({ url: url })
    }
  }
})
