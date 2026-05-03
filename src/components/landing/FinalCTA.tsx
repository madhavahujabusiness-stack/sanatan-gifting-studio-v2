import AnimatedSection from "@/components/AnimatedSection";

const FinalCTA = () => (
  <section className="py-28 lg:py-36 bg-primary relative overflow-hidden">
    <div className="absolute inset-0 opacity-[0.06]">
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
    </div>

    <div className="container mx-auto px-4 lg:px-8 max-w-3xl text-center relative z-10">
      <AnimatedSection>
        <h2 className="font-display text-3xl md:text-5xl text-primary-foreground font-light mb-6 tracking-[0.01em]">
          Let's create something <span className="text-gradient-gold font-medium">thoughtful for your team.</span>
        </h2>
        <p className="text-primary-foreground/65 font-body text-base mb-10 max-w-xl mx-auto leading-relaxed">
          Whether it's 25 onboarding kits or 500 event gifts, we'll design an experience aligned with your intent.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/918826264171"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-charcoal px-10 py-4 rounded-sm font-body text-sm tracking-wide hover:bg-gold-light hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
          >
            WhatsApp Us
          </a>
          <a
            href="mailto:hello@proudlysanatan.com"
            className="border border-primary-foreground/20 text-primary-foreground px-10 py-4 rounded-sm font-body text-sm tracking-wide hover:bg-primary-foreground/5 hover:border-primary-foreground/30 transition-all duration-300"
          >
            hello@proudlysanatan.com
          </a>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default FinalCTA;
