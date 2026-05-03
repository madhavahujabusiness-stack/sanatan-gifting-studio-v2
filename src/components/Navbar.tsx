import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";
import CatalogueFormDialog from "@/components/CatalogueFormDialog";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/shubharambh", label: "Shubharambh" },
    { to: "/sangam", label: "Sangam" },
    { to: "/samarpan", label: "Samarpan" },
    { to: "/about", label: "About" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity duration-300">
            <img src={logo} alt="Proudly Sanatan" className="h-8 lg:h-9" />
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm font-body tracking-wide transition-colors duration-300 hover:text-primary ${
                  location.pathname === l.to ? "text-primary font-semibold" : "text-muted-foreground"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <CatalogueFormDialog
              trigger={
                <button className="border border-primary text-primary px-5 py-2.5 rounded-sm text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                  Download Catalogue
                </button>
              }
            />
            <a
              href="https://wa.me/918826264171"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-wine-light transition-all duration-300 hover:shadow-md"
            >
              Enquire Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden bg-background border-b border-border overflow-hidden"
            >
              <div className="flex flex-col px-4 py-4 gap-4">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={`text-sm font-body tracking-wide transition-colors ${
                      location.pathname === l.to ? "text-primary font-semibold" : "text-muted-foreground"
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
                <CatalogueFormDialog
                  trigger={
                    <button className="border border-primary text-primary px-5 py-2.5 rounded-sm text-sm font-medium text-center w-full">
                      Download Catalogue
                    </button>
                  }
                />
                <a
                  href="https://wa.me/918826264171"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-primary-foreground px-5 py-2.5 rounded-sm text-sm font-medium text-center"
                >
                  Enquire Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
  );
};

export default Navbar;
