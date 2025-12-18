import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const heroImages = [
  {
    url: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Elegant restaurant interior",
  },
  {
    url: "https://images.pexels.com/photos/274192/pexels-photo-274192.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Stylish bar space",
  },
  {
    url: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Cozy lodge room",
  },
];

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!paused) {
      const interval = setInterval(
        () => setCurrent((prev) => (prev + 1) % heroImages.length),
        5000
      );
      return () => clearInterval(interval);
    }
  }, [paused]);

  return (
    <section className="relative w-full h-screen bg-[#0b0b0b] flex items-center">
      <div className="container mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center h-full gap-12">
        {/* Text Section */}
        <motion.div
          className="lg:w-1/2 text-center lg:text-left z-10 relative"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Big centered logo behind text */}
          <img
            src="/logo.png"
            alt="Relish Logo"
            className="pointer-events-none select-none opacity-[0.06] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] md:w-[480px] lg:w-[520px]"
          />

          <motion.h1
            className="relative z-10 text-5xl md:text-6xl font-bold text-[#c2a35d] mb-6 leading-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Experience <span className="accent">Relish</span>
          </motion.h1>

          <motion.p
            className="relative z-10 text-gray-300 text-lg md:text-xl mb-8 max-w-xl mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            Savor exquisite cuisine, sophisticated cocktails, and serene
            accommodations at our refined establishment. We've crafted an
            atmosphere of understated luxury just for you.
          </motion.p>

          <motion.div
            className="relative z-10 flex justify-center lg:justify-start gap-4 flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Button
              asChild
              size="lg"
              className="bg-[#c2a35d] text-black px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-[#b49552] transition-colors duration-300"
            >
              <Link to="/menu">Explore Menu</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-[#c2a35d] text-[#c2a35d] px-8 py-3 rounded-xl font-semibold hover:bg-[#c2a35d] hover:text-black transition-colors duration-300"
            >
              <Link to="/lodge">Book Your Stay</Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Image Carousel */}
        <motion.div
          className="lg:w-1/2 w-full relative rounded-3xl overflow-hidden shadow-2xl cursor-pointer"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative w-full h-96 lg:h-[500px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current}
                src={heroImages[current].url}
                alt={heroImages[current].alt}
                className="w-full h-full object-cover rounded-3xl"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
            </AnimatePresence>

            {/* Navigation */}
            <div className="absolute inset-0 flex items-center justify-between px-4">
              <Button
                variant="ghost"
                size="icon"
                className="bg-black/30 text-white hover:bg-black/50"
                onClick={() =>
                  setCurrent(
                    (prev) => (prev - 1 + heroImages.length) % heroImages.length
                  )
                }
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="bg-black/30 text-white hover:bg-black/50"
                onClick={() =>
                  setCurrent((prev) => (prev + 1) % heroImages.length)
                }
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </div>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
              {heroImages.map((_, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrent(idx)}
                  className={`w-3 h-3 rounded-full ${
                    idx === current ? "bg-[#D4AF37]" : "bg-gray-400/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0b]/70 via-transparent to-[#0b0b0b]/70 pointer-events-none" />
    </section>
  );
}
