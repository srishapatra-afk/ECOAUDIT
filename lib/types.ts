export type WasteCategory =
  | 'Plastic'
  | 'E-Waste'
  | 'Organic'
  | 'Metal'
  | 'Glass'
  | 'Other';

export interface WasteLog {
  _id: string;
  category: WasteCategory;
  weight: number; // kg
  lat: number;
  lng: number;
  createdAt: string; // ISO string
}

export const WASTE_CATEGORIES: WasteCategory[] = [
  'Plastic',
  'E-Waste',
  'Organic',
  'Metal',
  'Glass',
  'Other',
];

export const CATEGORY_COLORS: Record<WasteCategory, string> = {
  Plastic:  'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'E-Waste':'bg-purple-500/20 text-purple-300 border-purple-500/30',
  Organic:  'bg-green-500/20 text-green-300 border-green-500/30',
  Metal:    'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  Glass:    'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  Other:    'bg-gray-500/20 text-gray-300 border-gray-500/30',
};

export const CATEGORY_ICONS: Record<WasteCategory, string> = {
  Plastic:  '🧴',
  'E-Waste':'💻',
  Organic:  '🌿',
  Metal:    '⚙️',
  Glass:    '🫙',
  Other:    '🗑️',
};
