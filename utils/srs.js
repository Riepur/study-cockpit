/**
 * 简化版间隔重复算法（Leitner + ease 调整）
 * 三个档位：known(认识) / fuzzy(模糊) / unknown(不认识)
 */

const DAY = 24 * 60 * 60 * 1000
// stage 0..6 对应的基础间隔（天），0 表示当天再练一次
const BASE = [0, 1, 2, 4, 7, 15, 30]

function createProgress(wordId) {
  return {
    wordId: wordId,
    stage: 0,
    ease: 2.5,
    interval: 0,
    dueAt: Date.now(),
    lastReviewedAt: 0,
    reviewCount: 0,
    wrongCount: 0,
    state: 'new', // new | learning | reviewing | mastered
    favorited: false,
    inWrongBook: false
  }
}

function review(progress, grade) {
  const p = Object.assign({}, progress)
  let stage = typeof p.stage === 'number' ? p.stage : 0
  let ease = typeof p.ease === 'number' ? p.ease : 2.5

  if (grade === 'known') {
    stage = Math.min(stage + 1, 6)
    ease = Math.min(2.8, ease + 0.1)
  } else if (grade === 'fuzzy') {
    ease = Math.max(1.3, ease - 0.15)
  } else {
    stage = Math.max(0, stage - 1)
    ease = Math.max(1.3, ease - 0.3)
    p.wrongCount = (p.wrongCount || 0) + 1
    p.inWrongBook = true
  }

  let interval = BASE[stage] === 0 ? 0 : Math.round(BASE[stage] * (ease / 2.5))
  interval = Math.min(60, interval)

  const now = Date.now()
  p.stage = stage
  p.ease = ease
  p.interval = interval
  p.dueAt = interval === 0 ? now + 10 * 60 * 1000 : now + interval * DAY
  p.lastReviewedAt = now
  p.reviewCount = (p.reviewCount || 0) + 1
  p.state = stage >= 6 ? 'mastered' : stage === 0 ? 'learning' : 'reviewing'
  return p
}

function stateText(progress) {
  if (!progress || !progress.reviewCount) return '未学'
  if (progress.state === 'mastered') return '已掌握'
  if (progress.state === 'learning') return '学习中'
  return '复习中'
}

function stateClass(progress) {
  if (!progress || !progress.reviewCount) return 'st-new'
  if (progress.state === 'mastered') return 'st-mastered'
  if (progress.state === 'learning') return 'st-learning'
  return 'st-reviewing'
}

module.exports = {
  createProgress: createProgress,
  review: review,
  stateText: stateText,
  stateClass: stateClass
}
