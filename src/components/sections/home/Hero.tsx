'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Cpu, Zap, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  brandName: 'RoboTech',
  headline: 'Pioneering the Future of Intelligent Robotics',
  subheadline:
    'Transform your industry with cutting-edge robotic automation solutions designed for precision, scalability, and breakthrough innovation.',
  ctaText: 'Explore Solutions',
  ctaHref: '/solutions',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  badgeText: 'Next-Gen Automation',
  features: [
    {
      title: 'Advanced AI Integration',
      description:
        'Intelligent automation powered by machine learning algorithms that adapt and optimize performance in real-time.',
    },
    {
      title: 'Precision Engineering',
      description:
        'Cutting-edge hardware designed for reliability and accuracy in the most demanding industrial environments.',
    },
    {
      title: 'Scalable Solutions',
      description:
        'Future-ready robotic systems that grow with your business needs and integrate seamlessly with existing infrastructure.',
    },
  ],
  stats: [
    { value: '99.9%', label: 'Uptime Reliability' },
    { value: '50%', label: 'Efficiency Increase' },
    { value: '24/7', label: 'Autonomous Operation' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrimaryCTA = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCTA = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="hero"
      className="relative bg-background text-foreground py-20 lg:py-32 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div
              className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium">
                <span data-editable="badgeText">{config.badgeText}</span>
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6">
                <span data-editable="headline">{config.headline}</span>
              </h1>

              <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto mb-8 leading-relaxed">
                <span data-editable="subheadline">{config.subheadline}</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  onClick={handlePrimaryCTA}
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                  className="px-8 py-6 text-lg font-semibold group"
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleSecondaryCTA}
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                  className="px-8 py-6 text-lg font-semibold"
                >
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {config.stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                </div>
                <div className="text-sm lg:text-base text-muted-foreground font-medium">
                  <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Features */}
          <div
            className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {config.features.map((feature, idx) => (
              <Card
                key={idx}
                className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-all duration-300 group"
              >
                <CardContent className="p-8">
                  <div className="mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                    {idx === 0 && <Cpu className="h-12 w-12" />}
                    {idx === 1 && <Zap className="h-12 w-12" />}
                    {idx === 2 && <Shield className="h-12 w-12" />}
                  </div>

                  <h3 className="text-xl font-bold mb-4 text-foreground">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
