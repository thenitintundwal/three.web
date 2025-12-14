import { Bot } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 mb-32">
      <div className="gradient-border bg-slate-900/40 backdrop-blur-sm p-8 md:p-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-sm font-medium text-cyan-400 mb-4 tracking-wide uppercase">The Vision</h2>
            <h3 className="text-3xl md:text-4xl font-medium text-white mb-6 tracking-tight">
              We are changing the way businesses communicate.
            </h3>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                Most businesses today lose customers not because they aren&apos;t good — but because theyʼre slow, outdated,
                and doing too many things manually. Thatʼs exactly where we step in.
              </p>
              <p>
                We build intelligent AI agents that work for you 24/7. Imagine a voice agent that talks to customers in
                real time, or a chatbot that nurtures leads while you sleep.
              </p>
              <p className="text-white font-medium">
                If thereʼs anything that eats your time — we remove it. If thereʼs anything that can help you grow
                faster — we automate it.
              </p>
            </div>
          </div>
          <div className="relative h-full min-h-[300px] rounded-xl overflow-hidden border border-white/10 group">
            {/* Abstract representation of automation */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-900/40 via-black to-black"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-xl shadow-[0_0_50px_-10px_rgba(168,85,247,0.4)]">
                <Bot className="w-12 h-12 text-white/90" />
              </div>
            </div>
            {/* Animated connecting lines effect */}
            <div className="absolute inset-0 opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

