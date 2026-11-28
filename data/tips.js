/**
 * 剪辑技巧卡片
 * 每张卡：场景 -> 操作步骤 -> 快捷键 -> 练习任务 -> 参考链接
 */
const tips = [
  {
    id: 't1',
    title: '口播节奏太拖，平均句尾停顿',
    tag: '节奏',
    level: 2,
    lesson: [
      '基础：节奏问题八成来自停顿。先把每一句前后的气口剪干净，片子会立刻快一截。',
      '进阶：用 J-cut 让声音先入、画面后到，观众感觉不到剪辑点，只觉得流畅。'
    ],
    video: { title: '影视飓风 · 口播节奏剪辑', url: 'https://search.bilibili.com/all?keyword=影视飓风+口播节奏剪辑' },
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
    level: 2,
    lesson: [
      '基础：先别碰转场特效。90% 的衔接靠「同方向运动 + 切点对齐」就够了。',
      '进阶：动作匹配、视线匹配、声音先入，这三种足够覆盖大多数场景。'
    ],
    video: { title: '影视飓风 · 剪辑转场技巧', url: 'https://search.bilibili.com/all?keyword=影视飓风+剪辑转场技巧' },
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
    level: 3,
    lesson: [
      '基础：画面「灰」多半是对比度不够，不是饱和度不够。先调对比度和黑位。',
      '进阶：用示波器看肤色线，别凭感觉拉饱和度；一版调色尽量在一个软件里做完。'
    ],
    videos: [
      { title: '影视飓风 · 一小时上手达芬奇 第九集：调色面板', url: 'https://www.bilibili.com/video/BV1Bv411i7K4' },
      { title: '影视飓风 · 剪辑调色入门（B站搜索）', url: 'https://search.bilibili.com/all?keyword=影视飓风+剪辑调色入门' }
    ],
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
    level: 2,
    lesson: [
      '基础：人声先统一到 -6dB 峰值，再谈降噪和混响。顺序反了会越调越糟。',
      '进阶：看 LUFS 判断整体响度，别只盯着波形，不同设备听感才一致。'
    ],
    video: { title: '影视飓风 · 剪辑音频响度', url: 'https://search.bilibili.com/all?keyword=影视飓风+剪辑音频响度' },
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
    level: 3,
    lesson: [
      '基础：先有音乐再剪画面，鼓点就是免费的时间刻度，比凭感觉切准得多。',
      '进阶：把最强镜头放在副歌第一拍，其余按 2-3 秒一格分配，情绪才有起伏。'
    ],
    video: { title: '影视飓风 · 卡点剪辑教程', url: 'https://search.bilibili.com/all?keyword=影视飓风+卡点剪辑教程' },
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
    level: 1,
    lesson: [
      '基础：先自动识别生成，再整条轨道平移对齐第一句，后面的偏移会跟着一起走。',
      '进阶：单行不超过 12 个字、断句位置统一，比换字体更影响观感。'
    ],
    video: { title: '影视飓风 · 自动字幕剪辑', url: 'https://search.bilibili.com/all?keyword=影视飓风+自动字幕剪辑' },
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
    level: 1,
    lesson: [
      '基础：先搞懂分辨率、帧率、码率三个参数，平台要什么就导什么。',
      '进阶：同一条片按平台各导一版；上传前用手机看一遍，别只看电脑。'
    ],
    video: { title: '影视飓风 · 视频导出参数', url: 'https://search.bilibili.com/all?keyword=影视飓风+视频导出参数' },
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
    level: 1,
    lesson: [
      '基础：固定的文件夹结构和命名规则，比任何剪辑技巧都省时间。',
      '进阶：导入时按「景别 + 内容」打标签，找镜头从翻列表变成点标签。'
    ],
    videos: [
      { title: '影视飓风 · 一小时上手达芬奇 第一集：入门简介', url: 'https://www.bilibili.com/video/BV1dE411x79b' },
      { title: '影视飓风 · 剪辑素材管理（B站搜索）', url: 'https://search.bilibili.com/all?keyword=影视飓风+剪辑素材管理' }
    ],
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
  },
  {
    id: 't9',
    title: '画面没重点，观众不知道看哪',
    tag: '拍摄',
    level: 1,
    lesson: [
      '基础：先确定一个主体，把它放在三分线或正中央，其余元素主动让位。',
      '进阶：用前景和纵深做层次，前后景分明，画面自然有空间感。'
    ],
    video: { title: '影视飓风 · 构图', url: 'https://search.bilibili.com/all?keyword=影视飓风+构图' },
    scene: '随手拍的素材，主体和背景糊在一起。',
    steps: [
      '开拍前问自己：观众第一眼该看什么',
      '主体放在三分线交点，或对称构图放正中',
      '删掉画面里抢注意力的杂物'
    ],
    shortcuts: [
      { key: '九宫格', desc: '相机里打开网格线辅助' },
      { key: '1/50', desc: '快门设为帧率的两倍，运动更自然' }
    ],
    practice: '同一场景拍三版：居中、三分、带前景，对比哪版最抓人。',
    refUrl: 'https://example.com/tips/composition'
  },
  {
    id: 't10',
    title: '户外录音全是风噪和环境声',
    tag: '音频',
    level: 1,
    lesson: [
      '基础：先解决距离，麦克风离嘴 20cm 比任何降噪插件都有效。',
      '进阶：室外加防风毛衣，再补录一条环境底噪，后期降噪才不会发闷。'
    ],
    video: { title: '影视飓风 · 录音', url: 'https://search.bilibili.com/all?keyword=影视飓风+录音' },
    scene: '户外拍口播，回放发现风声比人声还大。',
    steps: [
      '领夹麦别夹在衣领摩擦处，往上贴到胸口',
      '室外必须套防风毛衣，别省这一步',
      '录 10 秒纯净环境音，后期铺底补空间感'
    ],
    shortcuts: [
      { key: 'Ctrl+Shift+D', desc: '拆分音频单独处理' },
      { key: '-6dB', desc: '人声峰值参考值' }
    ],
    practice: '同一段话室内室外各录一条，都调到听不出区别。',
    refUrl: 'https://example.com/tips/audio-record'
  },
  {
    id: 't11',
    title: '字幕和标题太小，手机上看不清',
    tag: '包装',
    level: 1,
    lesson: [
      '基础：竖屏字幕字号至少 40px，一屏不超过两行。',
      '进阶：标题做成统一模板，位置固定，观众眼睛不用每次重新找。'
    ],
    video: { title: '影视飓风 · 字幕包装', url: 'https://search.bilibili.com/all?keyword=影视飓风+字幕包装' },
    scene: '电脑上看着正好，发到手机上字小得看不清。',
    steps: [
      '按手机屏幕尺寸预览，不要只看电脑',
      '字幕放在安全区，避开点赞评论的遮挡',
      '标题模板固定字号和位置，全套片子统一'
    ],
    shortcuts: [
      { key: 'Ctrl+T', desc: '新建文字层' },
      { key: 'Alt+拖动', desc: '复制文字样式到下一段' }
    ],
    practice: '把一条旧片子的字幕字号放大一档，手机上对比差别。',
    refUrl: 'https://example.com/tips/text-size'
  },
  {
    id: 't12',
    title: '窗边拍摄，人脸一片黑',
    tag: '拍摄',
    level: 2,
    lesson: [
      '基础：逆光时别先怪机器，先补光，白墙和白纸都能当反光板。',
      '进阶：想保留天空层次就拍 HDR 或多留一档宽容度，后期再压。'
    ],
    video: { title: '影视飓风 · 逆光', url: 'https://search.bilibili.com/all?keyword=影视飓风+逆光' },
    scene: '窗边拍人，脸暗得看不清表情。',
    steps: [
      '让人往窗边靠近，脸先受光',
      '没灯就用白纸或白墙做反光板补暗部',
      '曝光以人脸为准，天空过曝可以接受'
    ],
    shortcuts: [
      { key: '斑马纹', desc: '检查高光是否死白' },
      { key: '+1EV', desc: '逆光补偿的起步值' }
    ],
    practice: '同一个人顺光、逆光各拍一条，调成接近的曝光。',
    refUrl: 'https://example.com/tips/backlight'
  },
  {
    id: 't13',
    title: '口播剪完一卡一卡的，像在跳',
    tag: '剪辑',
    level: 2,
    lesson: [
      '基础：跳切不可怕，用同景别的 B-roll 盖住接缝就不跳了。',
      '进阶：接缝处做 2 帧叠化，或插入一个空镜，观众根本察觉不到。'
    ],
    video: { title: '影视飓风 · 跳切', url: 'https://search.bilibili.com/all?keyword=影视飓风+跳切' },
    scene: '删停顿之后，口播画面一跳一跳的。',
    steps: [
      '先标出所有接缝位置',
      '优先用同机位空镜或手部特写覆盖',
      '没有素材时做 2 帧叠化，不要拉长',
      '实在藏不住就补拍一条中景'
    ],
    shortcuts: [
      { key: 'Ctrl+K', desc: '在播放头切开片段' },
      { key: 'F', desc: '匹配帧，快速对齐同机位素材' }
    ],
    practice: '给 30 秒口播做 5 处跳切，全部用 B-roll 盖住。',
    refUrl: 'https://example.com/tips/jump-cut'
  },
  {
    id: 't14',
    title: '开头 3 秒留不住人',
    tag: '结构',
    level: 2,
    lesson: [
      '基础：把最反常识的一句话或最炸的画面放第一帧，别从自我介绍开始。',
      '进阶：前 3 秒抛一个钩子，第 15 秒才揭晓答案，观众才会看完。'
    ],
    video: { title: '影视飓风 · 开场设计', url: 'https://search.bilibili.com/all?keyword=影视飓风+开场' },
    scene: '视频开头是片头和寒暄，完播率很低。',
    steps: [
      '把结论或最强画面提到第一帧',
      '片头压缩到 2 秒以内，或直接去掉',
      '前 15 秒只留一个信息点，别塞太多'
    ],
    shortcuts: [
      { key: 'Home', desc: '回到序列开头快速检查' },
      { key: 'M', desc: '在钩子处打标记提醒节奏' }
    ],
    practice: '把一条旧视频的前 3 秒换掉，对比完播率。',
    refUrl: 'https://example.com/tips/hook'
  },
  {
    id: 't15',
    title: '竖屏素材发横屏平台，两边黑边',
    tag: '导出',
    level: 2,
    lesson: [
      '基础：横屏平台放竖屏，做「模糊背景 + 居中画面」也比硬拉变形好。',
      '进阶：拍摄时就录 4K，后期裁切才有余量，一稿素材能出两种画幅。'
    ],
    video: { title: '影视飓风 · 竖横屏', url: 'https://search.bilibili.com/all?keyword=影视飓风+竖屏' },
    scene: '手机竖拍的素材，放到横屏平台两边全黑。',
    steps: [
      '复制一层放大做模糊背景',
      '原画面等比居中，不要拉伸',
      '关键画面用 4K 素材裁切填满',
      '安全区留出上下文字的位置'
    ],
    shortcuts: [
      { key: 'Ctrl+D', desc: '复制图层做背景' },
      { key: '高斯模糊', desc: '背景放大后加轻模糊' }
    ],
    practice: '把一条竖屏视频改成横屏版，不出现黑边和变形。',
    refUrl: 'https://example.com/tips/vertical-to-horizontal'
  },
  {
    id: 't16',
    title: '调色后脸发黄发绿',
    tag: '调色',
    level: 3,
    lesson: [
      '基础：先把白平衡调准，肤色问题八成是色温偏了，不是饱和度过高。',
      '进阶：用肤色限定范围，只调人物不动背景；示波器看肤色线落点。'
    ],
    videos: [
      { title: '影视飓风 · 一小时上手达芬奇 第九集：调色面板', url: 'https://www.bilibili.com/video/BV1Bv411i7K4' },
      { title: '影视飓风 · 调色（B站搜索）', url: 'https://search.bilibili.com/all?keyword=影视飓风+调色' }
    ],
    scene: '整体色调好看，但人脸发黄发绿，像生病。',
    steps: [
      '先用白平衡或色温滑块把中性色拉回白',
      '再用 HSL 限定肤色范围单独微调',
      '最后统一整条片子的色温和对比'
    ],
    shortcuts: [
      { key: 'Ctrl+5', desc: '打开调色面板' },
      { key: 'Y', desc: '切换原片/调色对比' }
    ],
    practice: '找一段偏黄的素材，把肤色调回自然，同时保持背景风格。',
    refUrl: 'https://example.com/tips/skin-tone'
  },
  {
    id: 't17',
    title: '慢动作速度不均，变速很生硬',
    tag: '变速',
    level: 3,
    lesson: [
      '基础：不要整段加减速，只在动作的峰值前后做速度斜坡（speed ramp）。',
      '进阶：升格素材至少拍 60fps，变速后才有足够帧数，不然会卡顿。'
    ],
    video: { title: '影视飓风 · 变速', url: 'https://search.bilibili.com/all?keyword=影视飓风+变速' },
    scene: '整段素材直接拉到 50%，动作看起来又慢又假。',
    steps: [
      '找到动作最快的那一帧作为变速中心',
      '前后各留 6-8 帧做缓入缓出',
      '曲线用贝塞尔，不要用直线',
      '变速点对齐音乐重音'
    ],
    shortcuts: [
      { key: 'Ctrl+R', desc: '调整片段速度' },
      { key: 'Ctrl+B', desc: '在变速区间打关键帧' }
    ],
    practice: '用一段 60fps 素材做一个 3 秒的速度斜坡，最高速和最低速差 4 倍。',
    refUrl: 'https://example.com/tips/speed-ramp'
  },
  {
    id: 't18',
    title: '换场太突兀，转场特效又太假',
    tag: '转场',
    level: 3,
    lesson: [
      '基础：用画面里已有的形状做遮罩过渡，比任何插件转场都自然。',
      '进阶：前后两个镜头共用同一构图（门框、圆孔、天空），剪在一起观众看不出切点。'
    ],
    video: { title: '影视飓风 · 遮罩转场', url: 'https://search.bilibili.com/all?keyword=影视飓风+转场' },
    scene: '两个场景切换生硬，加转场又像 PPT。',
    steps: [
      '找前一个镜头里能「挡住画面」的物体',
      '在遮挡瞬间切到下一个镜头',
      '必要时用蒙版把两个画面拼在一起',
      '转场时长控制在 8 帧以内'
    ],
    shortcuts: [
      { key: 'Ctrl+D', desc: '加默认叠化做过渡底' },
      { key: '蒙版', desc: '用形状蒙版做遮罩衔接' }
    ],
    practice: '找两组有相似构图的镜头，做 3 个无缝切点。',
    refUrl: 'https://example.com/tips/mask-transition'
  },
  {
    id: 't19',
    title: '片子很干，没有现场感',
    tag: '音频',
    level: 2,
    lesson: [
      '基础：画面之外，声音决定「真实感」。环境音、脚步、开关门这些都要单独铺。',
      '进阶：关键动作加拟音（foley），冲击力比加音乐更直接。'
    ],
    video: { title: '影视飓风 · 音效设计', url: 'https://search.bilibili.com/all?keyword=影视飓风+音效' },
    scene: '画面没问题，但看起来像幻灯片。',
    steps: [
      '先铺一层环境底噪，别让声音「空」',
      '给每个动作配上对应音效，音量压低',
      '重点动作加低频，冲击感更强',
      '音乐留出人声频段，别糊在一起'
    ],
    shortcuts: [
      { key: 'Ctrl+Shift+D', desc: '拆分音频单独处理' },
      { key: 'Shift+D', desc: '音频淡入淡出' }
    ],
    practice: '给一段无声素材配齐全套音效，关掉画面只听声音检查。',
    refUrl: 'https://example.com/tips/sound-design'
  },
  {
    id: 't20',
    title: '讲解画面太单调，想加画中画',
    tag: '包装',
    level: 2,
    lesson: [
      '基础：画中画只放能证明观点的素材，别为了好看而塞。',
      '进阶：分屏时保持两侧色调一致、边框统一，画面才不乱。'
    ],
    video: { title: '影视飓风 · 画中画', url: 'https://search.bilibili.com/all?keyword=影视飓风+画中画' },
    scene: '全程怼脸讲，观众容易走神。',
    steps: [
      '主画面留出角落给画中画，别压脸',
      '画中画做圆角 + 轻描边，和主画面分层',
      '画中画出现时给 3 帧缩放动画',
      '同一段落里素材尺寸保持一致'
    ],
    shortcuts: [
      { key: 'Ctrl+D', desc: '复制图层做画中画' },
      { key: 'S', desc: '打开缩放参数' }
    ],
    practice: '在一段口播里插入 4 个画中画，全部用同一种样式。',
    refUrl: 'https://example.com/tips/pip'
  },
  {
    id: 't21',
    title: '套了 LUT 颜色全炸，皮肤也不对',
    tag: '调色',
    level: 3,
    lesson: [
      '基础：LUT 只是起点，套完还要手动压曝光和饱和度，不能直接出片。',
      '进阶：先做好一级校正再套 LUT；自建 LUT 用自己常用的机器拍一张灰卡。'
    ],
    video: { title: '影视飓风 · LUT', url: 'https://search.bilibili.com/all?keyword=影视飓风+LUT' },
    scene: '网上下的 LUT 一套，画面过饱和、肤色失真。',
    steps: [
      '先做一级校正：白平衡、曝光、对比',
      'LUT 强度调到 50%-70% 起',
      '套完再微调肤色和整体饱和',
      '整条片子用同一个 LUT 保证统一'
    ],
    shortcuts: [
      { key: 'Ctrl+5', desc: '打开调色面板' },
      { key: 'Y', desc: '对比原片效果' }
    ],
    practice: '同一个 LUT 套三段不同场景素材，调成观感一致。',
    refUrl: 'https://example.com/tips/lut'
  },
  {
    id: 't22',
    title: '多机位采访，切起来很费劲',
    tag: '剪辑',
    level: 3,
    lesson: [
      '基础：多机位靠时间码或音频波形同步，别手动对轨对到崩溃。',
      '进阶：切机位跟着说话节奏走，谁说话给谁，停顿再切回来。'
    ],
    video: { title: '影视飓风 · 多机位', url: 'https://search.bilibili.com/all?keyword=影视飓风+多机位' },
    scene: '两个机位拍采访，剪的时候来回找对应画面。',
    steps: [
      '所有机位按同一段音频同步',
      '建多机位序列，一个窗口看全部角度',
      '播放时按数字键实时切换机位',
      '切点避开说话开头，留半拍再切'
    ],
    shortcuts: [
      { key: 'Ctrl+Shift+K', desc: '打开多机位同步' },
      { key: '1-9', desc: '多机位实时切换' }
    ],
    practice: '用两个机位素材剪一条 1 分钟采访，平均每 8 秒切一次。',
    refUrl: 'https://example.com/tips/multicam'
  }
]

module.exports = tips
