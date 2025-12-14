import { Zap, ChevronRight } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative max-w-7xl mx-auto px-6 min-h-[75vh] flex flex-col items-center justify-center text-center mb-32">
      {/* Animated Status Badge */}
      <div className="mb-8">
        <Link
          href="#services"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group backdrop-blur-md cursor-pointer"
        >
          <span className="flex relative h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="text-xs font-medium text-slate-300 tracking-wide uppercase">System 3.0 Online</span>
          <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-white transition-colors" />
        </Link>
      </div>

      {/* Main Headline */}
      <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold tracking-tighter text-white mb-8 leading-[0.95] z-10">
        Build Once <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400">
          Automate Everything
        </span>
      </h1>

      {/* Subtitle */}
      <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-10 z-10 font-light">
        Custom AI agents that speak, chat, and work for you 24/7. Replace manual bottlenecks with intelligent
        automation infrastructure.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 z-10 mb-20">
        <Link
          href="https://wa.me/918053128235"
          className="h-12 px-8 rounded-full bg-white text-black font-semibold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all active:scale-95 shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)]"
        >
          Start Automating
          <Zap className="w-4 h-4 fill-black" />
        </Link>
        <button className="h-12 px-8 rounded-full border border-white/10 bg-black/20 text-white font-medium flex items-center justify-center hover:bg-white/10 transition-all backdrop-blur-sm">
          View Demos
        </button>
      </div>

      {/* Stats Bar */}
      <div className="w-full max-w-4xl border-t border-white/5 pt-8 grid grid-cols-3 gap-4 md:gap-12 opacity-80">
        <div className="flex flex-col items-center justify-center border-r border-white/5 last:border-0">
          <span className="text-2xl md:text-3xl font-semibold text-white tracking-tight">24/7</span>
          <span className="text-xs text-slate-500 uppercase tracking-wider mt-1">Availability</span>
        </div>
        <div className="flex flex-col items-center justify-center border-r border-white/5 last:border-0">
          <span className="text-2xl md:text-3xl font-semibold text-white tracking-tight">10x</span>
          <span className="text-xs text-slate-500 uppercase tracking-wider mt-1">Output Scale</span>
        </div>
        <div className="flex flex-col items-center justify-center">
          <span className="text-2xl md:text-3xl font-semibold text-white tracking-tight">0%</span>
          <span className="text-xs text-slate-500 uppercase tracking-wider mt-1">Downtime</span>
        </div>
      </div>
    </section>
  )
}

