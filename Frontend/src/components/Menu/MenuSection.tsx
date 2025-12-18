import React from 'react';
import { MenuItemCard } from './MenuItemCard';
import { MenuSection as MenuSectionType } from '@/types/menu';
import { motion } from 'framer-motion';

interface MenuSectionProps {
  section: MenuSectionType;
  currency: string;
}

export function MenuSection({ section, currency }: MenuSectionProps) {
  const sectionId = section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return (
    <motion.section
      id={sectionId}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      className="mb-12 scroll-mt-24"
    >
      {/* Section Header */}
      <div className="flex items-center space-x-3 mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-[#c2a35d]">{section.title}</h2>
        <div
          className={`w-3 h-3 rounded-full border border-white ${section.veg ? 'bg-green-500' : 'bg-red-500'}`}
        />
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center">
        {section.items.map((item, index) => (
          <div key={`${item.name}-${index}`} className="w-full max-w-xs">
            <MenuItemCard item={item} isVeg={section.veg} currency={currency} />
          </div>
        ))}
      </div>

      {/* Section Notes */}
      {section.notes && (
        <p className="text-sm text-gray-400 mt-3 italic max-w-3xl">{section.notes}</p>
      )}
    </motion.section>
  );
}
