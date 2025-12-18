import React from "react";
import { motion } from "framer-motion";
import { Heart, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const highlights = [
  {
    icon: Heart,
    title: "Family Tradition",
    desc: "Three generations crafting memorable dining experiences.",
  },
  {
    icon: Users,
    title: "Community Focus",
    desc: "Bringing people together through authentic flavors.",
  },
  {
    icon: Award,
    title: "Quality Promise",
    desc: "Fresh ingredients, traditional recipes, modern comfort.",
  },
];

export default function AboutPreview() {
  return (
    <section className="relative py-24 bg-[#0b0b0b] overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-[#c2a35d] mb-4 tracking-wide">
            Our <span className="text-white">Story</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-300 text-lg leading-relaxed">
            At <strong className="text-[#c2a35d]">RELISH</strong>, where we believe in the perfect blend of old and new. Our culinary team takes classic traditions and infuses them with modern, innovative flavors, creating a menu designed to delight and surprise. It's a taste experience you won't soon forget.
          </p>
        </motion.div>

        {/* Glass Playcards */}
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, type: "spring", stiffness: 120 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-md rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl hover:shadow-3xl transition-all duration-500 cursor-pointer"
              >
                <div className="w-20 h-20 flex items-center justify-center rounded-full bg-[#c2a35d] mb-6 shadow-lg">
                  <Icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-200 text-base leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link to="/about">
            <Button
              size="lg"
              className="bg-[#c2a35d] hover:bg-[#FFD966] text-black px-10 py-4 rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              Learn More About Us
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Optional Background Layer */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0a1128] via-[#0c163d] to-[#0a1128] opacity-60"></div>
    </section>
  );
}
