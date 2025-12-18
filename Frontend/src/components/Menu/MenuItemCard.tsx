import React, { useState } from "react";
import { Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MenuItem } from "@/types/menu";
import { motion } from "framer-motion";

interface MenuItemCardProps {
  item: MenuItem;
  isVeg: boolean;
  currency: string;
}

export function MenuItemCard({ item, isVeg, currency }: MenuItemCardProps) {
  const [selectedVariant, setSelectedVariant] = useState<string | null>(
    item.variants ? Object.keys(item.variants)[0] : null
  );

  const [isFavorite, setIsFavorite] = useState(() => {
    const favorites = JSON.parse(
      localStorage.getItem("relish-favorites") || "[]"
    );
    return favorites.includes(item.name);
  });

  const toggleFavorite = () => {
    const favorites = JSON.parse(
      localStorage.getItem("relish-favorites") || "[]"
    );
    const newFavorites = isFavorite
      ? favorites.filter((name: string) => name !== item.name)
      : [...favorites, item.name];
    localStorage.setItem("relish-favorites", JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
  };

  const getCurrentPrice = () => {
    if (item.seasonalRate) return null;
    if (item.variants && selectedVariant)
      return item.variants[selectedVariant];
    return item.price;
  };

  const currentPrice = getCurrentPrice();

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
          {/* Header Row: Name + veg/non-veg dot + favorite */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className="font-semibold text-[#f5f5f5] text-base leading-snug line-clamp-2">
                {item.name}
              </h3>
              {item.name.toLowerCase().includes("special") && (
                <Badge className="mt-1 bg-[#c2a35d] text-black px-2 py-0.5 text-[10px]">
                  Chef&apos;s Pick
                </Badge>
              )}
            </div>

            <div className="flex flex-col items-end gap-2 flex-shrink-0">
              <div
                className={`w-3 h-3 rounded-full border border-white ${
                  isVeg ? "bg-green-500" : "bg-red-500"
                }`}
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleFavorite}
                className="h-7 w-7 rounded-full bg-[#1a1a1a] hover:bg-[#222222] transition-colors"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"
                  }`}
                />
              </Button>
            </div>
          </div>

          {/* Variants */}
          {item.variants && (
            <div className="flex flex-wrap gap-1 mt-1">
              {Object.keys(item.variants).map((variant) => (
                <Button
                  key={variant}
                  variant={selectedVariant === variant ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedVariant(variant)}
                  className={`text-xs h-5 px-2 ${
                    selectedVariant === variant
                      ? "bg-[#c2a35d] hover:bg-[#b49552] text-black"
                      : "border-gray-600 hover:border-[#c2a35d] text-[#f5f5f5]"
                  }`}
                >
                  {variant}
                </Button>
              ))}
            </div>
          )}

          {/* Price / Seasonal */}
          <div className="flex items-center justify-between mt-2">
            {item.seasonalRate ? (
              <Badge
                variant="outline"
                className="text-[#c2a35d] border-[#c2a35d] text-xs"
              >
                Seasonal Rate
              </Badge>
            ) : currentPrice ? (
              <span className="text-sm font-bold text-[#c2a35d]">
                {currency} {currentPrice}
              </span>
            ) : (
              <span className="text-gray-400 text-xs">Price on request</span>
            )}
          </div>

          {/* Notes */}
          {item.notes && (
            <p className="text-xs text-gray-400 mt-1">{item.notes}</p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
