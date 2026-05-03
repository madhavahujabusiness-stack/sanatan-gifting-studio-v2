import AnimatedSection from "@/components/AnimatedSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is the minimum order quantity (MOQ)?",
    a: "Our standard MOQ is 25 units for most collections. For fully customized or bespoke kits, we recommend a minimum of 50 units. We're happy to discuss flexible options based on your needs.",
  },
  {
    q: "Can I customize the products with our brand logo?",
    a: "Absolutely. Every kit can be branded with your company logo, custom messaging, and personalized inserts. We offer embossing, printing, and engraving options across most products.",
  },
  {
    q: "What is the typical delivery timeline?",
    a: "Standard orders are fulfilled within 10–15 working days from confirmation. For large or heavily customized orders, we recommend 3–4 weeks lead time. Rush orders can be accommodated on a case-by-case basis.",
  },
  {
    q: "How does pricing work?",
    a: "Pricing depends on the collection, customization level, and quantity. We provide detailed quotes after understanding your requirements. Reach out via WhatsApp or email for a quick estimate.",
  },
];

const FAQ = () => (
  <section className="py-24 lg:py-32 bg-background">
    <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
      <AnimatedSection className="text-center mb-12">
        <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">Questions</p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground font-light">
          Frequently <span className="font-medium">Asked</span>
        </h2>
      </AnimatedSection>

      <AnimatedSection>
        <Accordion type="single" collapsible className="space-y-2">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-sm px-6">
              <AccordionTrigger className="font-body text-sm text-foreground hover:text-primary py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-sm text-muted-foreground pb-5 leading-relaxed">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimatedSection>
    </div>
  </section>
);

export default FAQ;
