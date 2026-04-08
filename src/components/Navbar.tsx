import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Scissors, X, Menu } from "lucide-react";
import { cn } from "../lib/utils";
import { AnimatePresence, motion } from "motion/react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Startseite", path: "/#home" },
    { name: "Leistungen", path: "/#services" },
    { name: "Über uns", path: "/#about" },
    { name: "Galerie", path: "/gallery" },
    { name: "Jetzt buchen", path: "/book", highlight: true },
  ];

  const handleLinkClick = (path: string) => {
    setIsOpen(false);
    if (path.startsWith("/#")) {
      const id = path.replace("/#", "");
      const element = document.getElementById(id);
      if (element && location.pathname === "/") {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-charcoal/80 backdrop-blur-md border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link
            to="/"
            className="flex items-center space-x-2 group"
            onClick={() => handleLinkClick("/#home")}
          >
            <Scissors className="w-8 h-8 text-gold group-hover:rotate-45 transition-transform duration-500" />
            <span className="font-serif text-2xl tracking-tighter text-cream">
              MO
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => handleLinkClick(link.path)}
                className={cn(
                  "text-sm font-medium tracking-widest uppercase transition-colors duration-300",
                  (location.pathname === "/" &&
                    location.hash === link.path.replace("/", "")) ||
                    location.pathname === link.path
                    ? "text-gold"
                    : "text-cream/70 hover:text-gold",
                  link.highlight &&
                    "bg-gold text-charcoal px-6 py-2 rounded-none hover:bg-cream hover:text-charcoal",
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gold p-2"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-charcoal border-b border-gold/10"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => handleLinkClick(link.path)}
                  className={cn(
                    "block text-lg font-serif tracking-widest uppercase py-2",
                    (location.pathname === "/" &&
                      location.hash === link.path.replace("/", "")) ||
                      location.pathname === link.path
                      ? "text-gold"
                      : "text-cream/70",
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
