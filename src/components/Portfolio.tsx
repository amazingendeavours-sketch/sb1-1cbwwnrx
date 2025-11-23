import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const projects = [
  {
    title: 'E-Commerce Automation System',
    problem: 'Manual order processing was causing 2-day delays',
    solution: 'Built automated fulfillment pipeline with CRM sync',
    outcome: 'Reduced processing time to 2 hours, 10x faster',
    tags: ['E-Commerce', 'Automation', 'CRM'],
    gradient: 'from-blue-500/20 to-purple-500/20',
  },
  {
    title: 'AI Lead Qualification Chatbot',
    problem: 'Sales team overwhelmed with unqualified leads',
    solution: 'Deployed smart chatbot with custom qualification logic',
    outcome: '67% reduction in wasted sales calls',
    tags: ['Chatbot', 'AI', 'Automation'],
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    title: 'Multi-Channel Outreach Platform',
    problem: 'Inconsistent follow-ups losing potential clients',
    solution: 'Created unified outreach system across email, SMS, calls',
    outcome: '3x increase in conversion rate',
    tags: ['Automation', 'CRM', 'Website'],
    gradient: 'from-cyan-500/20 to-blue-500/20',
  },
  {
    title: 'Custom SaaS Dashboard',
    problem: 'No visibility into key business metrics',
    solution: 'Built real-time analytics dashboard with API integrations',
    outcome: 'Enabled data-driven decisions, 40% revenue growth',
    tags: ['Website', 'Automation', 'CRM'],
    gradient: 'from-green-500/20 to-emerald-500/20',
  },
];

export default function Portfolio() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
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

  return (
    <section id="work" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl"></div>
            <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-16 border border-white/10">
              <div className="mb-6">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                  Client Work Showcase
                </h2>
                <p className="text-2xl text-white/70 mb-6">Coming Soon</p>
                <p className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
                  We're currently building out our portfolio of case studies showcasing real systems and real results for our clients. Check back soon to see detailed breakdowns of automation workflows, AI implementations, and conversion-optimized websites we've delivered.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
