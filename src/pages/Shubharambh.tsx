import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CollectionLayout from "@/components/CollectionLayout";
import ProductCard from "@/components/ProductCard";
import AnimatedSection from "@/components/AnimatedSection";
import SEO from "@/components/SEO";
import heroImg from "@/assets/collection-shubharambh.jpg";
import hamperImg from "@/assets/kit-hamper.jpg";

import laptopSleeve from "@/assets/products/laptop-sleeve.jpg";
import techOrganiser from "@/assets/products/tech-organiser.jpg";
import planter from "@/assets/products/planter.jpg";
import artifactStand from "@/assets/products/artifact-stand.jpg";
import planner from "@/assets/products/planner.jpg";
import deskmat from "@/assets/products/deskmat.jpg";

const essentialProducts = [
  { name: "Laptop Sleeve with Stand", benefit: "Protection meets productivity — unfolds into an ergonomic stand", image: laptopSleeve },
  { name: "Tech Organiser", benefit: "Keeps everyday work clutter-free", image: techOrganiser },
  { name: "Planter", benefit: "Symbolizes growth and continuity at work", image: planter },
  { name: "Shlok Desk Artifact", benefit: "Brings cultural grounding into modern desks", image: artifactStand },
  { name: "Planner with Organiser", benefit: "Helps new employees structure their first weeks", image: planner },
];

const signatureProducts = [
  { name: "Tech Organiser", benefit: "Premium multi-compartment design for the modern professional", image: techOrganiser },
  { name: "Planter", benefit: "Curated greenery that brings calm to any workspace", image: planter },
  { name: "Desk Mat", benefit: "Full-surface premium mat with optional wireless charging", image: deskmat },
  { name: "Premium Shlok Artifact", benefit: "Elevated craftsmanship with hand-finished details", image: artifactStand },
  { name: "Laptop Sleeve with Stand", benefit: "Premium leather sleeve that transforms into a work station", image: laptopSleeve },
  { name: "Planner (Multi-Pocket)", benefit: "Multi-pocket organiser for documents, cards, and notes", image: planner },
];

const Shubharambh = () => {
  const [tier, setTier] = useState<"essential" | "signature">("essential");
  const products = tier === "essential" ? essentialProducts : signatureProducts;

  return (
    <>
    <SEO
      title="Shubharambh — Employee Onboarding Kits | Proudly Sanatan"
      description="Premium employee onboarding kits rooted in Indian heritage. Thoughtfully designed welcome boxes for new hires with daily-use products."
      path="/shubharambh"
    />
    <CollectionLayout
      title="Shubharambh"
      subtitle="For New Beginnings"
      byline="The first day sets the tone for everything that follows."
      openingLine="Designed to shape the first impression of every new employee"
      bestFor={{ useCases: ["Employee onboarding", "New team setups", "First impressions"], teamSize: "10–500+" }}
      shlok="कर्मण्येवाधिकारस्ते"
      shlokMeaning="You have the right to work, but never to the fruit of work."
      explanation={["Meaning", "Experience", "Outcome"]}
      heroImage={heroImg}
    >
      <section className="py-16 lg:py-24 bg-sand-light">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl text-foreground font-light mb-8 tracking-[0.01em]">
              Choose Your Kit
            </h2>

            <div className="inline-flex bg-background border border-border rounded-sm overflow-hidden">
              <button
                onClick={() => setTier("essential")}
                className={`px-8 py-3.5 font-body text-sm transition-all duration-400 ${
                  tier === "essential"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Essential
              </button>
              <button
                onClick={() => setTier("signature")}
                className={`px-8 py-3.5 font-body text-sm transition-all duration-400 ${
                  tier === "signature"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Signature
              </button>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={tier}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="text-muted-foreground font-body text-sm mt-5"
              >
                {tier === "essential"
                  ? "A thoughtfully curated welcome — everything a new team member needs."
                  : "The elevated experience — premium materials, expanded selection."}
              </motion.p>
            </AnimatePresence>
          </AnimatedSection>

          <AnimatePresence mode="wait">
            <motion.div
              key={tier}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
            >
              {products.map((p) => (
                <ProductCard key={`${tier}-${p.name}`} {...p} />
              ))}
            </motion.div>
          </AnimatePresence>

          <AnimatedSection className="max-w-lg mx-auto text-center">
            <div className="rounded-sm overflow-hidden border border-border shadow-md">
              <img src={hamperImg} alt={`Shubharambh ${tier} kit`} loading="lazy" className="w-full" />
            </div>
          </AnimatedSection>
        </div>
      </section>
    </CollectionLayout>
    </>
  );
};

export default Shubharambh;
