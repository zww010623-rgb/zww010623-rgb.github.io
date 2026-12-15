// 商业获客中心 · V6 个人作品集唯一数据总清单（6 馆清晰独立 · 100% 同剧同人对比 · 极简去废话）
// 严格第一人称、全部作品一人独立创作、实测核验、零虚构、零敏感禁词
window.PORTFOLIO_DATA = {
  owner: {
    displayName: '张女士 · Vivian',
    badgeTitle: '独立 AI 导演 · 前企业技术总监 · 一人全链路内容与商业系统交付',
    location: '中国 · 重庆（服务全国及海外远程合作）',
    phone: '17843604991',
    wechat: 'ZWW010623',
    email: '1137382076@qq.com',
    heroHeadline: 'Vivian · 独立 AI 导演 & 前企业技术总监',
    heroLead:
      '你好，我是 Vivian（张女士），曾任企业技术总监，负责全公司 AI 内容体系与技术落地；现独立承接 AI 影视漫剧、角色模型定制与商业全栈系统交付。',
    heroSubLead:
      '以下为往期核心作品节选——因部分商业项目涉及版权归属与客户保密协议，本站仅截取代表性片段并作脱敏展示，完整版支持私聊查看。',
    copyrightNotice:
      '版权与脱敏节选声明：本站视频与案例均为本人独立承制节选；受客户保密与版权归属约定，仅公开代表性片段，完整版支持私聊查看。',
    skillTags: ['AI 漫剧 & 分镜剧本', 'ComfyUI / 自训 LoRA', 'Blender 3D / Remotion', '商业大片 & 小程序', '24h 定制 APP', 'Harness / Hermes'],
  },

  // V6 清晰 6 馆独立架构（简介 | 图片展 | 视频展 | 原创剧本 | 技术与定制 | 原创音乐 + 总览）
  hubTabs: [
    {
      id: 'home',
      navLabel: '简介',
      roleAlias: 'all',
      voice: 'welcome',
      banner: 'Vivian 个人简介 · 独立 AI 导演 & 前企业技术总监',
    },
    {
      id: 'compare',
      navLabel: '图片展',
      cardCode: '01 · 图片展',
      cardTitle: '同剧分镜 · 人物一致性 · ComfyUI 节点图',
      cardDesc: '100% 同剧同人左右拉杆精修对比，含《守灯人》分镜、同角色锁脸与 ComfyUI 桌面工作流图。',
      cardCount: '3 大子组 · 零跨剧拼贴',
      roleAlias: 'compare',
      voice: 'drama',
      banner: '图片展 · 同剧分镜对比 × 人物一致性验证 × ComfyUI 节点工程图',
    },
    {
      id: 'video',
      navLabel: '视频展',
      cardCode: '02 · 视频展',
      cardTitle: '原创漫剧 · 悬疑预告 · 赛博大片实播',
      cardDesc: '纯净视频代表作专馆：含《出院后》《缝补》《今晚 20:42》《永夜》《黑红赛博》等 11 部实播作品。',
      cardCount: '11 部实播成片节选',
      roleAlias: 'drama',
      voice: 'drama',
      banner: '视频展 · 纯视频代表作实播（含版权节选声明）',
    },
    {
      id: 'script',
      navLabel: '原创剧本',
      cardCode: '03 · 原创剧本',
      cardTitle: '一镜一语 · 实操提示词 · 导演剧本总纲',
      cardDesc: '集中收归《守灯人》6 帧视觉圣经、本地实操提示词公式、《林晚》60 集剧本与立项档案。',
      cardCount: '5 大剧本与提示词模块',
      roleAlias: 'script',
      voice: 'drama',
      banner: '原创剧本专馆 · 镜头语言 × 实操提示词 × 完整导演总纲',
    },
    {
      id: 'tech',
      navLabel: '技术与定制',
      cardCode: '04 · 技术与定制',
      cardTitle: '自训 LoRA · 珠宝大片 · 24h APP · Harness 实录',
      cardDesc: '含 ComfyUI 锁脸模板、黄金珠宝大片与小程序、24h APP 演示视频、Harness 全链路实录与神经沙盘。',
      cardCount: '双实录视频 · 商业闭环',
      roleAlias: 'brand',
      voice: 'tech',
      banner: '技术与定制专馆 · 自训 LoRA × 珠宝小程序 × 24h APP × Harness 全链路',
    },
    {
      id: 'music',
      navLabel: '原创音乐',
      cardCode: '05 · 原创音乐',
      cardTitle: '原创歌曲 · 黑胶声波光环舞台',
      cardDesc: '旋转黑胶与实时声波舞台，直接在线试听本人独立创作的原创单曲。',
      cardCount: '2 首原创单曲在线播',
      roleAlias: 'music',
      voice: 'music',
      banner: '原创音乐专馆 · 黑胶声波光环舞台 · 在线试听',
    },
  ],

  // 本机离线克隆的 6 条主人真实语音（DOM 严格保持 6 个 <audio>）
  voices: {
    welcome: 'assets/v2/voice-welcome.m4a',
    drama: 'assets/v2/voice-drama.m4a',
    brand: 'assets/v2/voice-brand.m4a',
    tech: 'assets/v2/voice-tech.m4a',
    music: 'assets/v2/voice-music.m4a',
    contact: 'assets/v2/voice-contact.m4a',
  },

  // 兼容受众视角映射（支持 ?role=drama|brand|tech）
  audiences: [
    { id: 'all', label: '简介', voice: 'welcome', spotlightSection: 'sec-hero', banner: 'Vivian 个人简介 · 独立 AI 导演 & 前企业技术总监' },
    { id: 'drama', label: '视频展', voice: 'drama', spotlightSection: 'sec-drama', banner: '视频展 · 纯视频代表作实播（含版权节选声明）' },
    { id: 'brand', label: '技术与定制', voice: 'brand', spotlightSection: 'sec-brand', banner: '技术与定制专馆 · 黄金珠宝大片 × 小程序 × 定制系统' },
    { id: 'tech', label: '技术与定制', voice: 'tech', spotlightSection: 'sec-tech', banner: '技术与定制专馆 · 自训 LoRA × 24h APP × Harness 全链路' },
  ],

  // 4 项精炼硬实力信任锚点
  trustAnchors: [
    { value: '1 人全链路', label: '零外包独立交付', sub: '剧本 · 视觉 · 模型 · 系统一人闭环' },
    { value: '稳锁人设', label: '同剧同人强一致性', sub: '自训 LoRA · FaceID · 逐帧精修' },
    { value: '24h 自动流', label: '手机随时远程控盘', sub: '爬虫回流 · 自动剪辑 · 定时发布' },
    { value: '全栈上线', label: '前企业技术总监', sub: '商业大片 · 小程序 · APP · 工作台' },
  ],

  // 图片展控模 3 行极简方法论
  craftMethodSteps: [
    { step: '01 · 世界坐标锁死', desc: '先定门窗方位与镜头动线，绝不镜像素材硬凑构图。' },
    { step: '02 · 光色归属控制', desc: '室内暖灯与室外冷雨分区布光，杜绝穿帮光源。' },
    { step: '03 · 逐帧对比精修', desc: '从草图到成帧逐张锁五官、衣褶与道具，绝不裸发抽卡图。' },
  ],

  // V6 图片展：严守 100% 同剧同人对比铁律（零跨剧乱拼、零“服务未连接”旧图）
  compareGroups: [
    {
      id: 'storyboard',
      mode: 'slider',
      label: '同剧分镜对比 · 《守灯人》 (3)',
      summary: '全部来自同一部原创悬疑剧《守灯人》：左右拉杆直观检视从空间底图、四格分镜到电影定稿的精准控模过程。',
      items: [
        {
          id: 'sb-1',
          label: '01 · 四格分镜初稿 vs 电影定稿',
          beforeImg: 'assets/drama/shoudengren-storyboard.jpg',
          afterImg: 'assets/drama/shoudengren-poster.jpg',
          beforePos: '50% 45%',
          afterPos: '50% 24%',
          beforeTag: '《守灯人》四格分镜初稿',
          afterTag: '《守灯人》电影级海报定稿',
          note: '同一部剧的视觉演进：裂纹瓷灯、人物灰毛衣与冷暖光位一脉相承。',
        },
        {
          id: 'sb-2',
          label: '02 · S01A 前厅底图 vs S01 雨后倒影',
          beforeImg: 'assets/drama/shoudengren-scene-s01.jpg',
          afterImg: 'assets/drama/shoudengren-s01-reflection.jpg',
          beforePos: '50% 45%',
          afterPos: '50% 48%',
          beforeTag: 'S01A 老城前厅空间底图',
          afterTag: 'S01 雨后积水异常倒影帧',
          note: '严格沿用“左门右窗 + 柜台暖灯”真实坐标，落成现实无人、积水现影的悬疑帧。',
        },
        {
          id: 'sb-3',
          label: '03 · 前厅基础布光 vs S02 闭门铜铃',
          beforeImg: 'assets/drama/shoudengren-scene-s01.jpg',
          afterImg: 'assets/drama/shoudengren-s02-bell.jpg',
          beforePos: '50% 42%',
          afterPos: '50% 40%',
          beforeTag: 'S01A 前厅基础布光设定',
          afterTag: 'S02 门内上沿铜铃物证帧',
          note: '从前厅内侧仰拍门缝与铜铃，保留“门未开而铃响”的物理实证。',
        },
      ],
    },
    {
      id: 'character',
      mode: 'slider',
      label: '人物一致性定妆验证 (5)',
      summary: '严格 100% 同角色对照：左侧定妆圣经 / 同模原款，右侧实演近景 / 换装跨集，拉动拉杆查验五官、神态与肤质锁死程度。',
      items: [
        {
          id: 'ch-1',
          label: '01 · 沈清定妆圣经 vs 85mm 近景实演',
          beforeImg: 'assets/drama/shoudengren-char-c01.jpg',
          afterImg: 'assets/drama/shoudengren-s05-gaze.jpg',
          beforePos: '50% 22%',
          afterPos: '50% 24%',
          beforeTag: '《守灯人》沈清定妆圣经',
          afterTag: 'S05 85mm 电影近景实演',
          note: '同角色实演对比：眉骨、鼻梁、发丝与灰毛衣质感跨镜头 100% 稳定。',
        },
        {
          id: 'ch-2',
          label: '02 · 沈清定妆圣经 vs 四格分镜入镜',
          beforeImg: 'assets/drama/shoudengren-char-c01.jpg',
          afterImg: 'assets/drama/shoudengren-storyboard.jpg',
          beforePos: '50% 22%',
          afterPos: '78% 32%',
          beforeTag: '《守灯人》沈清定妆圣经',
          afterTag: '第二场四格分镜多景别入镜',
          note: '同一角色在不同远中近景、不同侧脸角度下保持高度辨识度，零跑脸。',
        },
        {
          id: 'ch-3',
          label: '03 · 黄金珠宝同模 · 双吊坠 vs 白钻花形',
          beforeImg: 'assets/jewelry/jewelry-model-01.jpg',
          afterImg: 'assets/jewelry/jewelry-model-03.jpg',
          beforePos: '50% 54%',
          afterPos: '50% 54%',
          beforeTag: '同模特精修 · 双吊坠款',
          afterTag: '同模特精修 · 白钻花形款',
          note: '同模特、同布光精准换戴多款式，金属折射与亚洲肤质自然统一。',
        },
        {
          id: 'ch-4',
          label: '04 · 黄金珠宝同模 · 圆筒流苏 vs 红宝花形',
          beforeImg: 'assets/jewelry/jewelry-model-02.jpg',
          afterImg: 'assets/jewelry/jewelry-model-04.jpg',
          beforePos: '50% 52%',
          afterPos: '50% 52%',
          beforeTag: '同模特精修 · 圆筒流苏款',
          afterTag: '同模特精修 · 红宝花形款',
          note: '高奢饰品批量上新同模换款方案，省去反复进棚拍摄成本。',
        },
        {
          id: 'ch-5',
          label: '05 · 《永夜》主角人设 vs 第 3 集锁脸',
          beforeImg: 'assets/drama/yongye-yueli-poster.jpg',
          afterImg: 'assets/drama/yongye-ep3-poster.jpg',
          beforePos: '50% 26%',
          afterPos: '50% 26%',
          beforeTag: '《永夜之契约》主角定妆设定',
          afterTag: '《永夜》第 3 集古堡跨场锁脸',
          note: '依托自训角色 LoRA，长篇 3D 奇幻连续剧跨集换景五官稳定不飘。',
        },
      ],
    },
    {
      id: 'comfyui',
      mode: 'single',
      label: 'ComfyUI 节点与自训 LoRA 工程图',
      summary: '真实 macOS 桌面级 ComfyUI 角色锁脸节点模板：从底模加载、自训 LoRA、FaceID、ControlNet 到一致性成图一图看清。',
      featuredImage: 'assets/tech/comfyui-lora-workflow.jpg',
      featuredTitle: 'ComfyUI 角色锁脸节点工作流（Character_LoRA_FaceID_Pipeline）',
      featuredNote: 'Checkpoint → 自训角色 LoRA (0.88) → IP-Adapter FaceID Plus + ControlNet → KSampler (28 steps) → 角色一致性成图预览。点击图片可全屏放大查验节点参数。',
      specs: [
        { k: '底模与自训 LoRA', v: '精筛 34 张高清底图手写英文标注，触发词与背景姿势彻底解耦。' },
        { k: '双引擎锁脸控姿', v: 'IP-Adapter FaceID 锁五官 + ControlNet 控构图，远中近景不跑偏。' },
        { k: '云端 + 本地双轨', v: 'RTX 5090 云端训练 + 本地 ComfyUI 模板批量出帧，产能稳定可复现。' },
      ],
      items: [],
    },
  ],

  // 兼容索引（指向同剧同人首组）
  slicePresets: [
    {
      id: 'shoudengren-craft',
      label: '《守灯人》四格分镜 vs 电影定稿',
      beforeImg: 'assets/drama/shoudengren-storyboard.jpg',
      afterImg: 'assets/drama/shoudengren-poster.jpg',
      beforePos: '50% 45%',
      afterPos: '50% 24%',
      beforeTag: '《守灯人》四格分镜初稿',
      afterTag: '《守灯人》电影级海报定稿',
      note: '同一部剧的视觉演进：裂纹瓷灯、人物灰毛衣与冷暖光位一脉相承。',
    },
  ],

  // 云端 & 本地自训模型实证（精简干练）
  loraShowcase: {
    summary:
      '一人打通 LibTV、ComfyUI 与 Blender，在云端 RTX 5090 与本地跑通角色 LoRA 全流程：精筛底图、解耦标注与 FaceID 节点联动，确保换景换装稳定锁脸。',
    workflowImage: 'assets/tech/comfyui-lora-workflow.jpg',
    workflowCaption: 'ComfyUI 角色锁脸节点工作流 · Checkpoint → 自训 LoRA → IP-Adapter FaceID → ControlNet → KSampler 一致性出图',
    models: [
      { tag: '角色锁脸', name: '3D 漫剧男女主 LoRA', role: '长篇剧集跨镜稳锁脸' },
      { tag: '电影布光', name: '高反差悬疑影调库', role: '冷暖明暗电影感布光' },
      { tag: '写实人像', name: '商业模特肤质模型', role: '高奢广告自然肌理' },
      { tag: '面部锁定', name: 'IP-Adapter FaceID 模板', role: '远中近景五官零跑偏' },
      { tag: '三维联动', name: 'Blender 5.1 机位管线', role: '3D 视口与光影协同' },
      { tag: '批量产能', name: 'LibTV 加密角色库', role: '多集稳定工业化输出' },
    ],
  },

  // 视频展分类筛选（纯 11 部实播视频，彻底剥离图文与剧本）
  dramaTabs: [
    { id: 'featured', label: '精选代表作 (6)' },
    { id: 'suspense', label: '悬疑与高概念 (5)' },
    { id: 'series', label: '《缝补》&《永夜》(6)' },
    { id: 'all', label: '全部视频 (11)' },
  ],

  // 视频展纯视频代表作（11 部实播正片与高概念节选，极简精炼文案）
  dramaWorks: [
    {
      id: 'chuyuanhou-ep1-full',
      categories: ['featured', 'suspense'],
      badge: '心理悬疑正片 · 3分13秒',
      title: '《出院后》海滨庄园心理悬疑正片',
      subtitle: '多场景人物一致性稳定 · 高密反转叙事与配音配乐一气呵成',
      poster: 'assets/drama/chuyuanhou-ep1-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/chuyuanhou-ep1-full.mp4',
      aspect: 'landscape',
      tags: ['人物一致性', '3分钟正片', '反转叙事'],
      firstPersonNote:
        '3 分 13 秒心理悬疑完整正片节选：聚焦多人物跨场稳锁脸、画室破绽与猎物反杀的高密反转节奏。',
    },
    {
      id: 'fengbu-ep1-full',
      categories: ['featured', 'series'],
      badge: '第 1 集正片 · 2分42秒',
      title: '《缝补》第 1 集完整正片',
      subtitle: '现实主义强情感叙事 · 跨场人物统一与真人级口型表演',
      poster: 'assets/drama/fengbu-ep1-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/fengbu-ep1-full.mp4',
      aspect: 'landscape',
      tags: ['完整正片', '强情感叙事', '自然口型'],
      firstPersonNote:
        '《缝补》第 1 集完整正片节选：展示长篇情感剧的跨场人设一致、对白节奏与情绪感染力。',
    },
    {
      id: 'suspense-trailer-2042',
      categories: ['featured', 'suspense'],
      badge: '悬疑预告片 · 56s',
      title: '《今晚 20:42》悬疑剧预告片',
      subtitle: '瞳孔 HUD 预知倒计时 · 压迫感音效与高张力快切',
      poster: 'assets/drama/suspense-trailer-2042-poster.jpg',
      thumbPos: '50% 50%',
      mediaType: 'video',
      mediaSrc: 'assets/drama/suspense-trailer-2042.mp4',
      aspect: 'portrait',
      tags: ['悬疑预告', '科幻视效', '快切节奏'],
      firstPersonNote:
        '56 秒都市悬疑预告片：融合瞳孔 HUD 视效、呼吸心跳音效与红灯倒计时快切。',
    },
    {
      id: 'cyber-mech-visual',
      categories: ['featured', 'suspense'],
      badge: '赛博机甲大片 · 17s',
      title: '《黑红赛博 × 双机甲》视觉大片',
      subtitle: '低机位环绕甩镜 · 重拍卡点双全息机甲实体降临',
      poster: 'assets/tech/cyber-mech-poster.jpg',
      thumbPos: '50% 25%',
      mediaType: 'video',
      mediaSrc: 'assets/tech/cyber-mech-showcase.mp4',
      aspect: 'landscape',
      tags: ['赛博机甲', '卡点剪辑', '高概念商片'],
      firstPersonNote:
        '17 秒高燃赛博视效短片：蓝光瞳孔激活、环绕甩镜与双机甲重拍实体化，适合游戏与科技品牌合作。',
    },
    {
      id: 'yongye-yueli-full',
      categories: ['featured', 'series'],
      badge: '3D 奇幻正片 · 2分27秒',
      title: '《永夜之契约 · 月华继承者》正片',
      subtitle: '长篇 3D 哥特美学 · 多主角跨景锁脸与电影级布光',
      poster: 'assets/drama/yongye-yueli-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/yongye-yueli-full.mp4',
      aspect: 'landscape',
      tags: ['3D 奇幻', '多角色锁脸', '电影美术'],
      firstPersonNote:
        '2 分 27 秒 3D 奇幻完整单集节选：自训角色模型支撑多主角跨场景稳定输出。',
    },
    {
      id: 'fengbu-cinema',
      categories: ['featured', 'series'],
      badge: '超写实人文 · 31s',
      title: '《缝补》超写实人文镜头节选',
      subtitle: '接近实拍电影摄影机质感 · 真实肤质皱纹与眼神光',
      poster: 'assets/drama/fengbu-cinema-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/fengbu-cinema-reel.mp4',
      aspect: 'landscape',
      tags: ['超写实影调', '微表情特写', '实拍质感'],
      firstPersonNote:
        '31 秒人文情绪特写节选：聚焦眼神光、皮肤肌理与无声落泪转场的电影实拍质感。',
    },
    {
      id: 'rainy-alley-action',
      categories: ['suspense'],
      badge: '动作三镜连切 · 22s',
      title: '《雨夜暗巷》动作悬疑三镜连切',
      subtitle: '三段连续镜头服化道、雨滴物理与冷暖街灯严丝合缝',
      poster: 'assets/drama/rainy-alley-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/rainy-alley-reel.mp4',
      aspect: 'landscape',
      tags: ['雨夜布光', '三镜连贯', '动作张力'],
      firstPersonNote:
        '22 秒雨夜暗巷三镜连切：展示复杂雨夜光影、角色统一与台词动作卡点。',
    },
    {
      id: 'convenience-store-suspense',
      categories: ['suspense'],
      badge: '悬疑实片 · 10s',
      title: '《雨夜便利店》都市悬疑节选',
      subtitle: '窗外暴雨警灯闪烁 · 克制微表情与自然中文对白',
      poster: 'assets/drama/convenience-store-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/convenience-store-reel.mp4',
      aspect: 'landscape',
      tags: ['真人级演技', '自然口型', '悬疑氛围'],
      firstPersonNote:
        '10 秒都市悬疑实片节选：暴雨警灯、红光灯带与店员微表情协同叙事。',
    },
    {
      id: 'yongye-ep3-full',
      categories: ['series'],
      badge: '第 3 集正片 · 2 分钟',
      title: '《永夜之契约》第 3 集完整正片',
      subtitle: '月下古堡双主角跨集稳锁脸 · 完整配音配乐交付',
      poster: 'assets/drama/yongye-ep3-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/yongye-ep3-full.mp4',
      aspect: 'landscape',
      tags: ['完整单集', '双主角锁脸', '暗黑奇幻'],
      firstPersonNote:
        '第 3 集完整正片节选：验证 3D 连续剧跨集双主角面容一致性与完整视听交付。',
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
      tags: ['宏大场景', '多角色群像', '连续剧产能'],
      firstPersonNote:
        '从近 6 分钟原片截取的 75 秒高潮节选，展现大场面群像与长篇连续剧承制力。',
    },
    {
      id: 'yongye-prologue-reel',
      categories: ['series'],
      badge: '序章高光 · 55s',
      title: '《永夜之契约》序章 · 符文之子',
      subtitle: '微距柔光肤质与发光符文自然融合 · 开篇立住全剧悬念',
      poster: 'assets/drama/yongye-prologue-poster.jpg',
      mediaType: 'video',
      mediaSrc: 'assets/drama/yongye-prologue-reel.mp4',
      aspect: 'landscape',
      tags: ['奇幻光效', '细腻肤质', '开篇钩子'],
      firstPersonNote:
        '55 秒序章节选：重点检验近景肤质细节、柔和布光与奇幻光效融合度。',
    },
  ],

  // 原创剧本独立专馆（《守灯人》一镜一语与 6 帧圣经 + 实操提示词 + 《林晚》导演剧本 + 意象回响 + 立项归档）
  directorLab: {
    pill: '原创剧本独立专馆 · 一镜一语 × 实操提示词 × 导演总纲',
    title: '原创剧本与镜头语言档案（《守灯人》&《我叫林晚，不叫招娣》）',
    subtitle: '点击左侧切换一镜一语、实操提示词、导演剧本与意象回响，右侧同步检视《守灯人》6 帧高清视觉圣经。',
    lensBreakdown: [
      {
        code: 'S01 · 空间信息差',
        title: '雨后积水异常倒影：现实无人，水中有人',
        language: '锁定老城门脸“左门右窗”真实坐标，柜台暖灯与室外冷雨严格分区，用现实与倒影的反差一秒立住悬疑钩子。',
        rule: '物理纪律：暖光归属真实灯位，绝不镜像素材凑图。',
        img: 'assets/drama/shoudengren-s01-reflection.jpg',
        cap: '《守灯人》S01 · 左门右窗坐标锁死 + 积水异常倒影',
      },
      {
        code: 'S02 · 声源与物证',
        title: '馆内闭门铜铃：保留门缝门框作“门未开而铃响”实证',
        language: '从前厅内侧仰拍门扇上沿铜铃，带出紧闭门缝与窗外雨丝，不做违背物理的穿墙推进。',
        rule: '剪辑纪律：外景到内景采用声先直切，室内左右按真实坐标自然反转。',
        img: 'assets/drama/shoudengren-s02-bell.jpg',
        cap: '《守灯人》S02 · 门内上沿铜铃 + 紧闭门缝物证帧',
      },
      {
        code: 'S05 · 85mm 克制凝视',
        title: '男主眼平近景：头稳如石，仅靠眼球转向释放压迫感',
        language: '85mm 近景置于左 38%，右侧留低细节暗部；不微笑、不转头，仅末段视线转入镜头对视。',
        rule: '审片红线：换脸、双瞳失焦、头颈乱动或表情失控一律打回重做。',
        img: 'assets/drama/shoudengren-s05-gaze.jpg',
        cap: '《守灯人》S05 · 85mm 左 38% 冷静直视镜头',
      },
      {
        code: 'S02B · 四格连贯分镜',
        title: '角色、道具与空间圣经锁死：跨镜头零跳戏',
        language: '先建《全剧视觉圣经》锁死人物面孔、灰毛衣与裂纹瓷灯位置，再配首尾帧约束把单帧连成电影。',
        rule: '核心顺序：先定空间与动线，再定机位与提示词。',
        img: 'assets/drama/shoudengren-storyboard.jpg',
        cap: '《守灯人》第二场 · 四格电影级连贯分镜',
      },
    ],
    promptFormula: '[人物锁定标签] + [世界坐标与主体] + [焦段/景别] + [受控微动作] + [真实光源归属] + [统一影调后缀] + [退回红线]',
    realPrompts: [
      {
        tag: '本地实操 · 《守灯人》S05 首帧生图提示词',
        text: '为《守灯人》S05 制作无字 16:9 电影近景。沿用人物圣经与前厅参考，完全锁死同一脸型、五官比例、深色眼眸、侧分黑发与灰色圆领针织毛衣。85mm 眼平近景，男主居左 38%，右侧留暗背景。头朝镜头但目光左偏 15 度，闭嘴、平静警觉；柜台暖灯勾轮廓，室外冷雨光扫暗部。',
      },
      {
        tag: '本地实操 · 《守灯人》S05 尾帧微距眼球控制提示词',
        text: '只编辑已确认 S05 首帧中两眼的注视方向，使男主平静地直视摄影镜头。严格保持眼型、瞳孔色、面孔、头部角度、发型、毛衣、背景与光影不变。不抬头、不转头、不笑，输出同尺寸无字单帧。',
      },
      {
        tag: '本地实操 · 60 集写实漫剧统一风格与负面约束',
        text: '【正向后缀】写实电影质感，35mm 胶片颗粒，浅景深，中国西南城镇，低饱和湿冷写实，真实皮肤纹理，无水印。【负面拦截】夸张磨皮、塑料肌理、乱码文字、穿帮光源、镜像翻转。【色彩克制】全剧正红仅赋予三件核心道具。',
      },
    ],
    scriptTitle: '《我叫林晚，不叫招娣》· 60 集竖屏导演总纲与第 1 集实读',
    logline: '导演总原则「竖屏 9:16 就是一扇门」：三条时间线三种拍法（现在手持呼吸感 / 童年 1 米低机位 / 成年冰冷轨道），全剧希区柯克变焦与全静音各限用三次。',
    visualFrames: [
      { src: 'assets/drama/shoudengren-s01-reflection.jpg', caption: '《守灯人》S01 · 雨后积水异常倒影' },
      { src: 'assets/drama/shoudengren-s02-bell.jpg', caption: '《守灯人》S02 · 馆内闭门铜铃实证' },
      { src: 'assets/drama/shoudengren-s05-gaze.jpg', caption: '《守灯人》S05 · 85mm 眼神对视控制' },
      { src: 'assets/drama/shoudengren-storyboard.jpg', caption: '《守灯人》第二场 · 四格电影分镜' },
      { src: 'assets/drama/shoudengren-char-c01.jpg', caption: '《守灯人》C01 · 沈清角色视觉圣经' },
      { src: 'assets/drama/shoudengren-scene-s01.jpg', caption: '《守灯人》S01A · 老城前厅光影设定' },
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
      { title: '《守灯人》24 章原创悬疑小说 & 视觉圣经', meta: '全剧角色/场景空间地图、四格分镜、逐镜提示词卡与审片红线' },
      { title: '《我叫林晚，不叫招娣》60 集竖屏真人漫剧', meta: '原著约 4.3 万字 · 导演视听总纲 + 60 集大纲 + 前 12 集剧本 + 前 24 集分镜' },
      { title: '《缝补》完整六章小说校准 & 导演分镜', meta: '五重视觉母题全书校准 + 第 1 集实片成片' },
      { title: '《迟问·底片证人》&《零余者·第一季》', meta: '原创悬疑实拍剧本与长篇系列稿，支持平台深度改编合作' },
    ],
  },

  // 某黄金珠宝品牌 · 商业大片与微信小程序闭环（精简文案，脱敏展示）
  brandWorks: [
    {
      id: 'jewelry-dynamic',
      badge: '动感商业大片 · 43s',
      title: '黄金珠宝 · 动感高奢宣传片',
      subtitle: '黑曜石微距流光 · 金属折射质感与卡点剪辑',
      poster: 'assets/jewelry/jewelry-dynamic-poster.jpg',
      thumbPos: '50% 50%',
      mediaType: 'video',
      mediaSrc: 'assets/jewelry/jewelry-promo-dynamic.mp4',
      aspect: 'portrait',
      tags: ['商业大片', '金属流光', '低成本上新'],
      firstPersonNote:
        '43 秒动感商业成片节选：替代高昂棚拍，精准把控金属光泽与镜头节奏。（客户品牌已脱敏）',
      gallery: [
        { src: 'assets/jewelry/jewelry-model-01.jpg', caption: '同模精修 · 双吊坠款' },
        { src: 'assets/jewelry/jewelry-model-02.jpg', caption: '同模精修 · 圆筒流苏款' },
        { src: 'assets/jewelry/jewelry-model-03.jpg', caption: '同模精修 · 白钻花形款' },
        { src: 'assets/jewelry/jewelry-model-04.jpg', caption: '同模精修 · 红宝花形款' },
      ],
    },
    {
      id: 'jewelry-gentle',
      badge: '温柔旁白版 · 28s',
      title: '黄金珠宝 · 情感种草旁白片',
      subtitle: 'A/B 双情绪交付 · 适配多渠道投放与私域转化',
      poster: 'assets/jewelry/jewelry-model-03.jpg',
      thumbPos: '50% 58%',
      mediaType: 'video',
      mediaSrc: 'assets/jewelry/jewelry-promo-gentle.mp4',
      aspect: 'portrait',
      tags: ['A/B 双版', '情感种草', '高转化'],
      firstPersonNote:
        '28 秒温柔轻奢旁白版，与动感版组合测投，直接提升私域咨单率。（客户品牌已脱敏）',
    },
    {
      id: 'jewelry-miniprogram',
      badge: '微信小程序定制 · 已脱敏',
      title: '品牌定制微信小程序 · 线上展厅',
      subtitle: '红金高定 UI · 筛选、单品详情与专属顾问一键闭环',
      poster: 'assets/jewelry/jewelry-mp-home.jpg',
      thumbStyle: 'phone-stage crimson-stage',
      mediaType: 'video',
      mediaSrc: 'assets/jewelry/jewelry-mp-scroll.mp4',
      aspect: 'portrait',
      tags: ['微信小程序', '前后端自控', '私域闭环'],
      firstPersonNote:
        '配套定制微信小程序实录：把短视频公域流量直接沉淀进商家私域展厅。（界面已脱敏）',
      gallery: [
        { src: 'assets/jewelry/jewelry-mp-home.jpg', caption: '小程序首页（已脱敏）' },
        { src: 'assets/jewelry/jewelry-mp-catalog.jpg', caption: '精选首饰画廊（已脱敏）' },
        { src: 'assets/jewelry/jewelry-mp-product.jpg', caption: '单品详情与顾问入口（已脱敏）' },
      ],
    },
  ],

  // 原创歌曲黑胶声波舞台（100% 保持 V5 原样，一行不改！）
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

  // 全模型与工程武器库矩阵（精炼去废话）
  modelArsenal: [
    {
      code: '01 · 多模型协同大脑',
      title: '按场景调最优模型组合',
      tools: ['GPT', 'Claude', 'Gemini', 'DeepSeek', 'Kimi', 'Grok', 'Antigravity', 'Codex'],
      roi: '策划、开发、推理与独立复检分工协作，稳定防幻觉。',
    },
    {
      code: '02 · 影视与三维视觉产线',
      title: '跨平台电影级视觉精切',
      tools: ['ComfyUI', 'LibTV', '可灵', '即梦', 'Runway', '自训 LoRA', 'Blender 3D', 'Remotion'],
      roi: '稳锁人设、控死坐标与布光，低预算产出高奢大片与连续剧。',
    },
    {
      code: '03 · 24h 云端自动与全栈交付',
      title: '手机端随时掌控业务闭环',
      tools: ['Harness 工作台', 'Hermes 复检', '24h 云端自动流', '专业爬虫回流', '数据管理台', 'APP / 小程序'],
      roi: '把发布、爬虫、日报与运营做成 24h 自动产线，一人顶整队。',
    },
  ],

  // 4 大核心技术交付支柱（精炼短句）
  engineeringPillars: [
    { code: '24H CLOUD', title: '手机云端全自动运营', desc: '爬虫抓取、数据回流、自动剪辑发布与日报定时推送。', service: '24h 云端自动运营 / 爬虫与数据管理台' },
    { code: 'DATA CONSOLE', title: '专业数据与经营管理台', desc: '多源采集清洗、实时对账与股票级数据大屏架构。', service: '24h 云端自动运营 / 爬虫与数据管理台' },
    { code: 'APP & MINIAPP', title: '定制 APP 与小程序上线', desc: '高定 UI、后端接口、云端鉴权到真机上线一人全控。', service: '定制 APP 上线 / 微信小程序' },
    { code: 'HARNESS OPS', title: '多模型工作台与红线复检', desc: '封装防幻觉门禁、语音建卡与多工具自动联动流水线。', service: '企业 AI 工作流 / 长期技术顾问' },
  ],

  // 技术与定制核心双实录视频（接入 27 屏 AI 工作台 · Harness 1080p 真机连贯交互录屏 + 22s 手机 APP 演示视频）
  techWorks: [
    {
      id: 'harness-workbench',
      badge: '103s 双向真声对话 · 3D代码实时实录',
      title: '自研 AI 工作台 · Harness（本人真声对话 × 代码联动 3D 真机录屏）',
      subtitle: '实时语音问答 → 微信/飞书消息自动入卡 & 平台新活动 → 右侧敲代码实时驱动 Blender 3D / 锁脸 / 钻戒 / 剪辑对比',
      poster: 'assets/tech/harness-02-blender-live.jpg',
      thumbPos: '50% 42%',
      mediaType: 'video',
      mediaSrc: 'assets/tech/harness-full-pipeline-demo.mp4',
      aspect: 'landscape',
      tags: ['本人真声×AI管家全双工', '敲代码实时驱动3D与剪辑对比', '微信飞书协同与防泄密水印'],
      firstPersonNote:
        '103 秒 1080p 全真双声道对话桌面实操录屏：本人语音唤醒 AI 管家巡检后台、桌面拉起微信与飞书自动提取客户语音修改意见入卡、同步平台今日新上高预算商单与国际赛事，并在项目中心右侧实时注入代码同步驱动 Blender 三维灯光提亮、ComfyUI 99.4% 锁脸拉杆对比、3D 钻戒火彩提亮对比与 Remotion 双画幅剪辑调色对比，最终一键加防泄密水印飞书回传客户。',
      gallery: [
        { src: 'assets/tech/harness-01-voice-home.jpg', caption: '首页 · 全双工实时语音调度中心' },
        { src: 'assets/tech/harness-02-blender-live.jpg', caption: '项目中心 P-001 · 鼠标实时操控 Blender 4.2 三维机位与灯光' },
        { src: 'assets/tech/harness-03-comfyui-live.jpg', caption: '项目中心 P-001 · 一键秒切 ComfyUI + AutoDL 节点画布锁脸采样' },
        { src: 'assets/tech/harness-04-jewelry-kling.jpg', caption: '项目中心 P-003 · 3D 高定钻戒 × 可灵 1.6 鼠标手绘金色运镜轨迹' },
        { src: 'assets/tech/harness-05-drama-bible.jpg', caption: 'AI 漫剧中心 · 《守灯人》四项同屏角色卡与空间平面机位图' },
        { src: 'assets/tech/harness-06-commercial-pipeline.jpg', caption: '商单制作中心 · 五道商单工序流水线与防泄密水印硬门禁' },
      ],
    },
    {
      id: 'custom-system',
      badge: '22s APP 功能演示 · 已脱敏',
      title: '24h 手机云端全自动定制 APP',
      subtitle: '今日进度 → 一键日报 → 抖音 3 条自动剪辑发布 → 数据回流校验 → 语音直达总部',
      poster: 'assets/tech/custom-system-ui.jpg',
      thumbStyle: 'phone-stage cyber-stage',
      mediaType: 'video',
      mediaSrc: 'assets/tech/custom-app-demo.mp4',
      aspect: 'portrait',
      tags: ['24h 云端自动', '抖音自动剪辑', '数据回流校验'],
      firstPersonNote:
        '22 秒手机端真实交互功能演示（界面已脱敏）：展示今日进度跟踪、多平台运营日报自动生成、3 条抖音视频自动剪辑发布、昨日数据 100% 回流校验与底部语音指令直达总部。',
      gallery: [
        { src: 'assets/tech/custom-system-ui.jpg', caption: '移动端业务总控台首页（已脱敏）' },
      ],
    },
  ],

  // 发光神经链路沙盘 4 个核心工程治理机制（保留护城河 + 兼容语义偏差校验）
  neuralNodes: [
    {
      id: 'hallucination',
      label: '防幻觉硬门禁',
      code: '核心机制 01 · 防幻觉校验',
      title: '只认实测画面与代码，拒绝口头“已完成”',
      body: '所有交付绑定可运行系统、实机录屏或逐帧画面验收，自动拦截半成品与虚构结果。',
    },
    {
      id: 'drift',
      label: '语义偏差拦截',
      code: '核心机制 02 · 语义偏差拦截',
      title: '语义偏差拦截：开工锁死要求，模糊必问绝不瞎猜',
      body: '开工前把调性、禁用红线和目标写入防篡改锁，每步自动比对原始意图，确保成品不跑偏。',
    },
    {
      id: 'multimodel',
      label: '多模型互作复检',
      code: '核心机制 03 · 多模型互作',
      title: '多模型平权互作：专长分工 + 独立复检制衡',
      body: '剧本、生图、精切与前后端拆给最优模型协同，配独立复检与无损交接，长周期质量不衰减。',
    },
    {
      id: 'auto-biz',
      label: '商业自动流产线',
      code: '核心机制 04 · 自动流落地',
      title: '把重复人工变成省钱、稳定的自动化产线',
      body: '定制语音建卡、批量内容生产、自动剪辑发布与商业获客工具流，一人跑出整队产能。',
    },
  ],

  // 透明 4 步合作流程
  cooperationSteps: [
    { step: '01', title: '30 秒提交需求', desc: '选合作方向，留微信或电话，简述行业与目标。' },
    { step: '02', title: '免费评估与试片', desc: '本人亲自沟通拆解、给透明报价与排期，支持先试片。' },
    { step: '03', title: '定金开工精切', desc: '关键节点同步对比图与实机录屏，全程可视透明。' },
    { step: '04', title: '双端验收护航', desc: '交付逐帧过检成品或上线系统，支持长期迭代维护。' },
  ],

  // 30 秒合作方向选择
  serviceOptions: [
    'AI 漫剧 / 悬疑短剧与原创剧本',
    '黄金珠宝 / 品牌高奢商业宣传片',
    '定制 APP 上线 / 微信小程序',
    '24h 云端自动运营 / 爬虫与数据管理台',
    '企业 AI 工作流 / 长期技术顾问',
  ],
};
