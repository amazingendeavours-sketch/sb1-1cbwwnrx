import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const technologies = [
  { name: 'OpenAI', category: 'AI' },
  { name: 'Make.com', category: 'Automation' },
  { name: 'Zapier', category: 'Automation' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Webflow', category: 'No-Code' },
  { name: 'Airtable', category: 'Database' },
  { name: 'Supabase', category: 'Database' },
  { name: 'Twilio', category: 'Communications' },
  { name: 'HubSpot', category: 'CRM' },
  { name: 'Salesforce', category: 'CRM' },
  { name: 'Shopify', category: 'E-Commerce' },
  { name: 'Stripe', category: 'Payments' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Python', category: 'Language' },
  { name: 'Node.js', category: 'Backend' },
];

export default function TechStack() {
  const [rotation, setRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [glowingCards, setGlowingCards] = useState<Set<number>>(new Set());
  const [isDragging, setIsDragging] = useState(false);
  const [dragVelocity, setDragVelocity] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [lastInteractionTime, setLastInteractionTime] = useState(0);

  const animationRef = useRef<number>();
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const lastDragX = useRef<number>(0);
  const lastDragTime = useRef<number>(0);
  const autoSpinResumeTimeout = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!carouselRef.current) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        rotateCarousel('left');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        rotateCarousel('right');
      }
    };

    if (isVisible) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible, rotation]);

  useEffect(() => {
    const glowInterval = setInterval(() => {
      if (!isDragging && !isHovered && !prefersReducedMotion) {
        const randomIndices = new Set<number>();
        const count = Math.floor(Math.random() * 2) + 1;
        for (let i = 0; i < count; i++) {
          randomIndices.add(Math.floor(Math.random() * technologies.length));
        }
        setGlowingCards(randomIndices);
      }
    }, 2500);

    return () => clearInterval(glowInterval);
  }, [isDragging, isHovered, prefersReducedMotion]);

  useEffect(() => {
    let lastTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const deltaTime = now - lastTime;
      lastTime = now;

      if (!isDragging) {
        if (Math.abs(dragVelocity) > 0.001) {
          setRotation(prev => (prev + dragVelocity * deltaTime) % 360);
          setDragVelocity(prev => prev * 0.97);
        } else if (!prefersReducedMotion) {
          const timeSinceInteraction = now - lastInteractionTime;
          const shouldAutoSpin = timeSinceInteraction > 3500;

          if (shouldAutoSpin) {
            const speed = isHovered ? 0.01 : 0.03;
            setRotation(prev => (prev + speed * deltaTime) % 360);
          }
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isHovered, isDragging, dragVelocity, prefersReducedMotion, lastInteractionTime]);

  const handleInteraction = () => {
    setLastInteractionTime(Date.now());
    if (autoSpinResumeTimeout.current) {
      clearTimeout(autoSpinResumeTimeout.current);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragVelocity(0);
    lastDragX.current = e.clientX;
    lastDragTime.current = Date.now();
    handleInteraction();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const now = Date.now();
    const deltaX = e.clientX - lastDragX.current;
    const deltaTime = now - lastDragTime.current;

    if (deltaTime > 0) {
      const velocity = (deltaX / deltaTime) * 0.4;
      setDragVelocity(velocity);
      setRotation(prev => (prev - deltaX * 0.2) % 360);
    }

    lastDragX.current = e.clientX;
    lastDragTime.current = now;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setDragVelocity(0);
    setTouchStart(e.touches[0].clientX);
    lastDragX.current = e.touches[0].clientX;
    lastDragTime.current = Date.now();
    handleInteraction();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || touchStart === null) return;

    const now = Date.now();
    const currentX = e.touches[0].clientX;
    const deltaX = currentX - lastDragX.current;
    const deltaTime = now - lastDragTime.current;

    if (deltaTime > 0) {
      const velocity = (deltaX / deltaTime) * 0.4;
      setDragVelocity(velocity);
      setRotation(prev => (prev - deltaX * 0.2) % 360);
    }

    lastDragX.current = currentX;
    lastDragTime.current = now;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    setTouchStart(null);
  };

  const rotateCarousel = (direction: 'left' | 'right') => {
    handleInteraction();
    const anglePerCard = 360 / technologies.length;
    const targetRotation = direction === 'right'
      ? rotation + anglePerCard
      : rotation - anglePerCard;

    setDragVelocity(0);
    const startRotation = rotation;
    const startTime = Date.now();
    const duration = 500;

    const animateRotation = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      const newRotation = startRotation + (targetRotation - startRotation) * eased;
      setRotation(newRotation % 360);

      if (progress < 1) {
        requestAnimationFrame(animateRotation);
      }
    };

    animateRotation();
  };

  const getCardStyle = (index: number) => {
    const totalCards = technologies.length;
    const anglePerCard = 360 / totalCards;
    const angle = (anglePerCard * index - rotation) % 360;
    const normalizedAngle = angle < 0 ? angle + 360 : angle;

    const radius = window.innerWidth < 640 ? 300 : window.innerWidth < 768 ? 360 : window.innerWidth < 1024 ? 440 : 560;
    const x = Math.sin((normalizedAngle * Math.PI) / 180) * radius;
    const z = Math.cos((normalizedAngle * Math.PI) / 180) * radius;
    const y = 0;

    const distanceFromCenter = Math.abs(normalizedAngle - 180);
    const scale = 1 - (distanceFromCenter / 360) * 0.4;
    const opacity = normalizedAngle > 100 && normalizedAngle < 260 ? 0.15 : 1;

    const isCentered = distanceFromCenter < 20;
    const finalScale = isCentered ? scale * 1.3 : scale;

    const isHoveredCard = hoveredIndex === index;
    const hoverScale = isHoveredCard ? 1.15 : isHovered && !isHoveredCard ? 0.95 : 1;

    return {
      transform: `translate3d(${x}px, ${y}px, ${z}px) scale(${finalScale * hoverScale})`,
      opacity: isHovered && !isHoveredCard ? opacity * 0.5 : opacity,
      zIndex: Math.round(1000 + z),
      transition: isDragging ? 'opacity 0.2s ease' : 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
    };
  };

  const getTechIcon = (tech: typeof technologies[0]) => {
    if (tech.name === 'OpenAI') {
      return <img src="/openai.png" alt="OpenAI" className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain" />;
    } else if (tech.name === 'Make.com') {
      return <img src="/Make-app-icon.png" alt="Make.com" className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain" />;
    } else if (tech.name === 'Zapier') {
      return <img src="/Zapier-Symbol.png" alt="Zapier" className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain" />;
    } else if (tech.name === 'Next.js') {
      return <img src="/nextjs-plain.png" alt="Next.js" className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain" />;
    } else {
      return <span className="text-white font-bold text-xl sm:text-2xl md:text-3xl">{tech.name.charAt(0)}</span>;
    }
  };

  const getCurrentCardIndex = () => {
    const anglePerCard = 360 / technologies.length;
    return Math.round((rotation / anglePerCard) % technologies.length);
  };

  return (
    <section id="tech-stack" ref={sectionRef} className="py-20 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">
            Tech Stack
          </h2>
          <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto px-4">
            I build systems that plug seamlessly into tools you already use.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <button
            onClick={() => rotateCarousel('left')}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-50
                       w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20
                       rounded-full bg-white/10 backdrop-blur-md border-2 border-white/30
                       flex items-center justify-center
                       hover:bg-white/20 hover:border-blue-400/70 hover:scale-110
                       focus:outline-none focus:ring-4 focus:ring-blue-400/50 focus:border-blue-400
                       hover:shadow-2xl hover:shadow-blue-500/50
                       transition-all duration-300 group active:scale-95
                       cursor-pointer"
            aria-label="Previous technology"
            tabIndex={0}
          >
            <ChevronLeft className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white group-hover:text-blue-400 transition-colors" />
          </button>

          <button
            onClick={() => rotateCarousel('right')}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-50
                       w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20
                       rounded-full bg-white/10 backdrop-blur-md border-2 border-white/30
                       flex items-center justify-center
                       hover:bg-white/20 hover:border-blue-400/70 hover:scale-110
                       focus:outline-none focus:ring-4 focus:ring-blue-400/50 focus:border-blue-400
                       hover:shadow-2xl hover:shadow-blue-500/50
                       transition-all duration-300 group active:scale-95
                       cursor-pointer"
            aria-label="Next technology"
            tabIndex={0}
          >
            <ChevronRight className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white group-hover:text-blue-400 transition-colors" />
          </button>

          <div
            ref={carouselRef}
            className={`relative flex items-center justify-center touch-pan-y
                        h-[450px] sm:h-[500px] md:h-[550px] lg:h-[600px]
                        ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            style={{ perspective: '2000px' }}
            tabIndex={0}
            role="region"
            aria-label="Technology carousel"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              setHoveredIndex(null);
              handleMouseUp();
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="relative w-full h-full flex items-center justify-center"
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              {technologies.map((tech, index) => {
                const isGlowing = glowingCards.has(index);
                const isHoveredCard = hoveredIndex === index;

                return (
                  <div
                    key={index}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={getCardStyle(index)}
                    onMouseEnter={() => !isDragging && setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <div
                      className={`
                        group bg-white/5 backdrop-blur-md rounded-2xl sm:rounded-3xl
                        p-4 sm:p-6 md:p-8 border border-white/10
                        flex flex-col items-center justify-center text-center
                        w-36 h-48 sm:w-44 sm:h-56 md:w-48 md:h-60 lg:w-52 lg:h-64
                        transition-all duration-400 cursor-pointer
                        ${isHoveredCard ? 'border-blue-400/70 shadow-2xl shadow-blue-500/60 bg-white/10' : ''}
                        ${isGlowing && !isHovered && !isDragging ? 'shadow-lg shadow-blue-400/40 border-blue-400/40 animate-pulse' : ''}
                      `}
                    >
                      <div className={`
                        w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24
                        rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600
                        flex items-center justify-center mb-3 sm:mb-4 md:mb-6
                        transition-all duration-400 ease-out
                        ${isHoveredCard ? 'rotate-12 scale-110 shadow-xl shadow-blue-500/60' : 'group-hover:rotate-6'}
                      `}>
                        {getTechIcon(tech)}
                      </div>
                      <h3 className="text-white font-semibold mb-1 sm:mb-2 text-sm sm:text-base md:text-lg transition-colors">
                        {tech.name}
                      </h3>
                      <p className="text-white/50 text-xs sm:text-sm transition-colors">{tech.category}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center items-center gap-2 mt-6 sm:mt-8">
            {technologies.map((_, index) => {
              const currentIndex = getCurrentCardIndex();
              const isActive = index === (currentIndex % technologies.length);
              return (
                <button
                  key={index}
                  onClick={() => {
                    const anglePerCard = 360 / technologies.length;
                    const targetRotation = anglePerCard * index;
                    setRotation(targetRotation);
                    handleInteraction();
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400/50 ${
                    isActive
                      ? 'w-8 bg-gradient-to-r from-blue-400 to-purple-400'
                      : 'w-1.5 bg-white/20 hover:bg-white/40 hover:w-3'
                  }`}
                  aria-label={`Go to ${technologies[index].name}`}
                />
              );
            })}
          </div>
        </div>

        <div className="mt-8 sm:mt-10 text-center px-4">
          <p className="text-white/50 text-sm sm:text-base mb-4">
            Drag to spin, or use the arrows to explore the tools I build with.
          </p>
          <div className="inline-block bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 max-w-3xl">
            <p className="text-white/80 text-base sm:text-lg leading-relaxed">
              Every project is different. I select the right tools based on your specific needs,
              existing infrastructure, and long-term scalability goals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
