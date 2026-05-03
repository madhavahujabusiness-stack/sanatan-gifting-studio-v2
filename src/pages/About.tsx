import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import SEO from "@/components/SEO";
import CatalogueFormDialog from "@/components/CatalogueFormDialog";

const About = () => (
  <>
    <SEO
      title="About Us — Proudly Sanatan | Premium Corporate Gifting with Purpose"
      description="Discover the story behind Proudly Sanatan — why we create meaningful corporate gifting experiences rooted in Indian heritage, intention, and everyday utility."
      path="/about"
    />
    <Navbar />
    <main>
      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-sand-light">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl text-center">
          <AnimatedSection>
            <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-6">Our Story</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground font-light mb-8 tracking-[0.01em] leading-[1.15]">
              Gifting should mean <span className="font-medium">something.</span>
            </h1>
            <p className="text-muted-foreground font-body text-base md:text-lg leading-relaxed max-w-xl mx-auto">
              Somewhere along the way, corporate gifting became transactional — bulk orders, generic mugs, forgettable 
              hampers that end up in drawers. We felt that needed to change.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Origin */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl text-foreground font-light mb-8 tracking-[0.01em]">
              Why we started
            </h2>
            <div className="space-y-6 text-muted-foreground font-body text-base leading-relaxed">
              <p>
                We noticed a gap — companies invest deeply in culture, employer branding, and team building, 
                yet the "gifts" they hand out feel disconnected from all of that. A branded notebook doesn't 
                say <em>"we thought about you."</em>
              </p>
              <p>
                Proudly Sanatan was born from a simple belief: that India's cultural heritage holds timeless 
                design principles — of intention, craftsmanship, and meaning — that modern teams deserve to experience.
              </p>
              <p>
                We don't just design products. We design <strong className="text-foreground font-medium">moments</strong> — 
                the feeling when a new hire opens a box and realises their company actually cared.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 lg:py-28 bg-sand-light">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl text-foreground font-light mb-12 tracking-[0.01em]">
              Our philosophy
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { title: "Not products — experiences", desc: "Every kit is a narrative. It tells your team that this organisation thinks beyond the transaction." },
              { title: "Not gifting — intention", desc: "We start with why you're gifting, not what. The 'what' follows naturally when intention is clear." },
              { title: "Utility over novelty", desc: "Every item is designed for daily use — not a shelf trophy. A gift that's used is a gift that's remembered." },
              { title: "Culture without cliché", desc: "Rooted in Indian heritage but presented with modern restraint. Thoughtful, not preachy." },
            ].map((item) => (
              <AnimatedSection key={item.title}>
                <div className="p-8 bg-background rounded-sm border border-border">
                  <h3 className="font-display text-xl text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl text-foreground font-light mb-8 tracking-[0.01em]">
              What makes us different
            </h2>
            <div className="space-y-6 text-muted-foreground font-body text-base leading-relaxed">
              <p>
                We obsess over the details most gifting companies skip — the unboxing sequence, the weight of 
                the paper, the shlok inside the lid, the way a planter sits on a modern desk.
              </p>
              <p>
                Every collection is designed around a specific <strong className="text-foreground font-medium">use case</strong> — 
                onboarding, events, or VIP relationships — so the gifting experience feels relevant, not random.
              </p>
              <p>
                And everything we create is meant to be <strong className="text-foreground font-medium">used daily</strong>. 
                Because a gift that lives on someone's desk is a gift that keeps your brand alive.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-primary relative overflow-hidden">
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
              <CatalogueFormDialog
                trigger={
                  <button className="border border-primary-foreground/20 text-primary-foreground px-10 py-4 rounded-sm font-body text-sm tracking-wide hover:bg-primary-foreground/5 hover:border-primary-foreground/30 transition-all duration-300">
                    Download Catalogue
                  </button>
                }
              />
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default About;
