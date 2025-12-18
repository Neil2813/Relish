import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "/logo.png"; // replace with your logo path

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000); // Show splash for 3 seconds
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#121212] text-[#c2a35d]"
      >
        {/* Circle container for logo */}
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#c2a35d]/10 flex items-center justify-center mb-6 shadow-lg">
          <img
            src={logo}
            alt="Relish Logo"
            className="max-w-2/3 max-h-2/3 object-contain"
          />
        </div>

        {/* Greeting message */}
        <p className="text-center text-lg md:text-xl font-semibold">
          Welcome to RELISH Restaurant, Bar & Lodge
        </p>
      </motion.div>
    </AnimatePresence>
  );
}
