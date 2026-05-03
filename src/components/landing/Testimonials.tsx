import AnimatedSection from "@/components/AnimatedSection";

const testimonials = [
  {
    quote: "The onboarding kits were a hit — every new hire felt genuinely welcomed. It set the tone for our culture from day one.",
    author: "HR Lead, SaaS Startup (50+ employees)",
  },
  {
    quote: "We needed something premium but not flashy. Proudly Sanatan nailed it. Our clients still talk about the gift months later.",
    author: "Marketing Head, Financial Services Firm",
  },
  {
    quote: "What stood out was the thought behind each item. It wasn't just a hamper — it felt like a curated experience.",
    author: "Founder, D2C Brand (Growth Stage)",
  },
];

const Testimonials = () => (
  <section className="py-24 lg:py-32 bg-sand-light">
    <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
      <AnimatedSection className="text-center mb-16">
        <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">Voices</p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground font-light tracking-[0.01em]">
          What They <span className="font-medium">Say</span>
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <AnimatedSection key={i} delay={i * 0.15}>
            <div className="p-8 bg-background rounded-sm border border-border h-full flex flex-col hover:shadow-md hover:-translate-y-1 transition-all duration-400">
              <p className="text-foreground/85 font-body text-sm leading-relaxed italic flex-1">
                "{t.quote}"
              </p>
              <p className="text-muted-foreground font-body text-xs mt-6 pt-4 border-t border-border">
                — {t.author}
              </p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
