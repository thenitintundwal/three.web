'use client'

import { Check, X } from 'lucide-react'
import Link from 'next/link'

export default function Pricing() {
  const services = [
    {
      name: 'Business Website',
      price: '$900',
      period: 'one-time',
      features: ['Custom Design', 'SEO Optimized', 'Mobile Responsive'],
    },
    {
      name: 'Voice Agent',
      price: '$25',
      period: '/mo',
      features: ['24/7 Handling', 'Natural Voice', 'Instant Handoff'],
    },
    {
      name: 'Chatbot',
      price: '$12',
      period: '/mo',
      features: ['Instant Answers', 'Knowledge Base', 'Multi-channel'],
    },
    {
      name: 'AI Agent',
      price: '$40',
      period: '/mo',
      features: ['Task Automation', 'Workflow Integration', 'Data Processing'],
    },
    {
      name: 'Instagram Auto',
      price: '$4',
      period: '/channel/mo',
      features: ['Auto Reply', 'Story Mentions', 'Lead Capture'],
    },
    {
      name: 'Lead Gen Outreach',
      price: '$45',
      period: '/mo',
      features: ['Targeted Lists', 'Email Sequences', 'Analytics'],
    },
    {
      name: 'Scheduling Assistant',
      price: '$8',
      period: '/mo',
      features: ['Calendar Sync', 'Link Generation', 'Reminders'],
    },
  ]

  return (
    <section id="pricing" className="max-w-7xl mx-auto px-6 mb-32 pt-20">
      <div className="mb-12">
        <p className="text-sm text-white/50 mb-4 uppercase tracking-wider font-medium font-sans">(PRICING)</p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white font-serif">
            Service Menu
          </h2>
          <p className="text-white/70 max-w-sm text-sm font-sans">
            Transparent pricing for every automation need.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {services.map((service) => (
          <div key={service.name} className="rounded-2xl border border-white/10 bg-white/5 p-6 flex flex-col hover:bg-white/10 transition-colors">
            <div className="mb-4">
              <h3 className="text-xl font-medium text-white mb-2 font-serif">{service.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-semibold text-white font-sans">{service.price}</span>
                <span className="text-sm text-white/50 font-sans">{service.period}</span>
              </div>
            </div>

            <ul className="space-y-3 mb-6 flex-1">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-white/70 font-sans">
                  <Check className="w-4 h-4 text-green-400" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              href="https://wa.me/918053128235"
              className="w-full block text-center py-2 px-4 rounded-full border border-white/20 hover:bg-white text-white hover:text-black text-sm font-medium transition-all font-sans"
            >
              Select Service
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

