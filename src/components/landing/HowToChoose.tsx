import AnimatedSection from "@/components/AnimatedSection";

const paths = [
  {
    title: "Shubharambh",
    subtitle: "For New Beginnings",
    bestFor: ["Employee onboarding", "New team setups", "First impressions"],
    teamSize: "10–500+",
    goal: "Set the tone from day one",
  },
  {
    title: "Sangam",
    subtitle: "For Events & Conferences",
    bestFor: ["Corporate events", "Offsites / conferences", "Community building"],
    teamSize: "25–1000+",
    goal: "Create memorable shared experiences",
  },
  {
    title: "Samarpan",
    subtitle: "For Premium Gifting",
    bestFor: ["Leadership gifting", "Client appreciation", "High-value relationships"],
    teamSize: "Small, curated",
    goal: "Deep, meaningful impact",
  },
];

const HowToChoose = () => (
  <section className="py-24 lg:py-32 bg-background">
    <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
      <AnimatedSection className="text-center mb-16">
        <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">Decision Guide</p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground font-light tracking-[0.01em]">
          How to Choose the Right <span className="font-medium">Gifting Experience</span>
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {paths.map((p, i) => (
          <AnimatedSection key={p.title} delay={i * 0.12}>
            <div className="p-8 rounded-sm border border-border bg-background h-full hover:border-gold/30 hover:shadow-md hover:-translate-y-1 transition-all duration-400">
              <h3 className="font-display text-2xl text-primary mb-1">{p.title}</h3>
              <p className="text-gold font-body text-xs tracking-[0.15em] uppercase mb-5">{p.subtitle}</p>
              <p className="text-muted-foreground font-body text-xs uppercase tracking-[0.15em] mb-2">Best for</p>
              <ul className="space-y-1.5 mb-5">
                {p.bestFor.map((b) => (
                  <li key={b} className="font-body text-sm text-foreground flex items-start gap-2">
                    <span className="text-gold mt-0.5">✦</span> {b}
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-border space-y-2">
                <p className="font-body text-xs text-muted-foreground">
                  Team size: <span className="text-foreground font-medium">{p.teamSize}</span>
                </p>
                <p className="font-body text-xs text-muted-foreground">
                  Goal: <span className="text-foreground font-medium">{p.goal}</span>
                </p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection className="text-center mt-10">
        <a
          href="https://wa.me/918826264171?text=Hi%2C%20I%E2%80%99m%20not%20sure%20which%20collection%20to%20pick.%20Can%20you%20help%3F"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold font-body text-sm tracking-wide hover:text-gold-light transition-colors duration-300"
        >
          Not sure? Start with a pilot batch →
        </a>
      </AnimatedSection>
    </div>
  </section>
);

export default HowToChoose;
