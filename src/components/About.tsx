import { Zap, Target, Award, Lightbulb } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function About() {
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

  const values = [
    { icon: Zap, label: 'Speed', description: 'We move quickly without sacrificing quality.', color: 'from-yellow-500 to-orange-500' },
    { icon: Target, label: 'Clarity', description: 'No confusing tech jargon. Just transparency and clean execution.', color: 'from-blue-500 to-cyan-500' },
    { icon: Award, label: 'Precision', description: 'Every workflow, every integration, every line of logic is built with intention.', color: 'from-purple-500 to-pink-500' },
    { icon: Lightbulb, label: 'Innovation', description: 'We stay ahead so your business can, too.', color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 text-center">
            Meet Your Automation Expert
          </h2>

          <div className="space-y-4 text-white/80 text-lg leading-relaxed mb-8 max-w-4xl mx-auto">
              <p>
                Hello, I'm Mitchell, one of the founders of <span className="font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Amazing Endeavours</span>, a Company dedicated to building smart, scalable systems that help businesses operate faster, smoother, and more profitably.
              </p>
              <p>
                At our core, we're obsessed with eliminating friction.
              </p>
              <p>
                Manual data entry? Gone.<br />
                Missed follow-ups? Automated.<br />
                Slow websites and clunky customer journeys? Rebuilt for performance.
              </p>
              <p>
                Our philosophy is simple: technology should make your life easier, not more complicated.
                Every system we build — whether it's an AI chatbot, a custom automation, or a high-converting website — is designed to deliver real outcomes, not just look impressive.
              </p>
              <p>
                Businesses come to us when they need:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 mt-2 flex-shrink-0"></div>
                  <span>clarity in the chaos,</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 mt-2 flex-shrink-0"></div>
                  <span>results delivered fast,</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 mt-2 flex-shrink-0"></div>
                  <span>systems that actually work in the real world,</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 mt-2 flex-shrink-0"></div>
                  <span>someone who can execute beyond the buzzwords.</span>
                </li>
              </ul>
            <p>
              From AI chatbots that qualify leads while you sleep, to full-stack automations that remove hours of manual work, to websites built to convert—not just look pretty—we're here to build solutions that genuinely move the needle.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <h3 className="text-xl font-semibold text-white mb-4 text-center">Our Core Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={index}
                    className="group bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${value.color} flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 flex-shrink-0`}>
                        <Icon className="text-white" size={24} />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold text-lg mb-1">{value.label}</h4>
                        <p className="text-white/70 text-sm leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
