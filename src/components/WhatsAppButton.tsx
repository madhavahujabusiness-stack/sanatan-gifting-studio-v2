import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/918826264171?text=Hi%2C%20I%20came%20across%20Proudly%20Sanatan.%20I%E2%80%99m%20exploring%20corporate%20gifting%20options."
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-primary-foreground flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 2, duration: 0.4, ease: "easeOut" }}
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle className="w-6 h-6 text-background" />
  </motion.a>
);

export default WhatsAppButton;
