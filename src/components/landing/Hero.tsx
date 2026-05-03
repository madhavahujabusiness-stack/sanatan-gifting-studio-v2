import { motion } from "framer-motion";
import CatalogueFormDialog from "@/components/CatalogueFormDialog";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <img
      src={heroBg}
      alt="Premium corporate gifting setup"
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/50 to-charcoal/60" />

    <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center max-w-4xl">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        className="font-display text-sand/40 text-sm md:text-base tracking-[0.35em] mb-8"
      >
        शुभारम्भ · संगम · समर्पण
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-sand leading-[1.15] mb-7 tracking-[0.01em]"
      >
        Corporate Gifting,{" "}
        <span className="text-gradient-gold font-medium">Rooted in Indian Heritage.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="text-sand/75 font-body text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
      >
        Designed for modern teams — where every gift reflects intention, meaning, and everyday utility.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
      >
        <a
          href="#collections"
          className="bg-primary text-primary-foreground px-10 py-4 rounded-sm font-body text-sm tracking-wide hover:bg-wine-light hover:shadow-lg transition-all duration-300"
        >
          Explore Collections
        </a>
        <a
          href="https://wa.me/918826264171"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-gold/40 text-gold px-10 py-4 rounded-sm font-body text-sm tracking-wide hover:bg-gold/10 hover:border-gold/60 transition-all duration-300"
        >
          Enquire Now
        </a>
        <CatalogueFormDialog
          trigger={
            <button className="border border-sand/30 text-sand px-10 py-4 rounded-sm font-body text-sm tracking-wide hover:bg-sand/10 hover:border-sand/50 transition-all duration-300">
              Download Catalogue
            </button>
          }
        />
      </motion.div>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, delay: 1.8 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2"
    >
      <div className="w-px h-14 bg-gradient-to-b from-gold/40 to-transparent" />
    </motion.div>
  </section>
);

export default Hero;
