import AnimatedSection from "@/components/AnimatedSection";

const steps = [
  { num: "01", title: "Share your requirement", desc: "Team size, use case, timeline" },
  { num: "02", title: "Get curated options", desc: "2–3 tailored kit suggestions" },
  { num: "03", title: "Start with a pilot", desc: "25–50 kits to evaluate" },
  { num: "04", title: "Scale with confidence", desc: "Refine and expand rollout" },
];

const HowItWorks = () => (
  <section className="py-24 lg:py-32 bg-sand-light">
    <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
      <AnimatedSection className="text-center mb-16">
        <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">Process</p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground font-light tracking-[0.01em]">
          How It <span className="font-medium">Works</span>
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <AnimatedSection key={s.num} delay={i * 0.1}>
            <div className="p-8 rounded-sm border border-border bg-background text-center hover:border-gold/30 hover:shadow-md hover:-translate-y-1 transition-all duration-400">
              <p className="font-display text-3xl text-gold/30 mb-4">{s.num}</p>
              <h3 className="font-display text-lg text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground font-body text-xs leading-relaxed">{s.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
