import AnimatedSection from "@/components/AnimatedSection";
import { Heart, Repeat, Leaf, Sparkles } from "lucide-react";

const points = [
  { icon: Heart, title: "Designed with Intention", desc: "Every product carries a purpose beyond aesthetics." },
  { icon: Leaf, title: "Rooted Yet Modern", desc: "Heritage-inspired designs that feel contemporary." },
  { icon: Repeat, title: "Built for Daily Use", desc: "Gifts that become part of the recipient's everyday life." },
  { icon: Sparkles, title: "A Subtle Wow Factor", desc: "A thoughtful detail that creates a lasting impression without being loud." },
];

const WhyDifferent = () => (
  <section className="py-24 lg:py-32 bg-background">
    <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
      <AnimatedSection className="text-center mb-16">
        <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">The Difference</p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground font-light tracking-[0.01em]">
          Why This <span className="font-medium">Feels Different</span>
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {points.map((p, i) => (
          <AnimatedSection key={p.title} delay={i * 0.12}>
            <div className="relative p-8 rounded-sm border border-border overflow-hidden group hover:border-gold/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-500">
              {/* Subtle background texture */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.04] via-transparent to-primary/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <p.icon className="w-5 h-5 text-gold mb-5 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-display text-xl text-foreground mb-2 tracking-[0.01em]">{p.title}</h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">{p.desc}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default WhyDifferent;
