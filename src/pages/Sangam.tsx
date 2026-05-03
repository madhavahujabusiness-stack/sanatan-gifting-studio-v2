import CollectionLayout from "@/components/CollectionLayout";
import ProductCard from "@/components/ProductCard";
import AnimatedSection from "@/components/AnimatedSection";
import SEO from "@/components/SEO";
import heroImg from "@/assets/collection-sangam.jpg";

import planter from "@/assets/products/planter.jpg";
import planner from "@/assets/products/planner.jpg";
import artifactStand from "@/assets/products/artifact-stand.jpg";
import piggyBank from "@/assets/products/piggy-bank.jpg";
import toteBag from "@/assets/products/tote-bag.jpg";
import coasters from "@/assets/products/coasters.jpg";

const products = [
  { name: "Planter", benefit: "Event-friendly greenery that guests take home and remember", image: planter },
  { name: "Planner", benefit: "Elegant planning companion for every professional", image: planner },
  { name: "Shlok Artifact", benefit: "Compact wisdom piece perfect for desks and shelves", image: artifactStand },
  { name: "Wooden Piggy Bank with Planter & Calendar", benefit: "A delightful three-in-one desk companion", image: piggyBank },
  { name: "Cotton Tote Bag", benefit: "Sustainable style statement for everyday carry", image: toteBag },
  { name: "Coasters", benefit: "Art-inspired coasters that elevate any table setting", image: coasters },
];

const Sangam = () => (
  <>
  <SEO
    title="Sangam — Corporate Event Gifting | Proudly Sanatan"
    description="Modular event gifting kits for corporate offsites, conferences, and team-building. Mix and match products rooted in Indian heritage."
    path="/sangam"
  />
  <CollectionLayout
    title="Sangam"
    subtitle="For Meaningful Connections"
    byline="Where moments turn into lasting relationships."
    openingLine="Designed for events where your brand needs to be remembered, not just seen"
    bestFor={{ useCases: ["Corporate events", "Offsites / conferences", "Community building"], teamSize: "25–1000+" }}
    shlok="संगच्छध्वं संवदध्वं"
    shlokMeaning="Let us move together, let us speak together."
    explanation={["Relationship Building", "Event Recall", "Everyday Usage"]}
    heroImage={heroImg}
  >
    <section className="py-16 lg:py-24 bg-sand-light">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl text-foreground font-light mb-4 tracking-[0.01em]">
            Modular Gifting — <span className="font-medium">Mix & Match</span>
          </h2>
          <p className="text-muted-foreground font-body text-sm max-w-xl mx-auto">
            Choose any combination of products to create the perfect event gift. Every item is designed to stand alone or complement the others.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <AnimatedSection key={p.name} delay={i * 0.08}>
              <ProductCard {...p} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </CollectionLayout>
  </>
);

export default Sangam;
