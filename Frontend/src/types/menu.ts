export interface MenuMeta {
  restaurantName: string;
  phones: string[];
  currency: string;
  disclaimer: string;
  lastUpdatedFromPDF?: string;
}

export interface MenuVariants {
  [key: string]: number;
}

export interface MenuItem {
  description: string;
  name: string;
  price: number | null;
  variants?: MenuVariants;
  image?: string;
  notes?: string;
  seasonalRate?: boolean;
}

export interface MenuSection {
  title: string;
  veg: boolean;
  items: MenuItem[];
  notes?: string;
}

export interface MenuData {
  meta: MenuMeta;
  sections: MenuSection[];
}