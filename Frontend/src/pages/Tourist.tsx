import React, { useState, useMemo } from "react";
import { Search, MapPin } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {
  useTouristAttractions,
  TouristAttraction,
} from "@/contexts/TouristAttractionContext";

const categories = ["All", "Temple", "Church", "Mosque", "Beach", "Miscellaneous"];

export function Tourist() {
  const { data, loading, error } = useTouristAttractions();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("All");

  const filteredAttractions = useMemo(() => {
    if (!data) return [];
    let attractions = data.attractions;

    if (activeTab !== "All") {
      attractions = attractions.filter(
        (a) => a.category.toLowerCase() === activeTab.toLowerCase()
      );
    }

    if (searchTerm || activeFilters.length > 0) {
      attractions = attractions.filter((a) => {
        const matchesSearch =
          a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          a.description.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesFilters =
          activeFilters.length === 0 ||
          activeFilters.includes(a.category);

        return matchesSearch && matchesFilters;
      });
    }

    return attractions;
  }, [data, searchTerm, activeFilters, activeTab]);

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-[#f5f5f5] bg-[#121212]">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 rounded-full border-b-2 border-[#c2a35d] mx-auto mb-4"></div>
          <p className="text-gray-400">Fetching tourist spots...</p>
        </div>
      </div>
    );

  if (error || !data)
    return (
      <div className="min-h-screen flex items-center justify-center text-[#f5f5f5] bg-[#121212]">
        <div className="text-center">
          <p className="text-red-500 font-semibold mb-2">Unable to load attractions</p>
          <p className="text-gray-400 text-sm">{error}</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen py-8 bg-[#121212] text-[#f5f5f5]">
      <div className="container mx-auto px-4">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#c2a35d] mb-2">
            Tourist Attractions
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Explore temples, churches, beaches and cultural spots across {data.location}.
          </p>
        </motion.div>

        {/* FILTERS */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="space-y-6">

            {/* CATEGORY TABS */}
            <TabsList className="grid grid-cols-6 bg-[#1a1a1a] rounded-2xl p-1 shadow-md">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat}
                  className="text-gray-400 rounded-xl data-[state=active]:bg-[#c2a35d] 
                  data-[state=active]:text-[#121212]"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* SEARCH + FILTER CHIPS */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search attractions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-[#1a1a1a] border border-gray-700 
                  rounded-2xl text-[#f5f5f5] focus:border-[#c2a35d]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {categories
                  .filter((c) => c !== "All")
                  .map((filter) => (
                    <Badge
                      key={filter}
                      onClick={() => toggleFilter(filter)}
                      className={`cursor-pointer rounded-xl px-3 py-1 ${activeFilters.includes(filter)
                        ? "bg-[#c2a35d] text-[#121212]"
                        : "border border-gray-600 text-gray-300 hover:border-[#c2a35d]"
                        }`}
                    >
                      {filter}
                    </Badge>
                  ))}
              </div>
            </div>

            {/* CONTENT */}
            {categories.map((cat) => (
              <TabsContent key={cat} value={cat}>
                {filteredAttractions.length === 0 ? (
                  <p className="text-center text-gray-500 py-16">
                    No attractions found.
                  </p>
                ) : (
                  <div className="space-y-6">
                    {filteredAttractions.map((attraction: TouristAttraction) => (
                      <motion.div
                        key={attraction.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.01 }}
                        className="bg-[#1a1a1a] p-5 rounded-2xl border border-gray-800 shadow-lg"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-xl font-semibold text-[#c2a35d] mb-1">
                              {attraction.name}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                              {attraction.description}
                            </p>
                          </div>

                          <Badge className="bg-[#2d2d2d] text-gray-300">
                            {attraction.category}
                          </Badge>
                        </div>

                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            attraction.name + " " + (data.location || "")
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 mt-4 text-gray-400 text-sm hover:text-[#c2a35d] transition-colors w-fit"
                        >
                          <MapPin className="h-4 w-4 text-[#c2a35d]" />
                          <span className="underline decoration-dotted underline-offset-4">
                            Get Directions
                          </span>
                        </a>
                      </motion.div>
                    ))}
                  </div>
                )}
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </div>
  );
}
