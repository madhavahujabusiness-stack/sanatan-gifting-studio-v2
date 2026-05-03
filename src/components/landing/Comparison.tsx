import AnimatedSection from "@/components/AnimatedSection";

const rows = [
  { label: "Approach", typical: "Bulk, generic hampers", ps: "Thoughtfully curated experiences" },
  { label: "Product Use", typical: "One-time use or stored", ps: "Daily-use, integrated into work life" },
  { label: "Emotional Value", typical: "Transactional", ps: "Meaningful, intentional" },
  { label: "Design", typical: "Standard, trend-based", ps: "Rooted in Indian philosophy, modern form" },
  { label: "Flexibility", typical: "Fixed kits", ps: "Customised based on use case" },
];

const Comparison = () => (
  <section className="py-24 lg:py-32 bg-sand-light">
    <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
      <AnimatedSection className="text-center mb-16">
        <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">The Contrast</p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground font-light tracking-[0.01em]">
          Beyond <span className="font-medium">Generic Gifting</span>
        </h2>
      </AnimatedSection>

      <AnimatedSection>
        <div className="overflow-hidden rounded-sm border border-border">
          {/* Header */}
          <div className="grid grid-cols-3 bg-primary text-primary-foreground">
            <div className="p-5 font-body text-xs tracking-[0.15em] uppercase" />
            <div className="p-5 font-body text-xs tracking-[0.15em] uppercase text-center border-l border-primary-foreground/10">
              Typical Gifting
            </div>
            <div className="p-5 font-body text-xs tracking-[0.15em] uppercase text-center border-l border-primary-foreground/10">
              Proudly Sanatan
            </div>
          </div>
          {/* Rows */}
          {rows.map((r, i) => (
            <div
              key={r.label}
              className={`grid grid-cols-3 ${i % 2 === 0 ? "bg-background" : "bg-sand-light"}`}
            >
              <div className="p-5 font-body text-sm font-medium text-foreground border-t border-border">
                {r.label}
              </div>
              <div className="p-5 font-body text-sm text-muted-foreground text-center border-t border-l border-border">
                {r.typical}
              </div>
              <div className="p-5 font-body text-sm text-foreground text-center border-t border-l border-border font-medium">
                {r.ps}
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default Comparison;
