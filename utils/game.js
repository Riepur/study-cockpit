/**
 * 游戏化：经验 / 等级 / 段位 / 连击倍数 / 每日奖励 / 成就
 * 状态只存 { xp, dailyBonusDate, achievements }，其余统计从 store 里取。
 */
const store = require('./store')

const KEY = 'game_state'

// 单项任务对应的经验（展示用 + 实际行为加经验保持一致）
const TASK_REWARD = { word: 3, news: 5, tip: 5 }

const ACHIEVEMENTS = [
  { id: 'first_word', name: '初出茅庐', short: '初', cond: '学完第一个单词', metric: 'words', target: 1 },
  { id: 'words_100', name: '百词斩', short: '百', cond: '累计学过 100 词', metric: 'words', target: 100 },
  { id: 'words_1000', name: '千词达人', short: '千', cond: '累计学过 1000 词', metric: 'words', target: 1000 },
  { id: 'streak_7', name: '坚持一周', short: '周', cond: '连续学习 7 天', metric: 'streak', target: 7 },
  { id: 'streak_30', name: '月度自律', short: '月', cond: '连续学习 30 天', metric: 'streak', target: 30 },
  { id: 'news_50', name: '博览群书', short: '读', cond: '读过 50 篇资讯', metric: 'articles', target: 50 },
  { id: 'tips_20', name: '手艺人', short: '技', cond: '学过 20 个技巧', metric: 'tips', target: 20 },
  { id: 'spoken_30', name: '开口说', short: '说', cond: '学过 30 句口语', metric: 'spoken', target: 30 }
]

function readState() {
  let raw = null
  try {
    raw = wx.getStorageSync(KEY)
  } catch (e) {
    raw = null
  }
  const st = raw && typeof raw === 'object' ? raw : {}
  return {
    xp: typeof st.xp === 'number' && isFinite(st.xp) && st.xp > 0 ? Math.floor(st.xp) : 0,
    dailyBonusDate: typeof st.dailyBonusDate === 'string' ? st.dailyBonusDate : '',
    achievements: Array.isArray(st.achievements) ? st.achievements.slice() : []
  }
}

function writeState(st) {
  try {
    wx.setStorageSync(KEY, st)
  } catch (e) {
    // 存储失败时静默，避免中断交互
  }
}

/* ---------- 等级 / 段位 ---------- */

function getRank(level) {
  const lv = Number(level) || 1
  if (lv >= 20) return '钻石'
  if (lv >= 15) return '铂金'
  if (lv >= 10) return '黄金'
  if (lv >= 5) return '白银'
  return '青铜'
}

// 从第 n 级升到 n+1 级需要 100 + (n-1)*50 XP，逐级累积
function levelInfo(totalXp) {
  let rest = Math.max(0, Math.floor(Number(totalXp) || 0))
  let level = 1
  let need = 100
  while (rest >= need) {
    rest -= need
    level += 1
    need = 100 + (level - 1) * 50
  }
  const progress = need > 0 ? Math.round((rest / need) * 100) : 0
  return {
    level: level,
    current: rest,
    need: need,
    progress: Math.min(100, Math.max(0, progress)),
    rank: getRank(level)
  }
}

function getXp() {
  return readState().xp
}

function getLevel() {
  const xp = getXp()
  const info = levelInfo(xp)
  info.totalXp = xp
  return info
}

// 连续 1-2 天 x1，3-6 天 x1.2，7-13 天 x1.5，14 天以上 x2
function getStreakMultiplier(streak) {
  const s = Number(streak) || 0
  if (s >= 14) return 2
  if (s >= 7) return 1.5
  if (s >= 3) return 1.2
  return 1
}

/* ---------- 统计 ---------- */

