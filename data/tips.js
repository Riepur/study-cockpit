/**
 * 剪辑技巧卡片
 * 每张卡：场景 -> 操作步骤 -> 快捷键 -> 练习任务 -> 参考链接
 */
const tips = [
  {
    id: 't1',
    title: '口播节奏太拖，平均句尾停顿',
    tag: '节奏',
    scene: '人物口播整体偏拖，观众三秒就划走。',
    steps: [
      '粗剪：删掉每一句前后的长停顿和语气词',
      '精剪：在说话人换气处做 J-cut，保留上一句环境声',
      '把最短镜头压到 1.2 秒以内，制造节奏感'
    ],
    shortcuts: [
      { key: 'Space', desc: '播放 / 暂停' },
      { key: 'W', desc: '波纹删除，后续片段自动前移' },
      { key: 'Q', desc: '波纹修剪入点' }
    ],
    practice: '用 30 秒素材剪出 3 个明显的节奏点。',
    refUrl: 'https://example.com/tips/pacing'
  },
  {
    id: 't2',
    title: '转场生硬，硬切后画面跳',
    tag: '转场',
    scene: '两个镜头机位差太多，直接硬切会「跳」。',
    steps: [
      '找两个镜头里同方向的运动（都向右 / 都向下）',
      '把运动的中点对齐成切点',
      '必要时加 2 帧叠化过渡，不要用花哨转场'
    ],
    shortcuts: [
      { key: 'Ctrl+D', desc: '应用默认转场' },
      { key: 'Shift+D', desc: '音频淡化' }
    ],
    practice: '找 3 组不同机位素材，各做一个同向运动匹配切。',
    refUrl: 'https://example.com/tips/match-cut'
  },
  {
    id: 't3',
    title: '画面发灰，像蒙了一层雾',
    tag: '调色',
    scene: '手机直出素材对比度低，色彩不抓人。',
    steps: [
      '先加对比度到 +10 左右，把黑位压下去',
      '再动饱和度，最后才碰色温',
      '加一点点锐化（不超过 15）'
    ],
    shortcuts: [
      { key: 'Ctrl+5', desc: '打开 Lumetri 颜色面板' },
      { key: 'Alt+拖动', desc: '复制效果到相邻片段' }
    ],
    practice: '同一段素材存三版：原片 / 只调对比 / 对比+饱和，对比效果。',
    refUrl: 'https://example.com/tips/color-basic'
  },
  {
    id: 't4',
    title: '声音忽大忽小，听感很累',
    tag: '音频',
    scene: '不同场景录的音频电平差异大。',
    steps: [
      '给每条人声加统一增益，峰值压到 -6dB',
      '人声整体响度拉到 -14 LUFS 左右',
      '音乐降到 -24dB 当垫底'
    ],
    shortcuts: [
      { key: 'G', desc: '打开音频增益' },
      { key: 'Ctrl+Shift+A', desc: '选中该轨道全部片段' }
    ],
    practice: '把 3 段不同设备的录音调成听起来一样大。',
    refUrl: 'https://example.com/tips/audio-leveling'
  },
  {
    id: 't5',
    title: '找不到重点，整条片子很平',
    tag: '结构',
    scene: '素材一多就变成流水账，没有高潮。',
    steps: [
      '先铺音乐，在鼓点处打标记',
      '把最强的一个镜头放到副歌第一拍',
      '其余镜头按 2-3 秒一格对齐标记'
    ],
    shortcuts: [
      { key: 'M', desc: '添加序列标记' },
      { key: 'S', desc: '吸附开关，方便卡点' }
    ],
    practice: '用一首 30 秒音乐卡出 8 个点。',
    refUrl: 'https://example.com/tips/beat-editing'
  },
  {
    id: 't6',
    title: '字幕总是对不齐嘴型',
    tag: '字幕',
    scene: '自动字幕时间轴整体偏移。',
    steps: [
      '先用自动识别生成，不要手打',
      '整条轨道整体平移，对齐第一句',
      '逐句微调，单句不超过 12 个字'
    ],
    shortcuts: [
      { key: 'Ctrl+Shift+S', desc: '打开字幕面板' },
      { key: '左右方向键', desc: '逐帧移动' }
    ],
    practice: '给一段 1 分钟口播做全字幕，误差控制在 2 帧内。',
    refUrl: 'https://example.com/tips/subtitles'
  },
  {
    id: 't7',
    title: '导出文件太大，上传要等很久',
    tag: '导出',
    scene: '成片 3 分钟导出 800MB，平台上传慢。',
    steps: [
      'H.264 + MP4 容器，兼容性最好',
      '1080p 30fps 码率给到 8-10 Mbps 就够',
      '音频 AAC 128kbps'
    ],
    shortcuts: [
      { key: 'Ctrl+M', desc: '打开导出设置' }
    ],
    practice: '同一段成片导两版（10Mbps / 4Mbps），对比肉眼差异。',
    refUrl: 'https://example.com/tips/export-settings'
  },
  {
    id: 't8',
    title: '素材太多，找镜头要翻半天',
    tag: '工程管理',
    scene: '一个项目 200 条素材，剪辑时找不到想要的。',
    steps: [
      '建文件夹：A-roll / B-roll / 音频 / 导出',
      '素材重命名：场景_日期_序号',
      '导入后先打标签，再开始剪'
    ],
    shortcuts: [
      { key: 'Ctrl+F', desc: '素材面板搜索' },
      { key: 'Shift+F', desc: '在项目中查找素材' }
    ],
    practice: '把最近一个项目的素材按规范重命名并打标签。',
    refUrl: 'https://example.com/tips/organize-footage'
  }
]

module.exports = tips
