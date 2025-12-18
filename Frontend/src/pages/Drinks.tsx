import React, { useMemo } from 'react';
import { Wine } from 'lucide-react';
import { useMenu } from '@/contexts/MenuContext';
import { motion } from 'framer-motion';

export function Drinks() {
  const { menuData, loading, error } = useMenu();

  const drinksSections = useMemo(() => {
    if (!menuData) return [];
    return menuData.sections.filter((section: any) => {
      const title = section.title.toLowerCase();
      return title.includes('drinks') || title.includes('beverage');
    });
  }, [menuData]);

  const formatPrice = (price: any) => {
    if (typeof price === 'number') return price.toFixed(0);
    return price ?? '';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)] text-[var(--color-text)]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#c2a35d] mx-auto mb-4"></div>
          <p className="text-[var(--color-subtle)]">Loading drinks menu...</p>
        </div>
      </div>
    );
  }

  if (error || !menuData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)] text-[var(--color-text)]">
        <div className="text-center">
          <p className="text-red-600 mb-4">Failed to load drinks menu</p>
          <p className="text-[var(--color-subtle)]">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 bg-[var(--color-bg)] text-[var(--color-text)]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center space-x-3 mb-2">
            <Wine className="h-7 w-7 text-[#c2a35d]" />
            <h1 className="md:text-4xl text-3xl font-bold font-serif text-[#c2a35d]">
              Drinks & Beverages
            </h1>
            <Wine className="h-7 w-7 text-[#c2a35d]" />
          </div>
          <p className="text-[var(--color-subtle)] max-w-2xl mx-auto text-sm md:text-base">
            Refresh yourself with our selection of premium beverages and spirits.
          </p>
        </motion.div>

        {drinksSections.length > 0 ? (
          <div className="space-y-10">
            {drinksSections.map((section: any) => (
              <section
                key={section.title}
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
                  {section.category && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-900/80 text-slate-200 border border-slate-600/60">
                      {section.category}
                    </span>
                  )}
                </div>

                {/* Items List - pure menu style */}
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
                          {item.type && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-900/80 text-slate-200 border border-slate-600/60">
                              {item.type}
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
                        <p className="text-sm md:text-base font-semibold text-[#c2a35d]">
                          {menuData.meta?.currency ?? '₹'} {formatPrice(item.price)}
                        </p>
                        {item.size && (
                          <p className="text-[10px] text-gray-500 mt-0.5">{item.size}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center py-20"
          >
            <div className="max-w-md mx-auto">
              <h2 className="md:text-3xl text-2xl font-bold font-serif text-[#c2a35d] mb-2">
                Drinks Menu
              </h2>
              <p className="text-[var(--color-subtle)] mb-6 text-sm md:text-base">
                We&apos;re updating our drinks menu with exciting new options.
                Please call us for current beverage selections.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+917899389868"
                  className="inline-flex items-center justify-center px-6 py-3 bg-[#c2a35d] text-[var(--color-bg)] rounded-2xl hover:bg-[#b49552] transition-colors font-medium"
                >
                  <Wine className="h-4 w-4 mr-2" />
                  Call for Drinks Menu
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