function getStats() {
  let words = 0
  let articles = 0
  let tips = 0
  let spoken = 0
  let streak = 0

  try {
    words = store.getLearnedWords().length
  } catch (e) {
    words = 0
  }
  try {
    articles = store.getArticleState().read.length
  } catch (e) {
    articles = 0
  }
  try {
    const logs = store.getLogs()
    const seen = {}
    Object.keys(logs).forEach(function (k) {
      const list = (logs[k] && logs[k].tips) || []
      list.forEach(function (id) {
        seen[id] = true
      })
    })
    tips = Object.keys(seen).length
  } catch (e) {
    tips = 0
  }
  try {
    const log = store.getSpokenLog()
    const seen = {}
    Object.keys(log).forEach(function (k) {
      if (log[k]) seen[log[k]] = true
    })
    spoken = Object.keys(seen).length
  } catch (e) {
    spoken = 0
  }
  try {
    streak = store.getStreak()
  } catch (e) {
    streak = 0
  }

  return { words: words, articles: articles, tips: tips, spoken: spoken, streak: streak }
}

/* ---------- 成就 ---------- */

function isAchieved(def, stats) {
  const value = stats[def.metric]
  return typeof value === 'number' && value >= def.target
}

// 把已达成但没记录的成就写进 state，返回本次新解锁的成就
function syncAchievements(st, stats) {
  const data = stats || getStats()
  const unlocked = []
  ACHIEVEMENTS.forEach(function (def) {
    if (!isAchieved(def, data)) return
    if (st.achievements.indexOf(def.id) >= 0) return
    st.achievements.push(def.id)
    unlocked.push({ id: def.id, name: def.name, cond: def.cond, short: def.short })
  })
  return unlocked
}

function getAchievements() {
  const st = readState()
  const unlocked = syncAchievements(st)
  if (unlocked.length) writeState(st)
  return ACHIEVEMENTS.map(function (def) {
    return {
      id: def.id,
      name: def.name,
      short: def.short,
      cond: def.cond,
      unlocked: st.achievements.indexOf(def.id) >= 0
    }
  })
}

/* ---------- 经验 ---------- */

function addXp(n) {
  const amount = Math.max(0, Math.floor(Number(n) || 0))
  const st = readState()
  const before = levelInfo(st.xp).level

  st.xp += amount
  const after = levelInfo(st.xp)
  const unlocked = syncAchievements(st)
  writeState(st)

  let tip = ''
  if (unlocked.length) {
    tip = '成就解锁：' + unlocked.map(function (a) {
      return a.name
    }).join('、')
  } else if (after.level > before) {
    tip = '升级到 Lv.' + after.level
  }

  return {
    gained: amount,
    xp: st.xp,
    level: after.level,
    leveledUp: after.level > before,
    newAchievements: unlocked,
    tip: tip
  }
}

/* ---------- 每日任务奖励 ---------- */

function checkDailyBonus(streak) {
  const st = readState()
  const today = store.dateKey(new Date())
  const mult = getStreakMultiplier(streak)

  if (st.dailyBonusDate === today) {
    return { awarded: false, bonus: 0, multiplier: mult }
  }

  let completed = false
  try {
    completed = store.isCompleted(store.getLog())
  } catch (e) {
    completed = false
  }
  if (!completed) {
    return { awarded: false, bonus: 0, multiplier: mult }
  }

  const bonus = Math.round(20 * mult)
  st.xp += bonus
  st.dailyBonusDate = today
  const unlocked = syncAchievements(st)
  writeState(st)

  return {
    awarded: true,
    bonus: bonus,
    multiplier: mult,
    xp: st.xp,
    newAchievements: unlocked,
    tip: '每日任务奖励 +' + bonus + ' XP'
  }
}

module.exports = {
  TASK_REWARD: TASK_REWARD,
  getXp: getXp,
  getLevel: getLevel,
  getRank: getRank,
  getStreakMultiplier: getStreakMultiplier,
  getAchievements: getAchievements,
  getStats: getStats,
  addXp: addXp,
  checkDailyBonus: checkDailyBonus
}
