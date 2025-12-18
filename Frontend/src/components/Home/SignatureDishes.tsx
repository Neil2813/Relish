import React, { useState, useEffect } from "react";
import { useMenu } from "@/contexts/MenuContext";
import { MenuItem } from "@/types/menu";
import Marquee from "react-fast-marquee";
import { Badge } from "@/components/ui/badge";

export function SignatureDishes() {
  const { menuData } = useMenu();
  const [isHovered, setIsHovered] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => setIsVisible(true), []);

  const fallbackImages = [
    "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2232/vegetables-italian-pizza-restaurant.jpg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/704971/pexels-photo-704971.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/54455/cook-food-kitchen-eat-54455.jpeg?auto=compress&cs=tinysrgb&w=800",
  ];

  const getSignatureDishes = (): MenuItem[] => {
    if (!menuData) return [];
    const categories = [
      "Starters (Chicken)",
      "Starters (Mutton)",
      "Tandoori & Kababs (Chicken)",
      "Rice & Biryani (Non-Veg)",
      "Indian Mains (Non-Veg)",
      "Seafood (Seasonal Rate)",
    ];

    const dishes: MenuItem[] = [];
    categories.forEach((cat) => {
      const section = menuData.sections.find((s) => s.title === cat);
      if (section) {
        const pick = section.items
          .filter(
            (item) =>
              item.name.toLowerCase().includes("special") ||
              item.name.toLowerCase().includes("relish") ||
              (item.price && item.price > 200) ||
              item.seasonalRate
          )
          .slice(0, 1);
        dishes.push(...pick);
      }
    });
    return dishes.slice(0, 6);
  };

  const dishes = getSignatureDishes();
  if (!menuData || dishes.length === 0) return null;

  return (
    <section
      className={`py-24 relative overflow-hidden transition-opacity duration-1000 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      style={{ background: "linear-gradient(180deg, #121212, #1a1a1a)" }}
    >
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-bold" style={{ color: "var(--color-accent)" }}>
          Signature Dishes
        </h2>
        <p className="text-gray-300 max-w-3xl mx-auto mt-3 text-lg">
          Our chefs curate an unforgettable dining experience, blending bold flavors with premium ingredients to create dishes that delight and surprise. Each meal is a journey, crafted to deliver a truly remarkable taste experience.
        </p>
      </div>

      <Marquee pauseOnHover speed={35} gradient={false} className="py-8">
        {dishes.map((dish, idx) => {
          const image = dish.image || fallbackImages[idx % fallbackImages.length];

          return (
            <div
              key={dish.name}
              className={`mx-6 flex flex-col items-center gap-4 p-4 rounded-2xl cursor-pointer transition-transform duration-300 ${
                isHovered === idx ? "scale-105 shadow-2xl" : "scale-100"
              }`}
              style={{
                width: "260px",
                minHeight: "440px",
                background: "rgba(18,18,18,0.7)",
                backdropFilter: "blur(6px)",
                border: `1px solid rgba(194,163,93,0.3)`,
              }}
              onMouseEnter={() => setIsHovered(idx)}
              onMouseLeave={() => setIsHovered(null)}
            >
              <img
                src={image}
                alt={dish.name}
                className="w-full h-48 object-cover rounded-xl transition-transform duration-300 hover:scale-105"
              />
              <div className="flex gap-2 flex-wrap justify-center">
                {dish.name.toLowerCase().includes("special") && (
                  <Badge className="bg-[#c2a35d] text-black">Chef's Pick</Badge>
                )}
                {(dish.price && dish.price > 300) || dish.seasonalRate ? (
                  <Badge className="bg-[#c2a35d] text-black">Premium</Badge>
                ) : null}
              </div>
              <h3
                className="text-2xl font-bold text-center truncate"
                style={{ color: "var(--color-accent)" }}
              >
                {dish.name}
              </h3>
              <p className="text-gray-300 text-sm text-center line-clamp-3">
                {dish.description || "A perfect culinary experience."}
              </p>
              <span className="text-gray-200 font-semibold text-sm text-center">
                {dish.seasonalRate
                  ? "Seasonal Rate"
                  : dish.price
                  ? `${menuData.meta.currency} ${dish.price}`
                  : "Price on request"}
              </span>
            </div>
          );
        })}
      </Marquee>
    </section>
  );
}

export default SignatureDishes;
