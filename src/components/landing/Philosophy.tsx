import AnimatedSection from "@/components/AnimatedSection";

const points = [
  { title: "Thoughtful", desc: "Not transactional" },
  { title: "Useful", desc: "Not disposable" },
  { title: "Rooted", desc: "Yet modern" },
];

const Philosophy = () => (
  <section className="py-24 lg:py-32 bg-background">
    <div className="container mx-auto px-4 lg:px-8 max-w-4xl text-center">
      <AnimatedSection>
        <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">Our Philosophy</p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground font-light mb-6 tracking-[0.01em]">
          Designed with Intention,<br />
          <span className="font-medium">Not Just Assembled</span>
        </h2>
        <div className="w-12 h-px bg-gold mx-auto mb-12" />
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {points.map((p, i) => (
          <AnimatedSection key={p.title} delay={i * 0.15}>
            <div className="p-8 border border-border rounded-sm hover:border-gold/30 hover:shadow-md hover:-translate-y-1 transition-all duration-400">
              <h3 className="font-display text-2xl text-primary mb-2">{p.title}</h3>
              <p className="text-muted-foreground font-body text-sm">{p.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default Philosophy;
