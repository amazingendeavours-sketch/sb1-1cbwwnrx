import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';

interface ServiceDetailProps {
  service: {
    name: string;
    tagline: string;
    overview: {
      description: string;
      forWhom: string[];
      whyItMatters: string;
    };
    features: Array<{
      icon: any;
      title: string;
      description: string;
    }>;
    howItWorks: Array<{
      step: number;
      title: string;
      description: string;
    }>;
    useCases: Array<{
      title: string;
      scenario: string;
      outcome: string;
    }>;
    benefits: Array<{
      icon: any;
      title: string;
      description: string;
    }>;
    tools: string[];
    pricing: {
      type: 'quote' | 'tiers';
      description: string;
      startingPrice?: string;
    };
  };
  onClose: () => void;
}

export default function ServiceDetail({ service, onClose }: ServiceDetailProps) {
  const [visibleSections, setVisibleSections] = useState<string[]>([]);
  const sectionsRef = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setVisibleSections((prev) => [...prev, entry.target.id]);
          }
        });
      },
      { threshold: 0.1 }
    );

    Object.values(sectionsRef.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gradient-to-br from-[#1a2332] via-[#243447] to-[#1a2332]">
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 bg-[#1a2332]/95 backdrop-blur-lg shadow-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={onClose} className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg shadow-blue-500/30">
              <span className="text-white text-xl font-bold">AE</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:via-purple-300 group-hover:to-pink-300 transition-all duration-300 hidden sm:block">Amazing Endeavours</span>
          </button>

          <div className="flex items-center space-x-4">
            <button
              onClick={onClose}
              className="px-4 py-2 text-white/80 hover:text-white transition-colors duration-300 flex items-center space-x-2 hover:bg-white/5 rounded-full"
            >
              <X size={20} />
              <span className="hidden sm:inline">Back to Home</span>
            </button>
            <button
              onClick={scrollToContact}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
            >
              Book a Strategy Call
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10">
            <span className="text-blue-400 font-semibold text-sm">Premium Service</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
            {service.name}
          </h1>

          <p className="text-2xl lg:text-3xl text-white/80 mb-12 leading-relaxed max-w-3xl mx-auto">
            {service.tagline}
          </p>

          <button
            onClick={scrollToContact}
            className="group px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 hover:scale-105 inline-flex items-center space-x-3"
          >
            <span>Get Started Today</span>
            <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </section>

      {/* Overview Section */}
      <section
        id="overview"
        ref={(el) => (sectionsRef.current['overview'] = el)}
        className={`py-20 px-6 transition-all duration-1000 ${
          visibleSections.includes('overview') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white/5 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/10">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">What This Is</h2>
              <p className="text-white/80 text-lg leading-relaxed">{service.overview.description}</p>
            </div>

            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4">Perfect For:</h3>
                <ul className="space-y-3">
                  {service.overview.forWhom.map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Check className="text-green-400 flex-shrink-0 mt-1" size={20} />
                      <span className="text-white/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-3xl p-8 border border-blue-400/20">
                <h3 className="text-xl font-bold text-white mb-3">Why It Matters</h3>
                <p className="text-white/80 leading-relaxed">{service.overview.whyItMatters}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section
        id="features"
        ref={(el) => (sectionsRef.current['features'] = el)}
        className={`py-20 px-6 transition-all duration-1000 ${
          visibleSections.includes('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">Key Features</h2>
            <p className="text-xl text-white/70">Everything you need to succeed</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-white/70 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="process"
        ref={(el) => (sectionsRef.current['process'] = el)}
        className={`py-20 px-6 transition-all duration-1000 ${
          visibleSections.includes('process') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-xl text-white/70">A clear step-by-step process</p>
          </div>

          <div className="space-y-8">
            {service.howItWorks.map((step, index) => (
              <div
                key={index}
                className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 group"
              >
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-bold text-2xl">{step.step}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-white/70 text-lg leading-relaxed">{step.description}</p>
                  </div>
                </div>
                {index < service.howItWorks.length - 1 && (
                  <div className="absolute left-8 top-full w-0.5 h-8 bg-gradient-to-b from-purple-500/50 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section
        id="usecases"
        ref={(el) => (sectionsRef.current['usecases'] = el)}
        className={`py-20 px-6 transition-all duration-1000 ${
          visibleSections.includes('usecases') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">Real-World Examples</h2>
            <p className="text-xl text-white/70">See how this service solves real problems</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {service.useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105"
              >
                <h3 className="text-xl font-bold text-white mb-4">{useCase.title}</h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-red-400 font-semibold text-sm">Challenge:</span>
                    <p className="text-white/80 mt-1">{useCase.scenario}</p>
                  </div>
                  <div>
                    <span className="text-green-400 font-semibold text-sm">Result:</span>
                    <p className="text-white/80 mt-1">{useCase.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section
        id="benefits"
        ref={(el) => (sectionsRef.current['benefits'] = el)}
        className={`py-20 px-6 transition-all duration-1000 ${
          visibleSections.includes('benefits') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">Why Choose This Service</h2>
            <p className="text-xl text-white/70">The competitive advantages you gain</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-blue-400/50 transition-all duration-500 text-center"
                >
                  <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-4">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-white/70 text-sm">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tools & Integrations */}
      <section
        id="tools"
        ref={(el) => (sectionsRef.current['tools'] = el)}
        className={`py-20 px-6 transition-all duration-1000 ${
          visibleSections.includes('tools') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">Tools & Integrations</h2>
            <p className="text-xl text-white/70">Technology stack for this service</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            <div className="flex flex-wrap gap-4 justify-center">
              {service.tools.map((tool, index) => (
                <div
                  key={index}
                  className="px-6 py-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-blue-400/50 transition-all duration-300 hover:scale-105"
                >
                  <span className="text-white font-semibold">{tool}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 lg:p-16 text-center">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>

            <div className="relative z-10">
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
                Let's build something powerful together. Book a strategy call to discuss your specific needs.
              </p>
              <button
                onClick={scrollToContact}
                className="group px-12 py-5 bg-white text-blue-600 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 inline-flex items-center space-x-3"
              >
                <span>Book Your Strategy Call</span>
                <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12 border-t border-white/10">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <button onClick={onClose} className="flex items-center space-x-3 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg shadow-blue-500/30">
              <span className="text-white text-base font-bold">AE</span>
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:via-purple-300 group-hover:to-pink-300 transition-all duration-300">Amazing Endeavours</span>
          </button>
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Amazing Endeavours. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
