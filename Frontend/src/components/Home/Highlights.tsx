import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const highlights = [
  {
    title: "Restaurant",
    description:
      "Indulge in crafted gourmet cuisine, where every dish blends fresh ingredients, artistry, and authentic flavor.",
    link: "/menu",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    accent: "#c2a35d",
  },
  {
    title: "Bar",
    description:
      "Sip signature cocktails and premium spirits in a warm, ambient setting made for conversations and memories.",
    // Link removed for Bar to trigger toast action
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    accent: "#b49552",
  },
  {
    title: "Lodge",
    description:
      "Retreat to our elegant rooms designed for relaxation, complete with modern comforts and serene views.",
    link: "/lodge",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    accent: "#a0865a",
  },
];

export function Highlights() {
  const { toast } = useToast();

  const handleBarClick = () => {
    toast({
      title: "Bar Enquiry",
      description: "Please contact +91 78993 89868 for bar enquiries.",
    });
  };

  return (
    <section className="relative py-24 bg-[#0b0b0b] overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-[#c2a35d] mb-4 tracking-wide">
            Highlights
          </h2>
          <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
            Relish the finest at <strong className="text-[#c2a35d]">RELISH</strong>. We offer exquisite dining, an intimate bar, and luxurious rooms. We&apos;ll also help you discover cultural adventures, all curated to give you an unforgettable experience.
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.2 }}
        >
          {highlights.map((item, idx) => (
            <motion.div
              key={item.title}
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, type: "spring", stiffness: 120 }}
            >
              <div
                className="w-full h-64 rounded-3xl overflow-hidden shadow-2xl"
                style={{ backgroundImage: `url(${item.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
              />
              <h3 className="text-2xl font-bold mt-6 mb-3" style={{ color: item.accent }}>
                {item.title}
              </h3>
              <p className="text-gray-300 text-base mb-6">{item.description}</p>

              {item.link ? (
                <Link
                  to={item.link}
                  className="inline-block px-6 py-3 rounded-xl font-semibold text-black"
                  style={{ backgroundColor: item.accent }}
                >
                  Explore {item.title}
                </Link>
              ) : (
                <button
                  onClick={handleBarClick}
                  className="inline-block px-6 py-3 rounded-xl font-semibold text-black cursor-pointer hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: item.accent }}
                >
                  Enquiry
                </button>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
