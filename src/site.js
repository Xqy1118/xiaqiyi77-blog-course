// 站点文案与静态内容。文章在 posts.js 里，这里不重复。
// 改这一个文件就能换名字、换导航、换作品和关于页。

export const site = {
  name: '77',
  latin: 'NOTES & WORKS',
  kicker: 'Personal Blog',
  est: 2026,
  title: '你好，我是 77。',
  typewriter: ['写代码。', '写随笔。', '拆解工具。', '记录踩坑。', '偶尔吐槽。'],
  tagline:
    '一个学生的编程学习记录：从高中写下的第一行 C++，到现在折腾的前端与小工具。这里没有推荐算法，只有按时间排好的笔记和一颗爱折腾的心。',

  nav: [
    { id: 'home', label: '首页', href: '#/' },
    { id: 'blog', label: '文章', href: '#/blog' },
    { id: 'projects', label: '作品集', href: '#/projects' },
    { id: 'about', label: '关于我', href: '#/about' },
  ],

  // 首页图辑：四张，用的是 photos/ 下同名的 jpg
  gallery: [
    { photo: 'gallery-1', caption: '日常切片 · 01' },
    { photo: 'gallery-2', caption: '日常切片 · 02' },
    { photo: 'gallery-3', caption: '日常切片 · 03' },
    { photo: 'gallery-4', caption: '日常切片 · 04' },
  ],

  // 作品集。link 留空就不显示「查看源码」。
  projects: [
    {
      name: '往前走，别回头',
      description:
        '一款用 TypeScript 写的网页小游戏，名字就是它的信条：往前走，别回头。课余时间边学边做的作品。',
      tech: ['TypeScript', 'JavaScript'],
      year: 2026,
      status: '试验田',
      hue: 4,
      photo: 'proj-game',
    },
    {
      name: 'paperfeed',
      description:
        '一个极简 RSS 阅读器：无账号、无推荐算法，订阅列表存在一个 JSON 文件里，打开就能读。周末项目，慢慢长成了我每天打开的第一个页面。',
      tech: ['React', 'TypeScript', 'Vite'],
      year: 2026,
      status: '维护中',
      hue: 4,
      photo: 'proj-paperfeed',
      link: 'https://github.com',
    },
    {
      name: 'dotcli',
      description:
        '管理 dotfiles 的命令行小工具：一条命令把新机器配置成熟悉的样子，支持多机器配置 diff。写它的动机纯粹是受不了每换一次电脑就要配一下午环境。',
      tech: ['Rust', 'Clap', 'Serde'],
      year: 2025,
      status: '维护中',
      hue: 150,
      photo: 'proj-dotcli',
      link: 'https://github.com',
    },
    {
      name: 'glyph-playground',
      description:
        '字体渲染试验场：在浏览器里实时调整可变字体参数、对比中英文混排效果。本来是给自己排版文章用的，后来成了演示 CSS 字体特性的教具。',
      tech: ['Vue', 'Canvas', 'Variable Fonts'],
      year: 2025,
      status: '试验田',
      hue: 250,
      photo: 'proj-glyph',
    },
    {
      name: 'half-hour',
      description:
        '半小时定时盒：一个只做一件事的网页倒计时器，全屏、大字、没有设置项。给「再说五分钟就睡觉」的自己用的。',
      tech: ['Svelte', 'Web Audio'],
      year: 2024,
      status: '已完结',
      hue: 35,
      photo: 'proj-halfhour',
      link: 'https://github.com',
    },
  ],

  about: {
    lead: [
      '我是 77，一个还在上学的学生。写代码这件事是从高中信息课开始的，一路从 C++ 走到了前端。',
      '这个站是我课余自己写的：没有后台，没有框架，加一篇文章就是往 posts.js 里加一个对象。',
    ],
    timeline: [
      { year: '高一', text: '信息课上第一次接触计算机和 C++，写出了人生第一个程序——一个黑窗口里的九九乘法表。' },
      { year: '高中', text: '课后抱着教材啃 C++，从循环判断到数组指针，慢慢摸到算法和数据结构的门。' },
      { year: '现在', text: '作为学生继续学计算机，课余时间折腾前端和小工具，搭了这个博客记录学习过程。' },
      { year: '接下来', text: '想把数据结构和算法基础打牢，同时多做几个完整的小项目。' },
    ],
    tracks: [
      { name: 'C++ 与算法', desc: '入门的第一门语言，正在啃数据结构和算法基础。' },
      { name: '前端与网页', desc: '课余自学的方向，这个博客就是练手作品之一。' },
      { name: '学习笔记', desc: '把学过的东西写下来，写清楚才算真学会。' },
    ],
    closing: '这里不设评论区，但我的邮箱永远开着。',
  },

  links: [
    { label: 'GitHub', href: 'https://github.com', icon: 'github' },
    { label: 'hi@77.blog', href: 'mailto:hi@77.blog', icon: 'mail' },
    { label: '订阅文章', href: '/feed.xml', icon: 'feed' },
  ],
};
