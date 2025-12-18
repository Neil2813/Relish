import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useMenu } from '@/contexts/MenuContext';
import { motion } from 'framer-motion';

const filterOptions = ['Tandoori', 'Biryani', 'Sukka', 'Ghee Roast'];

export function Menu() {
  const { menuData, loading, error } = useMenu();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState('all');

  const filteredSections = useMemo(() => {
    if (!menuData) return [];

    let sections = menuData.sections.filter(
      (section: any) =>
        !section.title.toLowerCase().includes('placeholder') &&
        !section.title.toLowerCase().includes('service note')
    );

    if (activeTab === 'veg') sections = sections.filter((section: any) => section.veg);
    if (activeTab === 'non-veg') sections = sections.filter((section: any) => !section.veg);

    if (searchTerm || activeFilters.length > 0) {
      sections = sections
        .map((section: any) => ({
          ...section,
          items: section.items.filter((item: any) => {
            const matchesSearch =
              !searchTerm || item.name.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesFilters =
              activeFilters.length === 0 ||
              activeFilters.some((filter) =>
                item.name.toLowerCase().includes(filter.toLowerCase())
              );

            return matchesSearch && matchesFilters;
          }),
        }))
        .filter((section: any) => section.items.length > 0);
    }

    return sections;
  }, [menuData, searchTerm, activeFilters, activeTab]);

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    );
  };

  const formatPrice = (price: any) => {
    if (!price) return 'Varies as per season';
    if (typeof price === 'number') return price.toFixed(0);
    return price;
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#c2a35d] mx-auto mb-4"></div>
          <p className="text-gray-400">Loading menu...</p>
        </div>
      </div>
    );

  if (error || !menuData)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4 font-semibold">Failed to load menu</p>
          <p className="text-gray-400">{error}</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen py-8 bg-[#121212] text-[#f5f5f5]">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-[#c2a35d] mb-2">
            Our Menu
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            Indulge in our carefully curated selection of authentic dishes, each one a celebration
            of rich flavors and time-honored traditions.
          </p>
        </motion.div>

        {/* PDF Download Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mb-8"
        >
          <a
            href="/relish_menu.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-[#c2a35d] text-[#c2a35d] hover:bg-[#c2a35d] hover:text-[#121212] transition-colors duration-300"
          >
            <span>Download Menu PDF</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-download"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
          </a>
        </motion.div>

        {/* Tabs, Search & Filters */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex flex-col gap-6">
            <div className="space-y-4">
              <TabsList className="grid w-full grid-cols-3 rounded-2xl p-1 shadow-md bg-[#1a1a1a]">
                <TabsTrigger
                  value="all"
                  className="rounded-xl data-[state=active]:bg-[#c2a35d] data-[state=active]:text-[#121212] text-gray-400"
                >
                  All
                </TabsTrigger>
                <TabsTrigger
                  value="veg"
                  className="rounded-xl data-[state=active]:bg-green-600 data-[state=active]:text-white text-gray-400"
                >
                  Vegetarian
                </TabsTrigger>
                <TabsTrigger
                  value="non-veg"
                  className="rounded-xl data-[state=active]:bg-red-600 data-[state=active]:text-white text-gray-400"
                >
                  Non-Vegetarian
                </TabsTrigger>
              </TabsList>

              {/* Search & Filters */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search dishes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 rounded-2xl border border-gray-700 focus:border-[#c2a35d] bg-[#1a1a1a] text-[#f5f5f5]"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {filterOptions.map((filter) => (
                    <Badge
                      key={filter}
                      variant={activeFilters.includes(filter) ? 'default' : 'outline'}
                      className={`cursor-pointer transition-colors ${activeFilters.includes(filter)
                        ? 'bg-[#c2a35d] hover:bg-[#b49552] text-[#121212]'
                        : 'border-gray-600 hover:border-[#c2a35d] hover:text-[#c2a35d]'
                        }`}
                      onClick={() => toggleFilter(filter)}
                    >
                      {filter}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Tabs Content */}
            {['all', 'veg', 'non-veg'].map((tab) => (
              <TabsContent key={tab} value={tab}>
                <div className="space-y-8">
                  {filteredSections.map((section: any) => (
                    <section
                      key={section.title}
                      id={section.title.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '')}
                      className="rounded-2xl bg-[#1a1a1a] p-6 shadow-md border border-gray-800"
                    >
                      {/* Section Header */}
                      <div className="flex items-center justify-between gap-4 border-b border-gray-800 pb-3">
                        <div>
                          <h2 className="text-xl md:text-2xl font-semibold font-serif text-[#f5f5f5]">
                            {section.title}
                          </h2>
                          {section.subtitle && (
                            <p className="text-sm text-gray-400 mt-1">{section.subtitle}</p>
                          )}
                        </div>
                        <div>
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${section.veg
                              ? 'bg-green-900/60 text-green-300 border border-green-600/60'
                              : 'bg-red-900/60 text-red-300 border border-red-600/60'
                              }`}
                          >
                            {section.veg ? 'Vegetarian' : 'Non-Vegetarian'}
                          </span>
                        </div>
                      </div>

                      {/* Items List - pure menu style, no images */}
                      <div className="mt-3 divide-y divide-gray-800">
                        {section.items.map((item: any, idx: number) => (
                          <div
                            key={`${item.name}-${idx}`}
                            className="py-3 flex items-start justify-between gap-4"
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <p className="font-medium text-sm md:text-base text-[#f5f5f5]">
                                  {item.name}
                                </p>
                                {item.spicy && (
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-900/60 text-red-200 border border-red-600/50">
                                    Spicy
                                  </span>
                                )}
                                {item.signature && (
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-900/60 text-yellow-200 border border-yellow-600/50">
                                    Chef&apos;s Special
                                  </span>
                                )}
                              </div>
                              {item.description && (
                                <p className="text-xs md:text-sm text-gray-400 mt-1">
                                  {item.description}
                                </p>
                              )}
                            </div>
                            <div className="whitespace-nowrap text-right">
                              {item.variants ? (
                                <div className="flex flex-col items-end">
                                  {Object.entries(item.variants).map(([vKey, vPrice]: [string, any]) => (
                                    <p key={vKey} className="text-sm text-[#c2a35d] font-semibold">
                                      <span className="text-xs text-gray-500 mr-1 uppercase">{vKey}:</span>
                                      ₹{vPrice}
                                    </p>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-sm md:text-base font-semibold text-[#c2a35d]">
                                  {!item.price ? 'Varies as per season' : `₹${formatPrice(item.price)}`}
                                </p>
                              )}
                              {item.portion && (
                                <p className="text-[10px] text-gray-500 mt-0.5">
                                  {item.portion}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  ))}

                  {filteredSections.length === 0 && (
                    <p className="text-center text-gray-500 py-10">
                      No dishes match your filters. Try clearing some filters or search terms.
                    </p>
                  )}
                </div>
              </TabsContent>
            ))}
          </div>
        </Tabs>

        {/* Drinks Footer Note */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-lg text-[#c2a35d]">
            For drinks, please contact <a href="tel:+917899389868" className="underline hover:text-[#b49552]">+91 78993 89868</a>
          </p>
        </div>
      </div>
    </div>
  );
}
