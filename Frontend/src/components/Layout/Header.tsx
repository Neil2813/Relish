import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Lodge", href: "/lodge" },
  { name: "Tourist Attractions", href: "/tourist" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${scrolled
        ? "backdrop-blur-md bg-[#121212]/80 shadow-md"
        : "bg-[#121212]"
        }`}
    >
      <div className="mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center space-x-3">
            <motion.img
              src="/logo.png"
              alt="Relish Logo"
              className="h-10 w-10 object-contain"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 280 }}
            />
            <div className="flex flex-col leading-tight">
              <span className="text-2xl font-bold text-[#c2a35d] font-poppins">
                RELISH
              </span>
              <span className="hidden sm:block text-xs text-white/70 tracking-wide">
                Restaurant • Bar • Lodge
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * idx, duration: 0.35 }}
              >
                <Link
                  to={item.href}
                  className={`relative text-sm font-medium tracking-wide transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#c2a35d] after:transition-all after:duration-300 hover:after:w-full ${location.pathname === item.href
                    ? "text-[#c2a35d] after:w-full"
                    : "text-white/70 hover:text-[#c2a35d]"
                    }`}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Call Button & Mobile Toggle */}
          <div className="flex items-center space-x-4">
            {/* Desktop Call Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="hidden sm:block"
            >
              <Button
                asChild
                className="bg-[#c2a35d] text-black font-semibold rounded-full px-6 py-2 shadow-sm transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                <a href="tel:+917899389868" className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
              </Button>
            </motion.div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-300 hover:text-[#c2a35d] transition-colors p-2"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[#1a1a1a] border-t border-gray-800"
        >
          <div className="flex flex-col space-y-4 p-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-lg font-medium transition-colors duration-300 ${location.pathname === item.href
                  ? "text-[#c2a35d]"
                  : "text-gray-300 hover:text-[#c2a35d]"
                  }`}
              >
                {item.name}
              </Link>
            ))}
            <a
              href="tel:+917899389868"
              className="flex items-center gap-2 text-[#c2a35d] font-semibold mt-4"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};
