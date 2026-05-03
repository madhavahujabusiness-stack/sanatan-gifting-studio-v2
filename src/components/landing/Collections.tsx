import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import shubharambhImg from "@/assets/collection-shubharambh.jpg";
import sangamImg from "@/assets/collection-sangam.jpg";
import samarpanImg from "@/assets/collection-samarpan.jpg";

const collections = [
  {
    title: "Shubharambh",
    subtitle: "For New Beginnings",
    desc: "Welcome kits that set the tone from day one. Designed for onboarding, first impressions, and fresh starts.",
    image: shubharambhImg,
    to: "/shubharambh",
  },
  {
    title: "Sangam",
    subtitle: "For Meaningful Connections",
    desc: "Event-ready gifts that build lasting relationships. Perfect for conferences, milestones, and celebrations.",
    image: sangamImg,
    to: "/sangam",
  },
  {
    title: "Samarpan",
    subtitle: "For Thoughtful, Premium Gifting",
    desc: "VIP-level curation for leadership gifting, client appreciation, and high-value relationships.",
    image: samarpanImg,
    to: "/samarpan",
  },
];

const Collections = () => (
  <section id="collections" className="py-24 lg:py-32 bg-sand-light">
    <div className="container mx-auto px-4 lg:px-8">
      <AnimatedSection className="text-center mb-16">
        <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">Our Collections</p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground font-light tracking-[0.01em]">
          Three Paths, <span className="font-medium">One Purpose</span>
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {collections.map((c, i) => (
          <AnimatedSection key={c.title} delay={i * 0.15}>
            <Link to={c.to} className="group block">
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative overflow-hidden rounded-sm aspect-[4/5] shadow-md hover:shadow-xl transition-shadow duration-500"
              >
                <img
                  src={c.image}
                  alt={c.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  width={1280}
                  height={720}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-charcoal/10 group-hover:from-charcoal/95 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <p className="text-gold text-xs tracking-[0.2em] uppercase font-body mb-2">{c.subtitle}</p>
                  <h3 className="font-display text-2xl md:text-3xl text-sand mb-3">{c.title}</h3>
                  <p className="text-sand/65 font-body text-sm leading-relaxed mb-5">{c.desc}</p>
                  <span className="inline-flex items-center text-gold text-sm font-body font-medium group-hover:gap-3 gap-2 transition-all duration-300 tracking-wide">
                    View Collection <span className="text-lg">→</span>
                  </span>
                </div>
              </motion.div>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default Collections;
