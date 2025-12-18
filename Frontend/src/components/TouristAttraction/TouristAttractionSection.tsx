import React from "react";
import { motion } from "framer-motion";
import { TouristAttractionItemCard } from "./TouristAttractionItemCard";
import { TouristAttraction } from "@/contexts/TouristAttractionContext";

interface TouristAttractionSectionProps {
  title?: string; // optional section title (defaults to "Tourist Attractions")
  attractions: TouristAttraction[];
}

export function TouristAttractionSection({ title = "Tourist Attractions", attractions }: TouristAttractionSectionProps) {
  const sectionId = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <motion.section
      id={sectionId}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="mb-12 scroll-mt-24"
    >
      {/* Section Header */}
      <div className="flex items-center space-x-3 mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-[#D4AF37]">{title}</h2>
        <div className="w-3 h-3 rounded-full border border-white bg-[#D4AF37]" />
      </div>

      {/* Attractions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center">
        {attractions.map((item, index) => (
          <div key={`${item.name}-${index}`} className="w-full max-w-xs">
            <TouristAttractionItemCard item={item} />
          </div>
        ))}
      </div>
    </motion.section>
  );
}
