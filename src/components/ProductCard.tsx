import { motion } from "framer-motion";

interface ProductCardProps {
  image: string;
  name: string;
  benefit: string;
}

const ProductCard = ({ image, name, benefit }: ProductCardProps) => (
  <motion.div
    whileHover={{ y: -6 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="group bg-background rounded-sm border border-border overflow-hidden hover:border-gold/30 hover:shadow-lg transition-all duration-400"
  >
    <div className="aspect-square overflow-hidden bg-sand-light">
      <img
        src={image}
        alt={name}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-600"
        style={{ transform: "scale(1)", transition: "transform 0.6s ease-out" }}
      />
    </div>
    <div className="p-6">
      <h3 className="font-display text-lg text-foreground mb-1.5">{name}</h3>
      <p className="text-muted-foreground font-body text-xs leading-relaxed">{benefit}</p>
    </div>
  </motion.div>
);

export default ProductCard;
