import { useState } from 'react'

export function Subscribe() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      // 模拟订阅成功
      const btn = (e.target as HTMLFormElement).querySelector('button')
      if (btn) {
        btn.textContent = '已订阅 ✓'
        btn.setAttribute('disabled', 'true')
        setTimeout(() => {
          btn.textContent = '订阅'
          btn.removeAttribute('disabled')
          setEmail('')
        }, 2500)
      }
    }
  }

  return (
    <section id="subscribe" className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-2xl text-center reveal">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
          订阅更新
        </h2>
        <p className="mt-4 text-lg text-white/70">
          新文章发布时收到邮件通知，不发垃圾邮件。
        </p>

        {/* 邮箱输入组 */}
        <form onSubmit={handleSubmit} className="mt-8 inline-flex flex-col gap-3 sm:flex-row sm:items-center sm:rounded-full sm:bg-white sm:p-1.5">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="输入你的邮箱"
            className="w-full rounded-full bg-white px-5 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none sm:w-64 sm:rounded-none sm:bg-transparent sm:px-4 sm:py-2.5"
          />
          <button
            type="submit"
            className="cta-gradient rounded-full px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90 sm:py-2.5"
          >
            订阅
          </button>
        </form>
      </div>
    </section>
  )
}
