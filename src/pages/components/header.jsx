import { FaXTwitter, FaGithub } from 'react-icons/fa6'

function Header() {
  return (
    <header className="sticky top-0 z-20 bg-[#0c0504]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-[min(1190px,calc(100%-32px))] items-center border-b border-[#4e211b] min-[761px]:w-[min(1190px,calc(100%-48px))]">
        <div className="shrink-0">
          <a className="inline-flex items-center gap-2.5 whitespace-nowrap text-[#fff7f6] no-underline" href="#top" aria-label="WebInferly home">
            <img className="size-9 rounded-full border border-accent-red/60 object-cover max-[760px]:size-8" src="/static/shizukabot.webp" alt="" />
            <span className="text-2xl font-extrabold tracking-[-.045em] max-[760px]:text-base max-[380px]:text-sm">Web Inferly</span>
          </a>
        </div>

        <nav className="flex w-full min-w-0 flex-1 self-stretch items-stretch justify-center gap-7 whitespace-nowrap px-4 font-mono text-[10px] uppercase tracking-[.075em] text-[#c4b9b5] max-[480px]:gap-3 max-[380px]:px-2" aria-label="Main navigation">
          <a className="relative inline-flex h-full items-center text-[13px] font-[650] leading-[1.3] transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-transparent after:content-[''] after:transition-colors hover:text-[#f7f3f1] hover:after:bg-[#ff3328] focus-visible:after:bg-[#ff3328]" href="#faq">FAQ</a>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 max-[480px]:gap-1.5">
          <a className="inline-flex w-fit shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-[#4e211b] bg-[#130706] px-3 py-2 font-mono text-[10px] uppercase tracking-[.04em] text-[#c4b9b5] transition-colors hover:border-[#ff3328] hover:text-[#f7f3f1] max-[760px]:size-9 max-[760px]:px-0 max-[760px]:py-0" href="https://x.com/shizuka_ai_bot" target="_blank" rel="noopener noreferrer" aria-label="Follow Shizuka Bot on X">
            <FaXTwitter className="size-3.5" aria-hidden="true" /><span className="max-[760px]:hidden">Follow X</span>
          </a>
          <a className="inline-flex w-fit shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-[#4e211b] bg-[#130706] px-3 py-2 font-mono text-[10px] uppercase tracking-[.04em] text-[#c4b9b5] transition-colors hover:border-[#ff3328] hover:text-[#f7f3f1] max-[760px]:size-9 max-[760px]:px-0 max-[760px]:py-0" href="https://github.com/WebInferly" target="_blank" rel="noopener noreferrer" aria-label="WebInferly on GitHub">
            <FaGithub className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
