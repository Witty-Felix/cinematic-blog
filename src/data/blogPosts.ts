export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: number
  cover: string
  content: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'cinematic-scroll-website',
    title: '构建电影感滚动网站：从概念到实现',
    excerpt: '探索如何用 GSAP ScrollTrigger 和视频帧映射技术，打造令人难忘的滚动驱动动效体验。',
    category: '前端工程',
    date: '2026.08.10',
    readTime: 8,
    cover: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80',
    content: [
      '当用户第一次进入你的网站，前 3 秒的视觉冲击决定了他们是否会继续探索。电影感滚动动效不仅仅是一个炫技的手段——它是一种叙事方式，让用户在滚动中成为故事的一部分。',
      '核心原理很简单：将页面滚动进度（0 到 1）映射到视频的 currentTime 属性。用户每滚动一像素，视频就前进一帧。配合 GSAP ScrollTrigger 的 scrub 参数，可以让这种映射变得丝滑自然，而非生硬跳跃。',
      '移动端的降级策略同样重要。当设备性能不足以驱动视频帧映射时，自动切换为视频自动播放 + 普通滚动是最稳妥的方案。始终记得用 prefers-reduced-motion 媒体查询为有特殊需求的用户提供静态海报图替代方案。',
    ],
  },
  {
    slug: 'react-performance-guide',
    title: 'React 性能优化实战指南',
    excerpt: '从 useMemo 到 React Compiler，系统梳理 React 应用的性能优化策略与实战经验。',
    category: '性能优化',
    date: '2026.08.05',
    readTime: 12,
    cover: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80',
    content: [
      'React 性能优化不是一次性的工作，而是一个持续的过程。从组件粒度的 memoization 到 bundle 层面的代码分割，每一层都有对应的优化策略。',
      'useMemo 和 useCallback 是最常用的优化手段，但过度使用反而会增加内存开销。正确的做法是：只在确实有性能瓶颈的地方使用，而不是预防性地包裹每一个函数。',
      'React Compiler 的出现改变了很多最佳实践。它能在编译时自动插入 memoization，让开发者专注于业务逻辑而非手动优化。但理解底层原理依然重要——编译器不是银弹。',
    ],
  },
  {
    slug: 'design-system-from-scratch',
    title: '设计系统：从零到一的搭建心得',
    excerpt: '如何从团队实际需求出发，构建一套实用、可维护、可持续演进的设计令牌体系。',
    category: '设计系统',
    date: '2026.07.28',
    readTime: 10,
    cover: 'https://images.unsplash.com/photo-1561070791-2526d30994b8?w=1600&q=80',
    content: [
      '设计系统不是组件库的另一个名字。它是团队对视觉语言、交互模式和工程规范的共识，是产品迭代的加速器而非瓶颈。',
      '从 Design Tokens 开始是正确的选择。颜色、字体、间距、圆角——这些基础令牌定义了系统的 DNA。一旦令牌稳定，上层的组件就有了坚实的地基。',
      '可维护性比完整性更重要。一个有 20 个精心设计的组件、文档清晰、测试覆盖的系统，远胜于一个有 200 个组件但混乱不堪的"组件仓库"。',
    ],
  },
  {
    slug: 'tailwind-css-pro-tips',
    title: 'Tailwind CSS 进阶技巧：写出更优雅的工具类',
    excerpt: '深入 Tailwind 的自定义配置、组合模式与性能优化，让你的 CSS 工作流更上一层楼。',
    category: '前端工程',
    date: '2026.07.20',
    readTime: 6,
    cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&q=80',
    content: [
      'Tailwind CSS 的核心思想不是"写更少的 CSS"，而是"用约束驱动设计"。当你只能在预定义的 spacing scale 中选择值时，视觉一致性自然就建立了。',
      '@apply 指令是一把双刃剑。在提取重复模式时很有用，但过度使用会让你的 CSS 变得难以追踪。原则是：只在组件级别的抽象中使用 @apply，而不是在每个页面里都用。',
    ],
  },
  {
    slug: 'gsap-animation-mastery',
    title: 'GSAP 动画精通：从基础到高级技巧',
    excerpt: '掌握 GSAP 的 Timeline、ScrollTrigger 和 stagger，创造专业级的网页动画体验。',
    category: '前端工程',
    date: '2026.07.12',
    readTime: 9,
    cover: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1600&q=80',
    content: [
      'GSAP 的 Timeline 是动画编排的核心。通过链式调用，你可以精确控制每个动画的起始时间、持续时间和重叠方式，创造出流畅的编排效果。',
      'ScrollTrigger 的 scrub 参数是实现滚动驱动动画的关键。设置为 true 时动画会紧跟滚动，设置为数字（如 1）时则会有 1 秒的平滑延迟，让体验更加丝滑。',
    ],
  },
  {
    slug: 'typescript-advanced-patterns',
    title: 'TypeScript 高级模式：类型体操实战',
    excerpt: '从条件类型到模板字面量类型，探索 TypeScript 类型系统的深层能力。',
    category: '前端工程',
    date: '2026.07.05',
    readTime: 11,
    cover: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600&q=80',
    content: [
      'TypeScript 的类型系统是图灵完备的，这意味着你可以在类型层面做几乎任何计算。但"能做"不代表"应该做"——类型体操的边界在于可读性和可维护性。',
      '条件类型（Conditional Types）是最强大的类型工具之一。结合 infer 关键字，你可以从复杂类型中提取出你需要的部分，实现高度灵活的类型推导。',
    ],
  },
  {
    slug: 'thoughts-future-of-generative-art',
    title: 'The Future of Generative Art in 2026',
    excerpt: 'How AI-assisted creative tools are reshaping the boundaries of what a designer can produce alone.',
    category: 'Thoughts',
    date: '2026.02.13',
    readTime: 6,
    cover: 'https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=800&q=80',
    content: [
      '生成式艺术不再是设计师的"辅助工具"，而是成为了新的创作伙伴。2026 年的关键变化是：设计师不再需要从零开始构思每一个细节，而是可以在更高的抽象层级上定义意图，让模型去探索具体的视觉实现。',
      '但这并不意味设计师的角色被削弱——恰恰相反。判断力、审美筛选、跨媒介的迁移能力变得更加重要。当 100 个版本都能在一秒钟内生成时，选择哪个、为什么选择，才是真正的价值所在。',
    ],
  },
  {
    slug: 'thoughts-psychology-of-minimalist-motion',
    title: 'The Psychology of Minimalist Motion',
    excerpt: 'Why the smallest gestures often communicate the most — a study of restraint in interface animation.',
    category: 'Thoughts',
    date: '2026.02.03',
    readTime: 6,
    cover: 'https://images.unsplash.com/photo-1614851099175-e5b30eb6f696?w=800&q=80',
    content: [
      '极简动效的核心不是"少做"，而是"只做必要的"。每一个动画都应该回答一个问题：如果没有它，用户会困惑吗？如果答案是不会，那就把它删掉。',
      '有趣的是，最成功的极简动效往往让人感觉不到动效的存在——它们与界面融为一体，成为视觉语言的一部分，而不是被刻意关注的"特效"。',
    ],
  },
]
