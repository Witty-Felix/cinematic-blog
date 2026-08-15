import { Clock } from 'lucide-react'
import { blogPosts } from '../data/blogPosts'

export function BlogList() {
  return (
    <section id="blog" className="bg-[#0A0A0A] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-6xl">
        {/* 区块标题 */}
        <div className="mb-8 sm:mb-12 reveal">
          <span className="text-xs uppercase tracking-widest text-[#E8B86D]">
            Blog
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            最新文章
          </h2>
        </div>

        {/* 文章网格 */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <article
              key={post.slug}
              className="reveal group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg transition-all duration-300 hover:border-[#E8B86D]/30"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              {/* 封面图 */}
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={post.cover}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* 内容区 */}
              <div className="p-5 sm:p-6">
                {/* 标签 */}
                <div className="mb-3 flex items-center gap-2">
                  <span className="rounded-full bg-[#E8B86D]/12 px-3 py-1 text-xs font-medium text-[#E8B86D]">
                    {post.category}
                  </span>
                  <span className="text-xs text-white/40">{post.date}</span>
                </div>

                {/* 标题 */}
                <h3 className="text-xl font-semibold leading-snug transition-colors group-hover:text-[#E8B86D]">
                  {post.title}
                </h3>

                {/* 摘要 */}
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/70">
                  {post.excerpt}
                </p>

                {/* 阅读时间 */}
                <div className="mt-4 flex items-center gap-2 text-xs text-white/40">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{post.readTime} 分钟阅读</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
