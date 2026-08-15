export function About() {
  const skills = ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Three.js', 'Figma', 'Next.js', 'Node.js']

  return (
    <section id="about" className="bg-[#141414] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
          {/* 左：个人照片 */}
          <div className="reveal lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&q=80"
                alt="个人照片"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* 右：介绍 */}
          <div className="reveal lg:col-span-7">
            <span className="text-xs uppercase tracking-widest text-[#E8B86D]">
              About
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              关于我
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-white/70">
              <p>
                我是榛佑，一名前端开发者与交互设计爱好者。相信好的产品来自对细节的执着追求，
                从一行代码到一个动画曲线，都值得反复打磨。
              </p>
              <p>
                这个博客记录了我在技术探索和设计实践中的思考与心得。从电影感滚动动效到设计系统架构，
                每篇文章都是一次深度探索的结晶。
              </p>
              <p>
                如果你对前端工程、动效设计或个人成长感兴趣，欢迎一起交流。
              </p>
            </div>

            {/* 技能标签 */}
            <div className="mt-8 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur-lg transition-colors hover:bg-white/10 hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
