// 商业获客中心 · V2.3 个人作品集唯一数据总清单（纯静态零运维，后期加歌加片仅改此文件）
// 严格第一人称、全部作品一人独立创作（零外援）、实测时长核验、零虚构、零敏感禁词
window.PORTFOLIO_DATA = {
  owner: {
    displayName: '张女士 · Vivian',
    badgeTitle: '独立 AI 导演 · 前企业技术总监 · 一人全链路内容与全栈工程交付',
    location: '中国 · 重庆（服务全国及海外远程合作）',
    phone: '17843604991',
    wechat: 'ZWW010623',
    email: '1137382076@qq.com',
    heroHeadline: '1 个人顶 1 支团队：影视大片 + 24h 自动系统一人交付。',
    heroLead:
      '你好，我是张女士（Vivian），曾任企业技术总监，全面负责公司全套 AI 内容体系与系统落地。你在这里看到的每一部 3 分钟漫剧正片、一镜一语分镜提示词、高奢商业大片与小程序、定制 APP 上线，以及 24 小时手机云端全自动运营系统与多模型工作台，全部由我一个人从零独立完成，没有任何人帮忙。',
    heroSubLead:
      '对老板来说，最烧钱的从来不是制作费，而是拍片、写代码、做数据运营分别找人、互相扯皮返工。我一人深度掌控全球主流大模型、影视生图引擎与前后端全栈工程——帮你省掉养整支团队的固定成本，直接交付能引流、能 24 小时自动运转、能真正变现的成品。',
  },

  // 本机离线克隆的 6 条主人真实语音（绝不用机械合成音）
  voices: {
    welcome: 'assets/v2/voice-welcome.m4a',
    drama: 'assets/v2/voice-drama.m4a',
    brand: 'assets/v2/voice-brand.m4a',
    tech: 'assets/v2/voice-tech.m4a',
    music: 'assets/v2/voice-music.m4a',
    contact: 'assets/v2/voice-contact.m4a',
  },

  // 顶部受众视角预设（支持 ?role=drama|brand|tech 直达链接）
  audiences: [
    {
      id: 'all',
      label: '全部实力',
      voice: 'welcome',
      spotlightSection: 'sec-craft',
      banner: '全部作品一人独立创作 · 影视审美与全栈闭环',
    },
    {
      id: 'drama',
      label: '漫剧与剧本',
      voice: 'drama',
      spotlightSection: 'sec-drama',
      banner: '制片 / 编剧专属视角 · 一镜一语分镜 × 工业化提示词 × 完整剧集',
    },
    {
      id: 'brand',
      label: '品牌与商家',
      voice: 'brand',
      spotlightSection: 'sec-brand',
      banner: '实体品牌专属视角 · 高奢商业大片 × 微信小程序私域闭环',
    },
    {
      id: 'tech',
      label: '系统与 APP',
      voice: 'tech',
      spotlightSection: 'sec-tech',
      banner: '企业定制专属视角 · 前后端全控 × 定制 APP 上线 × 多模型工作台',
    },
  ],

  // 4 项直击老板决策痛点的硬实力信任锚点（字数精准控行，零孤字换行）
  trustAnchors: [
    {
      value: '1 人 = 整队',
      label: '全部独立交付 · 零外包转包',
      sub: '省去编剧+导演+开发+运营成本',
    },
    {
      value: '24h 云端自动',
      label: '手机随时远程全自动运行',
      sub: '爬虫采集·数据回流·自动运营',
    },
    {
      value: '全模型掌控',
      label: '大模型 + 影视 + 工程全栈',
      sub: 'GPT/Claude/可灵/ComfyUI 精通',
    },
    {
      value: '大片 + 上线',
      label: '前技术总监 · 商业闭环交付',
      sub: '小程序·定制 APP·股票数据台',
    },
  ],

  // 精细切片左右拉杆对比台预设（三组均为真实同源素材，精准对齐）
  slicePresets: [
    {
      id: 'shoudengren-craft',
      label: '《守灯人》分镜草图 vs 电影定稿',
      beforeImg: 'assets/drama/shoudengren-storyboard.jpg',
      afterImg: 'assets/drama/shoudengren-poster.jpg',
      beforePos: '50% 45%',
      afterPos: '50% 25%',
      beforeTag: '四格分镜初稿构图',
      afterTag: '逐帧精修电影级定稿',
      note: '我绝不把工具第一次生成的图直接发给客户——从世界坐标、冷暖灯位到人物微表情，逐帧对比打磨到电影质感。',
    },
    {
      id: 'brand-craft',
      label: '黄金珠宝 · 同模双款精修对比',
      beforeImg: 'assets/jewelry/jewelry-model-01.jpg',
      afterImg: 'assets/jewelry/jewelry-model-03.jpg',
      beforePos: '50% 56%',
      afterPos: '50% 56%',
      beforeTag: '双吊坠款 · 佩戴精修',
      afterTag: '白钻花形款 · 佩戴精修',
      note: '同模特、同光影、不同款式精准换戴——严格控制金属折射与肤质层次，让商家低成本拥有高奢级批量上新视觉。',
    },
    {
      id: 'tech-craft',
      label: 'Harness 工作台 · 总览 vs 语音声波',
      beforeImg: 'assets/tech/workbench-home.jpg',
      afterImg: 'assets/tech/workbench-deepseek-voice.jpg',
      beforePos: '50% 15%',
      afterPos: '50% 40%',
      beforeTag: '工作台任务总览视图',
      afterTag: '实时语音声波交互界面',
      note: '把创作与工程融进同一套本地工作台：实时语音唤醒、语音建卡、商业获客与多模型协同校验一次打通。',
    },
  ],

  // 云端 & 本地自训模型实证
  loraShowcase: {
    summary:
      '我一人熟练打通 LibTV、ComfyUI 与 Blender，并在云端 RTX 5090 与本地完整跑通角色 LoRA 训练：剔除低清废图、精筛 34 张高质量底图并逐张手写英文标注，将触发词与背景姿势彻底解耦，确保换景换装依然稳定锁脸。',
    models: [
      { tag: '角色锁脸', name: '3D 小说男女主定制模型', role: '长篇漫剧跨镜头稳锁脸' },
      { tag: '电影布光', name: '高反差明暗影调模型', role: '悬疑与大片电影感布光' },
      { tag: '写实人像', name: '商业模特与亚洲肤质库', role: '高奢广告级自然肌理' },
      { tag: '动态试片', name: '本地图生视频高速推理', role: '动态分镜快速预览验证' },
      { tag: '面部锁定', name: '跨景别身份一致性插件', role: '远中近景五官零跑偏' },
      { tag: 'LibTV 协同', name: '加密定制风格与角色库', role: '多集批量分镜稳定产能' },
    ],
  },

  // 漫剧、影视短剧与高概念视觉大片分类筛选（默认精选 6 部旗舰作，一键切换全部 12 项）
  dramaTabs: [
    { id: 'featured', label: '精选代表作 (6)' },
    { id: 'suspense', label: '悬疑与实拍感 (5)' },
    { id: 'series', label: '《缝补》&《永夜》(6)' },
    { id: 'all', label: '全部作品 (12)' },
  ],

  // 11 部实存可播正片/大片 + 1 套《守灯人》纯图文视觉与提示词档案（《守灯人》不含视频，按要求仅展示图片与分镜理解）
  dramaWorks: [
    {
      id: 'chuyuanhou-ep1-full',
      categories: ['featured', 'suspense'],
      badge: '心理悬疑正片 · 3分13秒',
      title: '《出院后》海滨庄园心理悬疑正片',
      subtitle: '水下瞳孔火光苏醒 → 虚假豪宅与毒药水杯 → 猎物反杀伏笔',
      poster: 'assets/drama/chuyuanhou-ep1-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/chuyuanhou-ep1-full.mp4',
      aspect: 'landscape',
      tags: ['3分钟完整正片', '豪宅心理悬疑', '高密反转叙事'],
      firstPersonNote:
        '我一人独立完成的 3 分 13 秒心理悬疑完整剧集——从水下瞳孔映火开场、画室签名破绽、维生素水杯下药到结尾“水杯现眼 · 猎物停止喝诱饵”，全片冷暖对比、多人物神态表演与配音配乐一气呵成。',
    },
    {
      id: 'fengbu-ep1-full',
      categories: ['featured', 'series'],
      badge: '第 1 集正片 · 2分42秒',
      title: '《缝补》第 1 集完整正片',
      subtitle: '十八年前旧事回溯 · 完整剧情对白、情绪配乐与下集预告',
      poster: 'assets/drama/fengbu-ep1-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/fengbu-ep1-full.mp4',
      aspect: 'landscape',
      tags: ['完整剧集正片', '强情感叙事', '真人级演出口型'],
      firstPersonNote:
        '《缝补》第 1 集近 3 分钟完整正片——从雨巷红字门倒叙、父母争执离别到祖孙相依与门缝偷听落泪，完整展示我独立把控长篇现实主义情感剧的叙事节奏、跨场人物一致与催泪感染力。',
    },
    {
      id: 'suspense-trailer-2042',
      categories: ['featured', 'suspense'],
      badge: '悬疑剧预告片 · 56s',
      title: '《今晚 20:42》悬疑剧预告片',
      subtitle: '瞳孔 HUD 预知生死倒计时 · 高能快切与压迫感悬疑音画',
      poster: 'assets/drama/suspense-trailer-2042-poster.jpg',
      thumbPos: '50% 50%',
      mediaType: 'video',
      mediaSrc: 'assets/drama/suspense-trailer-2042.mp4',
      aspect: 'portrait',
      tags: ['悬疑剧预告片', '科幻视效转场', '高张力剪辑'],
      firstPersonNote:
        '这支 56 秒悬疑剧预告片由我一人完成：融合都市写实与瞳孔 HUD 预知视效，用呼吸心跳、急刹声效、瞳孔缩放预言与红灯倒计时层层拉满紧张感，展现高概念悬疑剧预告片的节奏掌控力。',
    },
    {
      id: 'cyber-mech-visual',
      categories: ['featured'],
      badge: '赛博机甲大片 · 17s',
      title: '《黑红赛博 × 双机甲》视觉大片',
      subtitle: '蓝光瞳孔激活、极速环绕甩镜与双全息机甲实体化降临',
      poster: 'assets/tech/cyber-mech-poster.jpg',
      thumbPos: '50% 25%',
      mediaType: 'video',
      mediaSrc: 'assets/tech/cyber-mech-showcase.mp4',
      aspect: 'landscape',
      tags: ['赛博机甲大片', '全息实体化特效', '卡点音效剪辑'],
      firstPersonNote:
        '这支 17 秒高燃赛博机甲大片由我一人逐秒精切打磨：从蓝光全息瞳孔启动、黑红战术服低机位环绕甩镜，到重拍落点双机甲从红光网格实体化现身，适合游戏、科技品牌与高概念商片合作。',
    },
    {
      id: 'yongye-yueli-full',
      categories: ['featured', 'series'],
      badge: '3D 奇幻正片 · 2分27秒',
      title: '《永夜之契约 · 月华继承者》正片',
      subtitle: '锁链银发男主、月牙发光印记、紫月古筝梦境与黑蛇红玫瑰',
      poster: 'assets/drama/yongye-yueli-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/yongye-yueli-full.mp4',
      aspect: 'landscape',
      tags: ['3D 奇幻正片', '多角色强悬念', '电影级美术'],
      firstPersonNote:
        '《永夜之契约》最新 2 分 27 秒完整 3D 哥特奇幻剧集——一人完成多主角人设锁定、千年古籍悬念、紫月莲海弹奏古筝梦境与结尾三方势力觉醒，证明我能独自稳定产出高质感长篇 3D 漫剧。',
    },
    {
      id: 'fengbu-cinema',
      categories: ['featured', 'series'],
      badge: '超写实人文 · 31s',
      title: '《缝补》超写实人文镜头特写',
      subtitle: '暖光奶奶动人微笑 → 成年落泪与墓前思念电影级转场',
      poster: 'assets/drama/fengbu-cinema-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/fengbu-cinema-reel.mp4',
      aspect: 'landscape',
      tags: ['超写实影调', '微表情肤质', '催泪情绪转场'],
      firstPersonNote:
        '聚焦人物最动人的情绪张力：从奶奶眼里带光的温暖微笑，切入成年后的无声落泪与墓前长镜头，皱纹肌理、眼神光与肤质均接近真实电影摄影机实拍质感。',
    },
    {
      id: 'shoudengren-visual-bible',
      categories: ['suspense'],
      badge: '纯图文 · 6 帧分镜与圣经',
      title: '《守灯人》分镜图集与镜头语言档案',
      subtitle: '24 章原创悬疑小说 · 仅展示静帧美术、一镜一语与真实提示词',
      poster: 'assets/drama/shoudengren-s01-reflection.jpg',
      thumbPos: '50% 45%',
      mediaType: 'image',
      mediaSrc: 'assets/drama/shoudengren-s01-reflection.jpg',
      aspect: 'landscape',
      tags: ['纯图文档案', '一镜一语', '本地实操提示词'],
      firstPersonNote:
        '《守灯人》是我独立创作的 24 章悬疑小说视觉工程（纯静帧图集，无视频）。点击下方缩略图可逐张检视：S01 雨后异常倒影（左门右窗真实坐标）、S02 门内上沿铜铃（闭门自鸣物证）、S05 85mm 对视凝视（仅动眼球微表演）、四格电影分镜与人物/场景圣经。',
      gallery: [
        { src: 'assets/drama/shoudengren-s01-reflection.jpg', caption: 'S01 关键帧 · 雨后老街积水异常倒影（现实无人，左门右窗真实空间坐标）' },
        { src: 'assets/drama/shoudengren-s02-bell.jpg', caption: 'S02 关键帧 · 馆内闭门上沿铜铃（保留门缝与门框作“门未开而铃响”实证）' },
        { src: 'assets/drama/shoudengren-s05-gaze.jpg', caption: 'S05 关键帧 · 85mm 眼平近景，男主居左 38% 冷静直视镜头，右侧留暗构图' },
        { src: 'assets/drama/shoudengren-storyboard.jpg', caption: '第二场四格电影分镜（动线、视线与裂纹瓷灯位置跨镜锁死）' },
        { src: 'assets/drama/shoudengren-char-c01.jpg', caption: '核心角色视觉圣经定妆图（C01 · 沈清脸型、灰毛衣与侧分黑发锁定）' },
        { src: 'assets/drama/shoudengren-scene-s01.jpg', caption: '老街前厅核心空间光影底图（S01A · 馆内暖灯与室外冷雨光色归属）' },
      ],
    },
    {
      id: 'rainy-alley-action',
      categories: ['suspense'],
      badge: '三镜连切 · 22s',
      title: '《雨夜暗巷》动作悬疑三镜连切',
      subtitle: '破碎酒瓶低机位 → 暗巷压迫 → 银发主角出场一气呵成',
      poster: 'assets/drama/rainy-alley-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/rainy-alley-reel.mp4',
      aspect: 'landscape',
      tags: ['好莱坞布光', '雨夜实拍感', '三镜连贯衔接'],
      firstPersonNote:
        '这支 22 秒雨夜暗巷三镜连切展示了我对复杂写实光影、雨滴物理质感、多人物情绪张力与台词卡点的精细把控——三段镜头妆造、服化道与冷暖街灯严格统一。',
    },
    {
      id: 'convenience-store-suspense',
      categories: ['suspense'],
      badge: '悬疑真人短剧 · 10s',
      title: '《雨夜便利店》都市悬疑实片',
      subtitle: '窗外暴雨警灯闪烁 · 收音机细节与自然对白',
      poster: 'assets/drama/convenience-store-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/convenience-store-reel.mp4',
      aspect: 'landscape',
      tags: ['真人级演技', '自然中文口型', '悬疑氛围灯效'],
      firstPersonNote:
        '窗外暴雨与红蓝警灯、柜台红光灯带、墙上时钟与店员克制压抑的微表情全部服务于剧情，证明我能把 AI 仿真人短剧做到接近实拍影视剧的自然度。',
    },
    {
      id: 'yongye-ep3-full',
      categories: ['series'],
      badge: '第 3 集完整正片 · 2 分钟',
      title: '《永夜之契约》第 3 集完整正片',
      subtitle: '暗黑奇幻 3D 连续剧 · 月下古堡双主角稳锁脸',
      poster: 'assets/drama/yongye-ep3-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/yongye-ep3-full.mp4',
      aspect: 'landscape',
      tags: ['完整单集正片', '暗黑哥特美学', '双主角稳锁脸'],
      firstPersonNote:
        '《永夜之契约》第 3 集完整正片展示了跨场景叙事、银发男主与黑发女主的跨镜头面容稳定度及完整配音配乐。',
    },
    {
      id: 'yongye-ep1-reel',
      categories: ['series'],
      badge: '第 1 集高光 · 75s',
      title: '《永夜之契约》第 1 集血月古堡',
      subtitle: '精选原片近 6 分钟 1080p 高潮段落 · 黑翼降临与大殿对峙',
      poster: 'assets/drama/yongye-ep1-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/yongye-ep1-reel.mp4',
      aspect: 'landscape',
      tags: ['宏大奇幻场景', '多角色群像', '史诗级构图'],
      firstPersonNote:
        '从原片 5 分 52 秒 1080p 第 1 集正片中精选的 75 秒高光片段，呈现血月古堡、黑翼展翅与大殿对峙的宏大质感，适合平台评估长篇连续漫剧的工业化承制力。',
    },
    {
      id: 'yongye-prologue-reel',
      categories: ['series'],
      badge: '序章高光 · 55s',
      title: '《永夜之契约》序章 · 符文之子',
      subtitle: '精选原片 4 分钟 1080p 序章 · 发光符文与柔和特写光影',
      poster: 'assets/drama/yongye-prologue-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/yongye-prologue-reel.mp4',
      aspect: 'landscape',
      tags: ['奇幻光效', '细腻肤质', '情感开篇'],
      firstPersonNote:
        '序章重点考验微距皮肤质感、怀抱婴儿的柔和布光与发光符文特效的自然融合，把全剧开篇悬念与情绪钩子牢牢立住。',
    },
  ],

  // 导演分镜语言 × 本地实操提示词 × 原创剧本实验室（《守灯人》纯图文 + 《林晚》导演总纲）
  directorLab: {
    pill: '导演分镜思维 × 本地实操提示词库（纯图文 · 全部一人独立完成）',
    title: '每一个镜头都有它的语言：《守灯人》图文分镜与提示词工程',
    subtitle: '不做盲目抽卡——从世界坐标、光色归属、运镜词典到可复用的工业化提示词公式与退回红线，全部由我独立制定并落图。',
    // Tab 1: 《守灯人》一镜一语（点选即同步切换右侧高清静帧，无任何视频）
    lensBreakdown: [
      {
        code: 'S01 · 空间信息差',
        title: '雨后老街积水异常倒影：现实无人，水中有人',
        language: '严格锁定老城建筑“外部面对门脸左门右窗”的真实世界坐标，绝不靠镜像素材凑构图；唯一暖光来自屋内柜台旧灯，室外保持湿冷青灰。用“现实门口空无一人、积水中却立着静默人影”的信息差，一秒钩住悬疑注意力。',
        rule: '物理与连贯性纪律：暖光归属真实灯位，不硬编码所有机位左暖右冷；不提前剧透倒影身份。',
        img: 'assets/drama/shoudengren-s01-reflection.jpg',
        cap: '《守灯人》S01 关键静帧 · 左门右窗坐标锁死 + 现实与积水倒影信息差',
      },
      {
        code: 'S02 · 声源与物证',
        title: '馆内闭门铜铃：保留门缝门框，证明“门未开而铃响”',
        language: '从前厅内侧仰拍门扇内侧上沿的铜铃，画面必须同时带出门扇边缘、稳定门缝与窗外雨丝——让“闭门自鸣”成为可验证的视觉物证；绝不做违背物理的穿墙推进，也不把铜铃错误移到门外。',
        rule: '剪辑与空间纪律：外景到内景铃镜头用声先直切衔接，室内回看街门时屏幕左右按真实坐标自然反转。',
        img: 'assets/drama/shoudengren-s02-bell.jpg',
        cap: '《守灯人》S02 关键静帧 · 门内上沿铜铃 + 紧闭门缝实证构图',
      },
      {
        code: 'S05 · 85mm 克制凝视',
        title: '男主眼平近景对视：头稳如石，仅靠眼球转向释放压迫感',
        language: '85mm 电影近景，男主沈清置于画面左 38%，右侧留低细节暗背景供篇章构图；背后旧灯勾出暖色发丝光。不微笑、不惊恐、不转头，仅在末段让视线从左偏 15° 缓缓转入镜头对视——最重的情绪，交给最安静的镜头。',
        rule: '审片退回红线：镜头内换脸、双瞳不对焦、脸部死黑、头颈乱动或人物表情失控，一律直接打回重做。',
        img: 'assets/drama/shoudengren-s05-gaze.jpg',
        cap: '《守灯人》S05 关键静帧 · 85mm 左 38% 构图 + 冷静直视镜头',
      },
      {
        code: 'S02B · 四格连贯分镜',
        title: '角色、道具与空间圣经锁死：跨镜头零跳戏',
        language: '正式出图前先建《全剧视觉圣经》：把人物面孔与灰毛衣、老旅馆动线、裂纹瓷灯位置写进四格分镜卡，再配首尾帧约束与五项连续性复查，把单张好图真正连成一部电影。',
        rule: '方法论原则：先理解故事与空间，再定站位与动线，最后才定机位与提示词。',
        img: 'assets/drama/shoudengren-storyboard.jpg',
        cap: '《守灯人》第二场四格电影分镜 · 人物、景别与裂纹瓷灯全程一致',
      },
    ],
    // Tab 2: 源自本地真实项目的工业化提示词库
    promptFormula: '[人物锁定标签] + [世界坐标与画面主体] + [焦段 / 景别] + [受控微动作与运镜] + [真实光源归属] + [统一电影风格后缀] + [严苛负面与退回红线]',
    realPrompts: [
      {
        tag: '本地实操 · 《守灯人》S05 首帧生图提示词',
        text: '为《守灯人》S05 制作无字 16:9 电影近景。沿用人物圣经与前厅参考，完全锁死同一脸型、五官比例、深色眼眸、侧分黑发与灰色圆领针织毛衣。85mm 镜头观感、眼平近景，男主置于画面左侧约 38%，右侧留低细节暗背景供后期构图。头部朝镜头但目光看向左偏约 15 度，闭嘴、平静警觉；既有柜台乳白暖灯在身后勾勒轮廓，室外冷蓝雨光轻扫暗部。',
      },
      {
        tag: '本地实操 · 《守灯人》S05 尾帧微距眼球控制提示词',
        text: '只编辑已确认 S05 首帧中两眼的注视方向，使男主平静地直接看向摄影镜头。严格保持同一眼型、瞳孔色、面孔、表情、头部角度、发型、肩膀、毛衣、背景、裁切与光影不变。不抬头、不转头、不笑、不流泪、不添加任何多余符号，输出同尺寸无字单帧。',
      },
      {
        tag: '本地实操 · 60 集写实漫剧统一风格与负面约束',
        text: '【正向后缀】写实电影质感，35mm 胶片颗粒，自然光影，浅景深，中国西南城镇，低饱和湿冷写实，真实皮肤纹理，无文字水印。【负面拦截】夸张磨皮、塑料肌理、卡通化、画内乱码文字、穿帮光源、违背世界坐标的镜像翻转。【色彩克制】全剧正红仅赋予三件核心情绪道具，其余美术一律低饱和收敛。',
      },
    ],
    // Tab 3 & 4: 保留《我叫林晚，不叫招娣》原创剧本实读 + 意象回响表 + 更多立项剧本
    scriptTitle: '《我叫林晚，不叫招娣》· 60 集真人漫剧导演总纲与第 1 集实读',
    logline: '导演总原则「竖屏 9:16 就是一扇门」：观众永远站在门里看外面，或站在门外看里面。三条时间线三种拍法（现在时手持呼吸感 / 童年 1 米低机位定格 / 成年冰冷平稳轨道），全剧希区柯克变焦与全静音各限用三次。',
    visualFrames: [
      { src: 'assets/drama/shoudengren-s01-reflection.jpg', caption: '《守灯人》S01 · 雨后积水异常倒影（纯静帧美术）' },
      { src: 'assets/drama/shoudengren-s02-bell.jpg', caption: '《守灯人》S02 · 馆内闭门铜铃实证构图' },
      { src: 'assets/drama/shoudengren-s05-gaze.jpg', caption: '《守灯人》S05 · 85mm 左 38% 眼神对视控制' },
      { src: 'assets/drama/shoudengren-storyboard.jpg', caption: '《守灯人》第二场 · 四格电影级连贯分镜' },
      { src: 'assets/drama/shoudengren-char-c01.jpg', caption: '《守灯人》C01 · 核心人物视觉圣经定妆图' },
      { src: 'assets/drama/shoudengren-scene-s01.jpg', caption: '《守灯人》S01A · 老城前厅空间光影设定' },
    ],
    echoTable: [
      ['方结垃圾袋', '第 1 集：门后码着七八个死方结垃圾袋', '第 60 集：第一次给周婆婆的礼物系了活结'],
      ['楼道声控灯', '第 1 集：周婆婆咳一声，灯才亮', '第 60 集：林晚自己出声，灯亮了'],
      ['两套数字', '林晚紧张就数台阶（手写白字）；陈野精确计时（冷蓝数码）', '结局直面陈野，画面再无任何数字'],
      ['草稿箱', '第 1 集停在未发出的「我叫林——」', '第 59 集亲手写完并按下发送'],
    ],
    sceneLines: [
      '1-1 城中村出租楼 · 三楼门外  日  内',
      '【画面】黑屏。手写字幕逐字写出：「两年。我天天问她吃饭没。」',
      '【声音·声先】门板后闷着的手机铃声，一声、一声，带楼道混响。无音乐。',
      '周婆婆（OS，西南口音）：我不晓得她叫啥子。',
      '【大特·固定】声控灯灯泡钨丝余红熄灭，「啪」。黑暗里一声苍老的咳嗽，电流「嗡」，暖黄灯亮。',
      '【近·缓推】周婆婆站在三楼门前，福字翘着一角。门脚立着一盒鼓胀发酸的牛奶。',
      '周婆婆：妹崽。婆婆收租喽。',
      '【大特·俯】收租本上只写着：「三楼 妹崽」，名字那一栏是空的。',
      '【希区柯克变焦·全剧第 1 次】她用老年机拨号——门里很轻的铃声和听筒里的嘟声严丝合缝对上。',
      '【特·后颈】后颈皱纹里慢慢沁出一层细汗。【全静音 0.5 秒 · 全剧第 1 次】→ 灯切。',
    ],
    archiveList: [
      { title: '《守灯人》24 章原创悬疑小说 & 视觉圣经', meta: '全剧角色/场景空间地图、四格分镜、逐镜提示词卡与审片红线全套自建' },
      { title: '《我叫林晚，不叫招娣》60 集竖屏真人漫剧', meta: '原著约 4.3 万字 · 已完成导演视听总纲 + 60 集大纲 + 前 12 集剧本 + 前 24 集分镜' },
      { title: '《缝补》完整六章小说校准 & 导演分镜', meta: '完成五重视觉母题（红/手/三与二/补/声）全书校准与第 1 集实片成片' },
      { title: '《迟问·底片证人》&《零余者·第一季》', meta: '原创悬疑实拍剧本与长篇系列修订稿，支持平台与出品方深度改编合作' },
    ],
  },

  // 某黄金珠宝品牌 · 商业大片与微信小程序全链路（全面视觉与文本脱敏）
  brandWorks: [
    {
      id: 'jewelry-dynamic',
      badge: '动感商业成片 · 43s',
      title: '高奢全款式 · 动感商业宣传片',
      subtitle: '黑曜石微距流光 · 古法金与镶嵌工艺卡点剪辑',
      poster: 'assets/jewelry/jewelry-dynamic-poster.jpg',
      thumbPos: '50% 50%',
      mediaType: 'video',
      mediaSrc: 'assets/jewelry/jewelry-promo-dynamic.mp4',
      aspect: 'portrait',
      tags: ['黄金珠宝大片', '高级金属流光', '低成本上新'],
      firstPersonNote:
        '我一人把控金属流光层次、特写停留时长与节奏切点，用 AI 视觉加精细后期替代高昂棚拍，让商家多款式上新也能保持奢侈品大片质感。（为保护客户隐私，品牌已作脱敏处理）',
      gallery: [
        { src: 'assets/jewelry/jewelry-model-01.jpg', caption: '模特佩戴精修 · 双吊坠款' },
        { src: 'assets/jewelry/jewelry-model-02.jpg', caption: '模特佩戴精修 · 圆筒流苏款' },
        { src: 'assets/jewelry/jewelry-model-03.jpg', caption: '模特佩戴精修 · 白钻花形款' },
        { src: 'assets/jewelry/jewelry-model-04.jpg', caption: '模特佩戴精修 · 红宝花形款' },
      ],
    },
    {
      id: 'jewelry-gentle',
      badge: '温柔旁白版 · 28s',
      title: '温柔轻奢版 · 情感种草旁白片',
      subtitle: '同品牌双风格交付 · 助力多渠道测投提升转化',
      poster: 'assets/jewelry/jewelry-model-03.jpg',
      thumbPos: '50% 58%',
      mediaType: 'video',
      mediaSrc: 'assets/jewelry/jewelry-promo-gentle.mp4',
      aspect: 'portrait',
      tags: ['情感种草', 'A/B 双版交付', '轻奢影调'],
      firstPersonNote:
        '针对不同投放人群，我会主动交付两套情绪基调成片：一版强视觉冲击抓停留，一版走温柔轻奢旁白讲工艺与诚意定价，直接帮商家提升私域咨单率。',
    },
    {
      id: 'jewelry-miniprogram',
      badge: '小程序全栈定制 · 已脱敏',
      title: '品牌定制微信小程序 · 线上展厅',
      subtitle: '红金高定 UI · 筛选、详情与专属顾问一键闭环',
      poster: 'assets/jewelry/jewelry-mp-home.jpg',
      thumbStyle: 'phone-stage crimson-stage',
      mediaType: 'video',
      mediaSrc: 'assets/jewelry/jewelry-mp-scroll.mp4',
      aspect: 'portrait',
      tags: ['微信小程序', '前后端自控', '私域询单闭环'],
      firstPersonNote:
        '除了拍宣传片，我还一人独立操刀定制开发配套微信小程序：涵盖品牌红金视觉、双维筛选、商品详情与专属顾问入口，把短视频流量直接沉淀进商家自己的私域展厅。',
      gallery: [
        { src: 'assets/jewelry/jewelry-mp-home.jpg', caption: '小程序首页 · 品牌视觉与快捷检索（已脱敏）' },
        { src: 'assets/jewelry/jewelry-mp-catalog.jpg', caption: '精选首饰双列画廊（已脱敏）' },
        { src: 'assets/jewelry/jewelry-mp-product.jpg', caption: '单品详情与专属顾问入口（已脱敏）' },
      ],
    },
  ],

  // 原创歌曲黑胶声波舞台（已挂载 2 首本人真实原创单曲，可直接在线试听，后续新歌持续热更新）
  musicStage: {
    statusLabel: '本人原创单曲 · 点击即刻在线试听',
    headline: '除了画面与系统，我也独立创作自己的原创歌曲。',
    description:
      '我对情绪、节奏与听觉氛围同样严苛。以下两首均为我独立创作的原创单曲，点开即可在线试听；更多新版单曲持续更新，亦承接漫剧主题曲与商单配乐定制。',
    tracks: [
      {
        no: '01',
        title: '《缝衣》',
        mood: '《缝补》原创主题单曲 · 温暖流行叙事',
        duration: '02:04',
        src: 'assets/music/original-fengyi.mp3',
      },
      {
        no: '02',
        title: '《旧院针线下的岁月回响》',
        mood: '原创情感单曲 · 影视原声氛围',
        duration: '02:27',
        src: 'assets/music/original-jiuyuan.mp3',
      },
    ],
  },

  // 全模型与工程武器库矩阵（向商家直观证明：不是单一工具玩家，而是全链路模型掌控者）
  modelArsenal: [
    {
      code: '01 · 顶级大模型与智能体掌控',
      title: '多模型协同大脑 · 按场景调最优解',
      tools: ['GPT', 'Claude', 'Gemini', 'DeepSeek', 'Kimi', 'Grok', 'Antigravity（反重力）', 'Codex'],
      roi: '对你的价值：不锁死单一模型，剧本策划、代码开发、数据推理与独立复检始终用最强组合，交付更稳更快。',
    },
    {
      code: '02 · 影视生图与视频精切引擎',
      title: '跨平台电影级视觉产线 · 稳锁人设',
      tools: ['ComfyUI', 'LibTV', '可灵', '即梦', 'Runway', '神经猫', '自训 LoRA', 'Blender 3D'],
      roi: '对你的价值：跨引擎逐秒对比精切，避开 AI 廉价塑料感，用远低于传统棚拍的预算拿到高奢大片与完整剧集。',
    },
    {
      code: '03 · 24h 手机云端自动化与数据系统',
      title: '全天候省人产线 · 手机随时掌控全局',
      tools: ['Harness 工作台', 'Hermes 协作', '24h 云端自动化', '专业爬虫与数据回流', '股票专业数据管理台', 'APP / 小程序上线'],
      roi: '对你的价值：把内容发布、竞品爬虫、数据监控与日常运营做成 24 小时自动系统，人在外面用手机也能盯盘跑单。',
    },
  ],

  // 全栈工程与 24h 云端自动化 4 大核心交付支柱（点击可直接带入合作意向单）
  engineeringPillars: [
    {
      code: '24H CLOUD · 手机全自动运行',
      title: '24 小时手机云端全自动运营',
      desc: '实战搭过手机端全天候云端运行系统：自动爬虫抓取、数据回流、自动剪辑发布与日报推送，睡着也能跑业务。',
      service: '24h 云端自动运营 / 爬虫与数据管理台',
    },
    {
      code: 'DATA CONSOLE · 专业数据台',
      title: '股票与商业专业数据网管理台',
      desc: '深谙多源爬虫、数据清洗入库与可视化大屏，具备股票专业数据网管理台与企业经营后台架构经验。',
      service: '24h 云端自动运营 / 爬虫与数据管理台',
    },
    {
      code: 'APP LAUNCH · 前后端自控上线',
      title: '定制 APP 与微信小程序上线',
      desc: '从高奢前端 UI、后端接口、云端鉴权（Supabase/Railway）到真机上线一人全控。',
      service: '定制 APP 上线 / 微信小程序',
    },
    {
      code: 'MODEL OPS · 多模型工程掌控',
      title: 'Harness / Hermes 模型治理',
      desc: '深度驾驭反重力、Codex 与多模型协作，把防幻觉校验与自动流封装成帮企业降本增效的长期资产。',
      service: '企业 AI 工作流 / 长期技术顾问',
    },
  ],

  // 定制系统 + Harness 个人工作台
  techWorks: [
    {
      id: 'harness-workbench',
      badge: '50s 实机高能实录',
      title: '自研多模型个人 AI 工作台（Harness）',
      subtitle: '实时语音对话 · 语音建任务卡 · 商业获客与 Blender 3D 联动',
      poster: 'assets/tech/workbench-deepseek-voice.jpg',
      thumbPos: '50% 38%',
      mediaType: 'video',
      mediaSrc: 'assets/tech/workbench-demo-highlight.mp4',
      aspect: 'landscape',
      tags: ['Harness / Hermes', '语音建任务卡', '商业获客流'],
      firstPersonNote:
        '这是我一人在本地真实搭建并跑通的多模型个人工作台——你可以直接观看 50 秒实机演示中的实时语音对话、语音查商业跟进、语音建卡、多模型平权调度与 Blender 3D 联动，绝非概念图。',
      gallery: [
        { src: 'assets/tech/workbench-deepseek-voice.jpg', caption: '最新实机 · Harness 实时语音声波与多中心导航' },
        { src: 'assets/tech/workbench-home.jpg', caption: '个人 AI 工作台实机首页' },
        { src: 'assets/tech/workbench-voice-ui.jpg', caption: '实时语音交互控制界面' },
        { src: 'assets/tech/blender-3d-frame.jpg', caption: '联动 Blender 5.1 实机 3D 渲染片头帧' },
      ],
    },
    {
      id: 'custom-system',
      badge: '24h 手机云端全自动 · 已脱敏',
      title: '客户定制 24h 手机云端全自动 APP 系统',
      subtitle: '手机随时远程操控 · 爬虫采集、数据回流、自动运营与全栈上线',
      poster: 'assets/tech/custom-system-ui.jpg',
      thumbStyle: 'phone-stage cyber-stage',
      mediaType: 'image',
      mediaSrc: 'assets/tech/custom-system-ui.jpg',
      aspect: 'portrait',
      tags: ['24h 云端全自动', '爬虫与数据回流', '定制 APP 上线'],
      firstPersonNote:
        '这是我为客户搭建的移动端全自动业务总控系统——支持手机 24 小时随时随地云端运行，覆盖自动爬虫、数据回流、今日进度监控、运营日报自动生成与自动剪辑发布；同时我也具备股票专业数据网管理台与前后端全栈上线实战经验。',
    },
  ],

  // 发光神经链路沙盘 4 个核心工程治理机制
  neuralNodes: [
    {
      id: 'hallucination',
      label: '防幻觉硬门禁',
      code: '核心机制 01 · 防幻觉校验',
      title: '只认实测画面与代码，拒绝口头“已完成”',
      body: '我把曾任企业技术总监的工程纪律带入每一单交付：所有产出必须绑定可运行系统、实机录屏或逐帧画面验收，自动拦截半成品与虚构结果。',
    },
    {
      id: 'drift',
      label: '语义偏差拦截',
      code: '核心机制 02 · 语义偏差拦截',
      title: '语义偏差拦截：开工锁死要求，模糊必问绝不瞎猜',
      body: '项目启动前把品牌调性、禁用红线和核心卖点写进防篡改锁，每一步自动比对原始目标；遇不确定细节先与客户确认，确保成品 100% 贴合意图。',
    },
    {
      id: 'multimodel',
      label: '多模型互作复检',
      code: '核心机制 03 · 多模型互作',
      title: '多模型平权互作：专长分工 + 独立复检制衡',
      body: '将剧本、生图、精切、前后端拆给最擅长的模型协同，再配合独立监督复检与上下文过半自动无损交接，彻底避免长周期项目质量下滑。',
    },
    {
      id: 'auto-biz',
      label: '商业自动流产线',
      code: '核心机制 04 · 自动流落地',
      title: '把重复人工变成省钱、稳定的自动化产线',
      body: '支持为商家量身搭建语音建卡、批量内容生产、自动剪辑发布与精准商业获客工具流，让小团队也能跑出大公司的内容产能与上线速度。',
    },
  ],

  // 透明 4 步合作流程
  cooperationSteps: [
    {
      step: '01',
      title: '30 秒提交需求',
      desc: '选好想做的方向，留下微信或电话，简单告诉我你的行业与目标。',
    },
    {
      step: '02',
      title: '免费评估与试片',
      desc: '我亲自沟通拆解需求、给出透明报价与排期，高标准项目可先出试片或原型。',
    },
    {
      step: '03',
      title: '定金开工精切',
      desc: '确认方案后规范开工，关键节点同步多版切片对比与实机录屏，全程透明。',
    },
    {
      step: '04',
      title: '双端验收护航',
      desc: '交付经得起逐帧检查的成品或上线系统，并支持后续自动流迭代维护。',
    },
  ],

  // 30 秒极速发需求可选合作方向
  serviceOptions: [
    'AI 漫剧 / 悬疑短剧与原创剧本',
    '黄金珠宝 / 品牌高奢商业宣传片',
    '定制 APP 上线 / 微信小程序',
    '24h 云端自动运营 / 爬虫与数据管理台',
    '企业 AI 工作流 / 长期技术顾问',
  ],
};
