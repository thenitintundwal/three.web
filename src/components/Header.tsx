import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import logo from '../assets/ThreeFiber.png'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={logo.src} alt="ThreeFiber Logo" className="h-8 w-auto" />
          <span className="font-semibold tracking-tight text-white text-lg">three.web</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#about" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
            About
          </Link>
          <Link href="#services" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
            Services
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
            Pricing
          </Link>
        </nav>

        <Link
          href="https://wa.me/918053128235"
          className="group relative px-4 py-2 rounded-full bg-white text-black text-sm font-medium overflow-hidden transition-all hover:bg-slate-200"
        >
          <span className="relative z-10 flex items-center gap-2">
            Book Call
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </header>
  )
}

