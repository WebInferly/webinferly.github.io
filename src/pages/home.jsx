import { FaArrowDown } from 'react-icons/fa6'
import { FiAperture, FiArrowUpRight, FiLayers, FiMaximize2, FiRefreshCw, FiScissors, FiVideo } from 'react-icons/fi'
import models from '@/assets/models.js'

const container = 'mx-auto w-[min(1190px,calc(100%-32px))] min-[761px]:w-[min(1190px,calc(100%-48px))]'
const toolIcons = { FiAperture, FiLayers, FiMaximize2, FiRefreshCw, FiScissors, FiVideo }

export function Home() {
  const renderStat = (label, value, { bordered = false, mobilePadding = 'max-[480px]:px-2.5' } = {}) => (
    <div className={`flex min-w-0 flex-col-reverse gap-1 px-3 py-3.5 ${bordered ? 'border-l border-[#4e211b]' : ''} ${mobilePadding} max-[480px]:py-3`}>
      <dt className="font-mono text-[9px] font-semibold uppercase leading-[1.35] tracking-[.055em] text-[#a69a96] max-[380px]:text-[8px]">{label}</dt>
      <dd className="text-[15px] font-bold leading-tight text-[#f7f3f1] max-[480px]:text-[13px]">{value}</dd>
    </div>
  )

  return (
    <div>
      <section
        className="relative isolate flex min-h-[calc(100svh-152px)] items-center overflow-hidden bg-[radial-gradient(ellipse_48%_58%_at_78%_48%,rgba(139,24,16,.22),transparent_72%),linear-gradient(112deg,#0b0807_0%,#100907_58%,#160907_100%)] py-[clamp(36px,5vw,60px)] max-[760px]:min-h-0 max-[760px]:py-10 max-[480px]:py-8"
        id="hero"
        aria-labelledby="hero-title"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[.16] [background-image:linear-gradient(rgba(255,255,255,.09)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.09)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_68%_45%,#000,transparent_80%)]"
          aria-hidden="true"
        />

        <div className={`${container} relative z-[1] grid items-center gap-12 min-[761px]:grid-cols-[minmax(0,1.08fr)_minmax(0,.92fr)] min-[761px]:gap-[clamp(30px,5vw,76px)] max-[760px]:gap-10`}>
          <div className="relative z-[2] min-w-0 pt-1.5">
            <p className="mb-5 inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[.13em] text-[#c4b9b5] max-[480px]:mb-4 max-[480px]:text-[9px]">
              <span className="text-[#ff3328]" aria-hidden="true">&gt;</span>
              Browser-native
            </p>

            <h1
              className="max-w-[740px] text-[clamp(3.4rem,7.2vw,6.8rem)] font-black leading-[.9] tracking-[-.065em] text-[#ff3328] max-[760px]:text-[clamp(3.1rem,13vw,5.25rem)]"
              id="hero-title"
            >
              <span className="block text-[#f7f3f1] min-[761px]:whitespace-nowrap">AI</span>
              <span className="block text-[#f7f3f1] min-[761px]:whitespace-nowrap">Power</span>
              <span className="block text-[.72em] leading-[1.05]">in Your Browser</span>
            </h1>

            <p className="mt-6 max-w-[42ch] text-[clamp(16px,1.45vw,19px)] font-medium leading-[1.55] text-[#c4b9b5] max-[480px]:mt-5 max-[480px]:text-[15px]">
             Powerful AI tools that run directly on your device. No uploads. No cloud processing. Just your browser.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5 max-[480px]:mt-6">
              <a
                className="inline-flex min-h-11 items-center gap-3 border border-[#ff3328] bg-[#ff3328] px-4 font-mono text-[11px] font-bold uppercase tracking-[.04em] text-[#160200] transition-colors hover:bg-transparent hover:text-[#ff3328]"
                href="#runtime-preview"
              >
                Explore  <FaArrowDown className="size-3" aria-hidden="true" />
              </a>
            
            </div>

            <dl className="mt-9 grid max-w-[540px] grid-cols-3 border border-[#4e211b] bg-[#0c0706]/60 max-[480px]:mt-7">
              {renderStat('Models', String(models.length).padStart(2, '0'))}
              {renderStat('Execution', 'On device', { bordered: true })}
              {renderStat('Acceleration', 'WebGPU', { bordered: true, mobilePadding: 'max-[480px]:px-3' })}
            </dl>
          </div>

          <img
            className="block min-w-0 w-full aspect-[1.08] min-h-[390px] border border-[#4e211b] bg-[#0c0706] object-cover shadow-[0_28px_90px_rgba(0,0,0,.4)] max-[760px]:aspect-[1.2] max-[480px]:min-h-[320px]"
            id="runtime-preview"
            src=""
            width={560}
            height={520}
            alt="Browser based AI inference workspace"
          />
        </div>
      </section>
      <section
        className="pb-[clamp(48px,6vw,72px)] text-[#f7f3f1]"
        id="tools"
        aria-labelledby="section-head"
      >
        <div className={`${container} border-t border-[#4e211b] pt-[clamp(48px,6vw,72px)]`}>
          <div className="mb-8" id="section-head">
            <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-black leading-[.98] tracking-[-.05em] text-[#f7f3f1]">Models run in browser</h2>
          </div>
          <div className="grid gap-4 min-[600px]:grid-cols-2">
            {models.map(({ title, description, type, icon }) => {
              const Icon = toolIcons[icon]

              return (
                <article className="group relative flex min-h-[242px] flex-col overflow-hidden border border-[#f2d7d2]/10 bg-[linear-gradient(145deg,rgba(255,255,255,.035),transparent_54%),#160e0d] p-[22px] transition duration-200 hover:-translate-y-1 hover:border-accent-red/55 hover:bg-[#21100e] max-[1020px]:p-[18px] max-[760px]:min-h-[232px] max-[480px]:min-h-[208px] max-[480px]:p-[18px]" key={title}>
                <div className="pointer-events-none absolute -right-14 -top-16 size-[155px] rounded-full bg-accent-red/10 opacity-60 blur-3xl transition-opacity group-hover:opacity-100" />
                <div className="relative z-[1] flex items-center justify-between">
                  <span className="grid size-[41px] place-items-center border border-accent-red/35 bg-accent-red/10 text-accent-red">
                    {Icon && <Icon className="size-[18px]" aria-hidden="true" />}
                  </span>
                  <span className="font-mono text-[11px] text-[#a78f92]">{type}</span>
                </div>
                <div className="relative z-[1] my-[22px] max-[480px]:my-[17px]">
                  <h3 className="mb-2 text-[21px] font-semibold tracking-[-.035em] text-[#f6eae8] max-[480px]:text-[19px]">{title}</h3>
                  <p className="m-0 max-w-[42ch] text-[14px] leading-[1.65] text-[#a89294]">{description}</p>
                </div>
                <div className="relative z-[1] mt-auto flex items-center justify-between border-t border-[#f2d7d2]/10 pt-3 font-mono text-[9px] tracking-[.08em] text-[#806b70]">
                  <span>Shizuka Bot</span><FiArrowUpRight className="size-3.5 text-accent-red transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
