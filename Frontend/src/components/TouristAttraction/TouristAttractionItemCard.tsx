import React, { useState } from "react";
import { Heart, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { TouristAttraction } from "@/contexts/TouristAttractionContext";

interface TouristAttractionItemCardProps {
  item: TouristAttraction;
}

export function TouristAttractionItemCard({
  item,
}: TouristAttractionItemCardProps) {
  const [isFavorite, setIsFavorite] = useState(() => {
    const favorites = JSON.parse(
      localStorage.getItem("tourist-favorites") || "[]"
    );
    return favorites.includes(item.name);
  });

  const toggleFavorite = () => {
    const favorites = JSON.parse(
      localStorage.getItem("tourist-favorites") || "[]"
    );
    const newFavorites = isFavorite
      ? favorites.filter((name: string) => name !== item.name)
      : [...favorites, item.name];
    localStorage.setItem("tourist-favorites", JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -3, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <Card
        className="overflow-hidden rounded-2xl shadow-md bg-[#121212] border border-[#c2a35d]/20"
        style={{ backdropFilter: "blur(6px)" }}
      >
        <CardContent className="p-4 flex flex-col gap-2">
          {/* Header Row: Name + Favorite */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className="font-semibold text-[#f5f5f5] text-base leading-snug line-clamp-2">
                {item.name}
              </h3>
              <Badge className="mt-1 bg-[#D4AF37] text-black px-2 py-0.5 text-[10px]">
                {item.category}
              </Badge>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleFavorite}
              className="h-7 w-7 rounded-full bg-[#1a1a1a] hover:bg-[#222222] transition-colors flex-shrink-0"
            >
              <Heart
                className={`h-4 w-4 ${
                  isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"
                }`}
              />
            </Button>
          </div>

          {/* Description */}
          <p className="text-xs text-gray-400 line-clamp-3">
            {item.description}
          </p>

          {/* Distance / Meta */}
          <div className="flex items-center justify-between mt-2">
            <span className="flex items-center gap-1 text-sm font-bold text-[#D4AF37]">
              <MapPin className="w-4 h-4" /> {item.distance_km} km
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
