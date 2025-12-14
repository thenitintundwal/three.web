'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Twitter, Linkedin, Instagram, Mail, Phone, Rocket } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-transparent text-white pt-20">
      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-6 text-center mb-32">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
          <Rocket className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-medium tracking-wide text-white/80 uppercase">Start your transformation</span>
        </div>

        <h2 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
          Ready to Transform <br />
          Your <span className="italic font-serif">Business Operations?</span>
        </h2>

        <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto font-light">
          Book a personalized consultation and discover how AI can revolutionize your workflows
        </p>

        <div className="flex flex-col items-center gap-8">
          <Link
            href="https://wa.me/918053128235"
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-300"
          >
            <span className="font-medium">Book A Free Call</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <div className="flex flex-col sm:flex-row items-center gap-6 text-sm text-white/40">
            <a href="mailto:three.web04@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-4 h-4" />
              <span>three.web04@gmail.com</span>
            </a>
            <span className="hidden sm:inline">|</span>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+918053128235</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 pt-12 border-t border-white/10">
          <div className="flex flex-col gap-8 w-full md:w-auto">
            <h3 className="text-xl font-bold">three.web</h3>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
              <Link href="#process" className="hover:text-white transition-colors">Process</Link>
              <Link href="#clients" className="hover:text-white transition-colors">Clients</Link>
              <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
              <Link href="#faq" className="hover:text-white transition-colors">FAQ</Link>
              <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            </div>
          </div>

          <div className="flex flex-col md:items-end gap-8 w-full md:w-auto">
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/company/threefiber/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://x.com/ThreeWeb4809"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/three.web/reels/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-12 text-xs text-white/20">
          <p>© 2025 three.web. All rights reserved.</p>
          <p>Powered by Advanced AI Technology</p>
        </div>
      </div>
    </footer>
  )
}

