import { Globe, Bot, MessageSquare, Send, Smartphone, Phone, Database, ShoppingCart, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const services = [
  {
    icon: Globe,
    title: 'Website Development',
    description: 'Fast, modern, conversion-focused websites built to drive leads and make an immediate impression.',
    gradient: 'from-blue-500 to-cyan-500',
    iconBg: 'bg-blue-500/10',
    slug: 'website-development',
  },
  {
    icon: Bot,
    title: 'Personalised AI Systems',
    description: 'Custom-built AI workflows designed to automate business processes and support teams intelligently.',
    gradient: 'from-purple-500 to-pink-500',
    iconBg: 'bg-purple-500/10',
    slug: 'personalised-ai-systems',
  },
  {
    icon: MessageSquare,
    title: 'AI Chat Bots',
    description: 'Smart, human-like conversational bots that qualify leads, support customers, and operate 24/7.',
    gradient: 'from-cyan-500 to-blue-500',
    iconBg: 'bg-cyan-500/10',
    slug: 'ai-chatbots',
  },
  {
    icon: Send,
    title: 'Outreach Automation',
    description: 'Automated outbound systems that handle messaging, follow-ups, and pipeline nurturing at scale.',
    gradient: 'from-indigo-500 to-purple-500',
    iconBg: 'bg-indigo-500/10',
    slug: 'outreach-automation',
  },
  {
    icon: Smartphone,
    title: 'App Development',
    description: 'Streamlined internal tools or customer-facing apps created to solve real business problems.',
    gradient: 'from-green-500 to-emerald-500',
    iconBg: 'bg-green-500/10',
    slug: 'app-development',
  },
  {
    icon: Phone,
    title: 'Phone Call Automation',
    description: 'AI-powered call routing, lead capture, and automated voice workflows that never miss an opportunity.',
    gradient: 'from-orange-500 to-red-500',
    iconBg: 'bg-orange-500/10',
    slug: 'phone-call-automation',
  },
  {
    icon: Database,
    title: 'CRM Integration',
    description: 'Clean, reliable data flows that keep your CRM updated automatically without manual input.',
    gradient: 'from-violet-500 to-purple-500',
    iconBg: 'bg-violet-500/10',
    slug: 'crm-integration',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Solutions (Coming Soon)',
    description: "We're currently building out our E-commerce automation and store setup service. Soon you'll be able to launch or upgrade your store with full funnels, tracking, and automations handled for you.",
    gradient: 'from-rose-500 to-pink-500',
    iconBg: 'bg-rose-500/10',
    slug: 'ecommerce-solutions',
    comingSoon: true,
  },
];

interface ServicesProps {
  onServiceClick?: (slug: string) => void;
}

export default function Services({ onServiceClick }: ServicesProps) {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            services.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index]);
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" ref={sectionRef} className="py-24 px-6 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 relative inline-block">
            What I Build for Clients
            {/* Glowing underline accent */}
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 rounded-full shadow-lg shadow-blue-500/50"></div>
          </h2>
          <p className="text-xl lg:text-2xl text-white/70 mt-8 max-w-3xl mx-auto leading-relaxed">
            End-to-end digital systems designed for speed, scale, and automation.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 mb-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                onClick={() => !service.comingSoon && onServiceClick?.(service.slug)}
                className={`group relative bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-700 hover:-translate-y-3 ${
                  service.comingSoon ? 'cursor-default' : 'cursor-pointer'
                } ${
                  visibleCards.includes(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-blue-500/10 transition-all duration-700 pointer-events-none"></div>

                {/* Coming Soon Badge */}
                {service.comingSoon && (
                  <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full text-xs font-semibold text-blue-200 group-hover:shadow-lg group-hover:shadow-blue-500/20 transition-all duration-500">
                    Coming Soon
                  </div>
                )}

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon with pulse animation on hover */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg group-hover:shadow-2xl`}>
                    <Icon className="text-white group-hover:scale-110 transition-transform duration-500" size={28} strokeWidth={2.5} />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-500">
                    {service.title}
                  </h3>

                  <p className="text-white/70 leading-relaxed text-[15px] group-hover:text-white/90 transition-colors duration-500">
                    {service.description}
                  </p>
                </div>

                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="inline-block bg-white/5 backdrop-blur-sm rounded-3xl p-10 border border-white/10 hover:border-white/20 transition-all duration-500">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-6">
              Not sure which service fits your goals?
            </h3>
            <button
              onClick={scrollToContact}
              className="group px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 hover:scale-105 inline-flex items-center space-x-3"
            >
              <span>Book a Strategy Call</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
