import { MainframeHero } from './components/MainframeHero'
import { BlogList } from './components/BlogList'
import { About } from './components/About'
import { Subscribe } from './components/Subscribe'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="bg-white">
      <main>
        {/* 第一页：Mainframe 交互式 Hero */}
        <MainframeHero />

        {/* 第二页：博客列表 */}
        <BlogList />

        {/* 第三页：关于我 */}
        <About />

        {/* 订阅 CTA */}
        <Subscribe />
      </main>
      <Footer />
    </div>
  )
}

export default App
