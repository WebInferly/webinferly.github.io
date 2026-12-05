import { FaXTwitter } from 'react-icons/fa6'

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#f2bcb4]/10 bg-[#0b0807]/90 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[76px] w-[min(1190px,calc(100%-32px))] items-center justify-between min-[761px]:w-[min(1190px,calc(100%-48px))] max-[760px]:min-h-[66px]">
        <a className="inline-flex items-center gap-2.5 whitespace-nowrap text-[#fff7f6] no-underline" href="#top" aria-label="Shizuka Bot home">
          <img className="size-9 rounded-full border border-accent-red/60 object-cover max-[760px]:size-8" src="/static/shizukabot.webp" alt="" />
          <span className="text-2xl font-extrabold tracking-[-.045em]">HackLLM</span>
        </a>

        <nav className="ml-auto flex items-center gap-7 font-mono text-[10px] uppercase tracking-[.075em] text-[#b7a9a9] max-[480px]:gap-4" aria-label="Main navigation">
          <a className="transition-colors hover:text-accent-red" href="#faq">FAQ</a>
          <a className="inline-flex items-center gap-2 transition-colors hover:text-accent-red" href="https://x.com/shizuka_ai_bot" target="_blank" rel="noopener noreferrer" aria-label="Shizuka Bot on X">
            <FaXTwitter className="size-3.5" aria-hidden="true" /><span>Follow</span>
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
