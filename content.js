// ═══════════════════════════════════════════════════════════════
//  Lumen 掌中光 · 网站里的所有文字都在这个文件里
//  只改引号 '...' 里面的字；别删逗号、括号和引号。
//  \n 是换行。改完保存，刷新网页就能看到。
// ═══════════════════════════════════════════════════════════════

window.LUMEN = {
  // ─────────────────────────────────────────────────────────────
  //  这里是网站里所有的文字。改引号里的内容就行，别删逗号和括号。
  //  body 里的 \n 是换行。
  // ─────────────────────────────────────────────────────────────
  name: 'Yuxi Sun',
  nameEn: 'Yuxi Sun',
  title: '数学与计算机科学 · 软件开发',
  location: 'La Jolla, CA & Beijing, China',
  intro: 'UC San Diego 数学与计算机科学本科在读。求职意向：北京软件开发实习，可于 2027 年 6 月中旬至 9 月中旬全职实习。',
  resumePdf: '#',   // 有 PDF 简历的话填链接

  // 首页、提示语、地球开场白
  ui: {
    kicker: 'A portfolio in light · Yuxi Sun',
    title: 'Lumen',
    subtitle: '掌中光',
    copy: '小时候我们都幻想过超能力。<br>现在动动鼠标，光会听你的。',
    enter: '进入',
    footnote: '从宇宙出发，一层一层飞进我的小屋',
    startHint: '把鼠标移到亮起来的那颗光上',
    outside: '宇宙之外，还是宇宙。',
    inkDone: '你的光，留在这里了。',
    contactHint: '点亮一颗光，就能找到我',
    helloHint: '试着点一下那些「你好」',
    earth: ['这是地球。', '我们的家。', 'Pale Blue Dot'],
    // 手机版（mobile.html）用这几行替换上面对应的文字
    mobile: {
      copy: '小时候我们都幻想过超能力。<br>现在伸出手指，光会听你的。',
      enter: '轻触进入',
      startHint: '轻点亮起来的那颗光',
      guide: [
        ['轻点亮起的光', '它会告诉你'],
        ['轻点发光的门', '飞进下一层'],
        ['拖动', '转动宇宙'],
        ['双指轻触', '退回外面一层'],
        ['双击空白', '光四散，再聚回'],
        ['长按', '把光收进指尖'],
      ],
    },
    // 底部操作说明：[标题, 说明]
    guide: [
      ['移动鼠标', '划过，泛起涟漪'],
      ['拖动', '转动宇宙'],
      ['移到亮起的光上', '它会告诉你'],
      ['单击发光的门', '飞进下一层'],
      ['右键 · 滚轮向上', '退回外面一层'],
      ['空格 · 按住 G', '散开 · 聚拢'],
      ['Shift + 拖动', '写字，留下你的光'],
    ],
  },

  // 每一层的名字（英文 · 中文 · 章节）
  layers: {
    cosmos: { en: 'The Cosmos',       zh: '宇宙',       chap: '序 · Prologue' },
    galaxy: { en: 'The Milky Way',    zh: '银河系',     chap: '关于我 · About' },
    solar:  { en: 'The Solar System', zh: '太阳系',     chap: '技能 · Skills' },
    earth:  { en: 'Earth',            zh: '地球',       chap: '足迹 · Journey' },
    meadow: { en: 'The Meadow',       zh: '草地与小屋', chap: '作品 · Works' },
    hello:  { en: 'Say Hello',        zh: '你好',       chap: '联系 · Contact' },
  },

  // 第 1 层 · 宇宙
  cosmos: [
    { en: 'Curiosity', zh: '好奇心', body: '数学让我习惯问「为什么成立」，写代码让我能自己去验证。\n选 Math–CS，就是两样都想要。' },
    { en: 'Play',      zh: '玩心',   body: '我做过一个靠尖叫控制角色的游戏。\n很多点子都是从「如果这样会怎样」开始的。' },
    { en: 'Grit',      zh: '踏实',   body: '在麦当劳的高峰期站过前台，在面馆创业项目里跑过供应商。\n这些让我做事更有条理，也更能扛事。' },
  ],
  // 第 2 层 · 银河系：关于我
  galaxy: [
    { en: 'Hello',       zh: '我是谁',   body: 'Yuxi Sun\nUC San Diego 数学与计算机科学（Math–CS）本科在读\n普通话（母语），英语（流利）', meta: 'La Jolla, CA · yus125@ucsd.edu' },
    { en: 'Education',   zh: '教育',     body: 'GPA 3.9 / 4.0，预计 2029 年毕业\n相关课程：数据结构与面向对象设计、系统编程、线性代数、多元微积分、微分方程、概率论\nU.S. News 2026–27 全球大学第 23；2027 全美综合第 29，本科计算机科学第 14', meta: 'UC San Diego · Math–CS B.S.' },
    { en: 'Looking for', zh: '求职意向', body: '北京 · 软件开发实习\n可全职实习：2027 年 6 月中旬 – 9 月中旬' },
    { en: 'Honors',      zh: '荣誉',     body: 'UC San Diego VGDC Tri10Ware 游戏开发竞赛\n作品 Overflow 获玩家选择奖、最佳美术奖', meta: '2026 年 10 月' },
  ],
  // 第 3 层 · 太阳系：技能（每项一颗行星）
  solar: [
    { en: 'Java',      zh: '数据结构', body: '实现哈希表、最小堆与优先队列\n用 JUnit 写测试验证实现', meta: 'Java · JUnit' },
    { en: 'C',         zh: '系统编程', body: '指针与动态内存管理\n能编译、运行和调试课程项目\n写过堆内存分配器（见「作品」）', meta: 'C' },
    { en: 'Godot',     zh: '游戏开发', body: '玩法编程、资源整合与试玩调优\n用麦克风音量驱动角色的移动和跳跃', meta: 'Godot · GDScript' },
    { en: 'Languages', zh: '语言',     body: '普通话（母语）\n英语（流利）' },
  ],
  // 第 4 层 · 地球：足迹（gate: true 那一处是通往小屋的门）
  earth: [
    { en: 'Beijing',  zh: '北京', lat: 39.9,  lon: 116.4,  body: '麦当劳门店员工\n协作完成高峰期前台点单与后厨备餐', meta: '2025 年 9–12 月' },
    { en: 'Hefei',    zh: '合肥', lat: 31.82, lon: 117.23, body: '面馆创业项目助理\n调研原料与工艺，访谈供应商，整理选材建议', meta: '2025 年' },
    { en: 'La Jolla', zh: '拉霍亚 · 小屋所在', lat: 32.88, lon: -117.24, gate: true },
  ],
  // 第 5 层 · 草地与小屋：作品
  meadow: [
    { en: 'Overflow', zh: '团队负责人 · 主程序员', year: '2026', body: '一个用麦克风控制的平台跳跃游戏：声音越大跑得越快，在缺口处尖叫可以降低起跳门槛。\n用 Godot / GDScript 实现主要玩法，整合队友的美术和音乐；根据试玩缩短后段追逐，让现场观众更快玩完一轮。\n6 人团队，两周发布网页版，获玩家选择奖与最佳美术奖。', meta: 'UC San Diego VGDC Tri10Ware · 2026.10', url: 'https://yukiii123321.itch.io/overflow-tri10ware-2026', linkText: '在线试玩' },
    { en: 'Heap Allocator', zh: 'C 语言堆内存分配器', year: '', body: '实现堆内存的分配与回收。\n用最佳适配策略选择空闲块，支持块拆分及相邻空闲块合并。\n通过包含 20 万次随机分配与释放操作的测试。', meta: 'UC San Diego CSE 29 课程项目' },
    { en: 'Lumen', zh: '这个网站', year: '2026', body: '两万颗光点做成的个人主页，从宇宙一路飞到我的小屋。', meta: 'Three.js · Web Audio' },
  ],
  // 第 6 层 · 你好：中间的大字 + 绕着它转的各国问候
  hello: {
    center: '你好',
    centerFont: 'Noto Serif SC',   // 中间大字的字体（Google Fonts 名），可换 'ZCOOL XiaoWei'、'Ma Shan Zheng'、'Long Cang'
    centerWeight: 600,
    centerVoice: 'nihao',          // 点中间「你好」时播放 voices/nihao.m4a
    // 绕着转的问候语：text 是显示的字，voice 是 voices 文件夹里的录音文件名（不带 .m4a）
    greetings: [
      { text: 'Hello',      voice: 'hello' },
      { text: 'Bonjour',    voice: 'bonjour' },
      { text: 'こんにちは', voice: 'konnichiwa' },
      { text: 'Hola',       voice: 'hola' },
      { text: '안녕하세요', voice: 'annyeong' },
      { text: 'Ciao',       voice: 'ciao' },
      { text: 'Привет',     voice: 'privet' },
      { text: 'مرحبا',      voice: 'marhaba' },
      { text: 'नमस्ते',     voice: 'namaste' },
      { text: 'Olá',        voice: 'ola' },
    ],
  },
  // 联系方式（第 6 层底部，也会出现在纸面简历里）
  links: [
    { en: 'Email',    zh: 'yus125@ucsd.edu', url: 'mailto:yus125@ucsd.edu' },
    { en: 'LinkedIn', zh: 'LinkedIn',        url: 'https://www.linkedin.com/' },   // 换成你的主页链接
    { en: 'itch.io',  zh: '我的游戏',        url: 'https://yukiii123321.itch.io/' },
  ],
};
