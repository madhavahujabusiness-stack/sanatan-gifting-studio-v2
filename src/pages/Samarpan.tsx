import { motion } from "framer-motion";
import CollectionLayout from "@/components/CollectionLayout";
import AnimatedSection from "@/components/AnimatedSection";
import SEO from "@/components/SEO";
import heroImg from "@/assets/collection-samarpan.jpg";
import { Crown, Gift, Users } from "lucide-react";

const useCases = [
  { icon: Crown, title: "Leadership Gifting", desc: "For CXOs, board members, and senior leadership — a gift that commands respect." },
  { icon: Users, title: "Client Appreciation", desc: "Strengthen key relationships with gifts that reflect the depth of your partnership." },
  { icon: Gift, title: "High-Value Relationships", desc: "For moments that require deeper intention — where standard gifting falls short." },
];

const Samarpan = () => (
  <>
  <SEO
    title="Samarpan — VIP & Leadership Gifting | Proudly Sanatan"
    description="Bespoke luxury gifting for CXOs, board members, and high-value relationships. Custom-curated premium experiences rooted in Indian heritage."
    path="/samarpan"
  />
  <CollectionLayout
    title="Samarpan"
    subtitle="For Thoughtful, Premium Gifting"
    byline="For moments that require deeper intention."
    openingLine="For moments where standard gifting falls short"
    bestFor={{ useCases: ["Leadership gifting", "Client appreciation", "High-value relationships"], teamSize: "Small, curated" }}
    shlok="तन्मे मनः शिवसंकल्पमस्तु"
    shlokMeaning="May my mind be filled with noble intentions."
    explanation={["Leadership Gifting", "Client Appreciation", "High-Value Relationships"]}
    heroImage={heroImg}
  >
    <section className="py-20 lg:py-32 bg-sand-light">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <AnimatedSection className="text-center mb-20">
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-5">Beyond Standard</p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground font-light mb-5 tracking-[0.01em]">
            This is <span className="font-medium">VIP Gifting</span>
          </h2>
          <p className="text-muted-foreground font-body text-base max-w-xl mx-auto leading-relaxed">
            Samarpan is not a catalogue — it's a bespoke experience. Every box is curated based on your relationship,
            the occasion, and the message you want to convey.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {useCases.map((uc, i) => (
            <AnimatedSection key={uc.title} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4 }}
                className="p-10 bg-background rounded-sm border border-border text-center hover:border-gold/30 hover:shadow-md transition-all duration-400"
              >
                <uc.icon className="w-6 h-6 text-gold mx-auto mb-5" />
                <h3 className="font-display text-xl text-foreground mb-3">{uc.title}</h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">{uc.desc}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center">
          <div className="p-14 bg-primary rounded-sm relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.06]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold rounded-full blur-3xl" />
            </div>
            <div className="relative z-10">
              <h3 className="font-display text-2xl md:text-3xl text-primary-foreground font-light mb-5 tracking-[0.01em]">
                Every Samarpan box is <span className="text-gradient-gold font-medium">custom-curated</span>
              </h3>
              <p className="text-primary-foreground/65 font-body text-sm mb-8 max-w-md mx-auto leading-relaxed">
                Share your vision with us, and we'll craft a luxury gifting experience that speaks volumes without saying a word.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center text-xs font-body text-primary-foreground/45">
                <span>✦ Luxury packaging</span>
                <span>✦ Premium materials</span>
                <span>✦ Curated experience</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </CollectionLayout>
  </>
);

export default Samarpan;
