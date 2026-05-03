import AnimatedSection from "@/components/AnimatedSection";

const metrics = [
  { value: "50+", label: "Teams across early partnerships" },
  { value: "10+", label: "Industries explored" },
  { value: "1000+", label: "Kits curated" },
];

const TrustMetrics = () => (
  <section className="py-24 lg:py-32 bg-background">
    <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
      <AnimatedSection className="text-center mb-16">
        <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">Trust</p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground font-light tracking-[0.01em]">
          Growing with <span className="font-medium">Thoughtful Teams</span>
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-3 gap-6">
        {metrics.map((m, i) => (
          <AnimatedSection key={i} delay={i * 0.1}>
            <div className="text-center p-6">
              <p className="font-display text-3xl md:text-4xl text-primary font-medium mb-2">{m.value}</p>
              <p className="text-muted-foreground font-body text-xs leading-relaxed">{m.label}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default TrustMetrics;
