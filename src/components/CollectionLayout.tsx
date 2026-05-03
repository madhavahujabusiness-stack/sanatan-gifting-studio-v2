import { ReactNode } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";

interface CollectionLayoutProps {
  title: string;
  subtitle: string;
  byline: string;
  openingLine?: string;
  bestFor?: { useCases: string[]; teamSize: string };
  shlok: string;
  shlokMeaning: string;
  explanation: string[];
  heroImage: string;
  children: ReactNode;
}

const CollectionLayout = ({
  title,
  subtitle,
  byline,
  openingLine,
  bestFor,
  shlok,
  shlokMeaning,
  explanation,
  heroImage,
  children,
}: CollectionLayoutProps) => (
  <>
    <Navbar />
    <main>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-16">
        <img src={heroImage} alt={title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/50 to-charcoal/60" />
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center max-w-3xl py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className="font-display text-sand/40 text-sm tracking-[0.35em] mb-6">
              शुभारम्भ · संगम · समर्पण
            </p>
            <h1 className="font-display text-4xl md:text-6xl text-sand font-light mb-5 leading-[1.15] tracking-[0.01em]">
              {title} — <span className="font-medium text-gradient-gold">{subtitle}</span>
            </h1>
            <p className="text-sand/75 font-body text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              {byline}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Opening line + best for */}
      {(openingLine || bestFor) && (
        <section className="py-12 lg:py-16 bg-sand-light">
          <div className="container mx-auto px-4 lg:px-8 max-w-3xl text-center">
            <AnimatedSection>
              {openingLine && (
                <p className="font-display text-xl md:text-2xl text-foreground italic leading-relaxed mb-6">
                  "{openingLine}"
                </p>
              )}
              {bestFor && (
                <div className="flex flex-wrap justify-center gap-3 mb-4">
                  {bestFor.useCases.map((uc) => (
                    <span key={uc} className="text-muted-foreground font-body text-sm px-4 py-2 border border-border rounded-sm bg-background">
                      {uc}
                    </span>
                  ))}
                </div>
              )}
              {bestFor && (
                <p className="text-muted-foreground font-body text-xs">
                  Team size: <span className="text-foreground font-medium">{bestFor.teamSize}</span>
                </p>
              )}
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Products */}
      {children}

      {/* Shlok meaning section */}
      <section className="py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl text-center">
          <AnimatedSection>
            <p className="font-display text-sm text-gold/60 tracking-[0.2em] mb-4">{shlok}</p>
            <p className="font-display text-xl md:text-2xl text-primary italic mb-8 leading-relaxed">"{shlokMeaning}"</p>
            <div className="flex flex-wrap justify-center gap-4">
              {explanation.map((e, i) => (
                <span key={i} className="text-muted-foreground font-body text-sm px-5 py-2.5 border border-border rounded-sm">
                  {e}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Pilot CTA */}
      <section className="py-12 bg-sand-light">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <a
              href="https://wa.me/918826264171?text=Hi%2C%20I%E2%80%99d%20like%20to%20start%20with%20a%20pilot%20batch."
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold font-body text-sm tracking-wide hover:text-gold-light transition-colors duration-300"
            >
              Start with a pilot batch →
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]">
          <div className="absolute top-0 right-0 w-72 h-72 bg-gold rounded-full blur-3xl" />
        </div>
        <AnimatedSection>
          <div className="container mx-auto px-4 max-w-2xl relative z-10">
            <h2 className="font-display text-3xl md:text-4xl text-primary-foreground font-light mb-6 tracking-[0.01em]">
              Ready to create your kit?
            </h2>
            <p className="text-primary-foreground/50 font-body text-xs mb-8">
              Customise for your team · Designed around your use case
            </p>
            <a
              href="https://wa.me/918826264171"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gold text-charcoal px-10 py-4 rounded-sm font-body text-sm tracking-wide hover:bg-gold-light hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
            >
              Enquire Now on WhatsApp
            </a>
          </div>
        </AnimatedSection>
      </section>
    </main>
    <Footer />
  </>
);

export default CollectionLayout;
