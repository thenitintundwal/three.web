import { Mic, MessageCircle, Cpu, Layout, Instagram, Zap } from 'lucide-react'

const services = [
  {
    icon: Mic,
    title: 'Voice Agents',
    description:
      'Talks to your customers in real time, answers questions, guides them, books appointments, and updates your Google Sheets instantly.',
    color: 'cyan',
  },
  {
    icon: MessageCircle,
    title: 'Smart Chatbots',
    description:
      'Intelligent conversationalists that capture leads, qualify them, nurture them, and send info directly to your CRM.',
    color: 'green',
  },
  {
    icon: Cpu,
    title: 'Custom Workflows',
    description:
      'Follow-ups, lead updates, scheduling, sending messages, tracking data — we automate any repetitive task.',
    color: 'amber',
  },
  {
    icon: Layout,
    title: 'Modern Websites',
    description:
      'High-conversion, modern, clean websites designed to convert visitors into customers. Aesthetic meets function.',
    color: 'slate',
  },
  {
    icon: Instagram,
    title: 'Social Automation',
    description:
      'We automate your posts, stories, and campaigns — saving hours while keeping your brand active and consistent.',
    color: 'cyan',
  },
  {
    icon: Zap,
    title: 'Lead Gen Outreach',
    description:
      'Agents that send personalized messages across platforms, nurturing leads until they respond. Not just a list of names.',
    color: 'cyan',
  },
]

export default function Services() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 mb-32">
      <div className="mb-16">
        <h2 className="text-4xl font-medium tracking-tight text-white mb-4">Our Ecosystem</h2>
        <p className="text-slate-400 text-lg max-w-xl">
          Comprehensive automation and design solutions tailored to scale your operations without scaling your headcount.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => {
          const Icon = service.icon
          const colorClasses = {
            cyan: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
            green: 'bg-green-500/10 border-green-500/20 text-green-400',
            amber: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
            slate: 'bg-slate-500/10 border-slate-500/20 text-slate-400',
          }

          return (
            <div key={index} className="group gradient-border p-6 hover:bg-white/5 transition-colors">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 border ${colorClasses[service.color as keyof typeof colorClasses]}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-medium text-white mb-2">{service.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{service.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

