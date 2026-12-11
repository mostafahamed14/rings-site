/**
 * One entry per design, read off his own tall previews: where the kicker, the
 * names, the date and the venue sit on the page, in which face, on which paper.
 * `tops` are fractions of the page height, taken from the preview itself, so
 * our Arabic type lands exactly where his type sits.
 */
export type DesignSpec = {
    slug: string;
    name: string;
    latin: string;
    art: string;
    w: number;
    h: number;
    layout: 'stacked' | 'inline';
    variant: string;
    font: 'ruqaa' | 'amiri';
    scale: number;
    nameSize?: number;
    paper: string;
    ink: string;
    accent: string;
    tops: Record<string, number>;
};

export const DESIGNS: Record<string, DesignSpec> = {
    'anthurium': { slug: 'anthurium', name: 'أنثوريوم', latin: 'Anthurium', art: '/designs/anthurium.webp', w: 590, h: 1278, layout: 'stacked', variant: 'poster', font: 'ruqaa', scale: 1.0, nameSize: 15.0, paper: '#4d5039', ink: '#f3ecd7', accent: '#c9c3a8', tops: { kicker: 0.343, name1: 0.422, join: 0.491, name2: 0.588, date: 0.697, venue: 0.742 } },
    'white_garden': { slug: 'white_garden', name: 'جنينة بيضا', latin: 'White Garden', art: '/designs/white_garden.webp', w: 668, h: 1446, layout: 'stacked', variant: 'long', font: 'ruqaa', scale: 1.0, nameSize: 19.6, paper: '#ebe6dc', ink: '#363b28', accent: '#5d6646', tops: { kicker: 0.376, name1: 0.531, join: 0.6075, name2: 0.681, date: 0.815, venue: 0.858 } },
    'rose_relief': { slug: 'rose_relief', name: 'ورد محفور', latin: 'Rose Relief', art: '/designs/rose_relief.webp', w: 614, h: 1332, layout: 'inline', variant: 'split', font: 'ruqaa', scale: 1.0, nameSize: 12.0, paper: '#e4dfd7', ink: '#332e28', accent: '#585146', tops: { kicker: 0.134, names: 0.2035, date: 0.77, venue: 0.795 } },
    'baby_breath': { slug: 'baby_breath', name: 'نفس الطفل', latin: "Baby's Breath", art: '/designs/baby_breath.webp', w: 750, h: 1626, layout: 'stacked', variant: 'cards', font: 'amiri', scale: 1.0, nameSize: 14.3, paper: '#efede9', ink: '#3a4038', accent: '#656f61', tops: { kicker: 0.323, name1: 0.4115, join: 0.4655, name2: 0.524, date: 0.632, venue: 0.677 } },
    'calla_lily': { slug: 'calla_lily', name: 'كالا', latin: 'Calla Lily', art: '/designs/calla_lily.webp', w: 700, h: 1528, layout: 'stacked', variant: 'ceremonial', font: 'ruqaa', scale: 1.0, nameSize: 14.4, paper: '#e9e0d1', ink: '#524a40', accent: '#8e8270', tops: { kicker: 0.361, name1: 0.4385, join: 0.5005, name2: 0.569, date: 0.665, venue: 0.862 } },
    'pearl': { slug: 'pearl', name: 'لؤلؤ', latin: 'Pearl', art: '/designs/pearl.webp', w: 738, h: 1622, layout: 'stacked', variant: 'magazine', font: 'ruqaa', scale: 1.0, nameSize: 20.9, paper: '#faf8f4', ink: '#615c57', accent: '#aaa197', tops: { kicker: 0.319, name1: 0.4065, join: 0.476, name2: 0.5445, date: 0.6325, venue: 0.682 } },
    'white_floral': { slug: 'white_floral', name: 'ورد أبيض', latin: 'White Floral', art: '/designs/white_floral.webp', w: 750, h: 1626, layout: 'stacked', variant: 'arch', font: 'amiri', scale: 1.0, nameSize: 14.3, paper: '#f8f5f0', ink: '#37423b', accent: '#607466', tops: { kicker: 0.329, name1: 0.4185, join: 0.473, name2: 0.532, date: 0.6415, venue: 0.681 } },
    'florals': { slug: 'florals', name: 'كتان البرّ', latin: 'Wildflower Linen', art: '/designs/florals.webp', w: 750, h: 1626, layout: 'stacked', variant: 'bands', font: 'ruqaa', scale: 1.0, nameSize: 18.9, paper: '#f4f3ed', ink: '#4a4d38', accent: '#828762', tops: { kicker: 0.298, name1: 0.388, join: 0.462, name2: 0.5255, date: 0.605, venue: 0.681 } },
    'swaying_flowers': { slug: 'swaying_flowers', name: 'ورد بيتمايل', latin: 'Swaying Flowers', art: '/designs/swaying_flowers.webp', w: 750, h: 1626, layout: 'stacked', variant: 'collage', font: 'ruqaa', scale: 1.0, nameSize: 20.6, paper: '#f8f4ec', ink: '#36422e', accent: '#5d7350', tops: { kicker: 0.305, name1: 0.3915, join: 0.4585, name2: 0.529, date: 0.602, venue: 0.674 } },
    'majestic': { slug: 'majestic', name: 'القاعة الكبيرة', latin: 'Grand Hall', art: '/designs/majestic.webp', w: 750, h: 1626, layout: 'stacked', variant: 'menu', font: 'ruqaa', scale: 1.0, nameSize: 19.5, paper: '#f5f2ea', ink: '#3a352b', accent: '#a8853f', tops: {} },
    'ballroom': { slug: 'ballroom', name: 'البالروم', latin: 'Ballroom', art: '/designs/ballroom.webp', w: 666, h: 1458, layout: 'stacked', variant: 'mosaic', font: 'amiri', scale: 1.0, nameSize: 17.5, paper: '#f9f4ea', ink: '#3b3527', accent: '#7c7f66', tops: {} },
    'heirloom': { slug: 'heirloom', name: 'ذكرى العيلة', latin: 'Heirloom', art: '/designs/heirloom.webp', w: 590, h: 1280, layout: 'stacked', variant: 'letterpress', font: 'amiri', scale: 1.0, nameSize: 16.5, paper: '#c5c2aa', ink: '#3f3b2e', accent: '#6f7358', tops: {} },
    'typography': { slug: 'typography', name: 'تايبوغرافي', latin: 'Typography', art: '/designs/typography.webp', w: 750, h: 1626, layout: 'stacked', variant: 'typefirst', font: 'amiri', scale: 1.0, nameSize: 20.0, paper: '#faf9f7', ink: '#2f2c28', accent: '#8b8378', tops: {} },
    'modern_ink': { slug: 'modern_ink', name: 'حبر حديث', latin: 'Modern Ink', art: '/designs/modern_ink.webp', w: 750, h: 1626, layout: 'stacked', variant: 'index', font: 'amiri', scale: 1.0, nameSize: 19.0, paper: '#f3efe6', ink: '#2b2823', accent: '#8a8071', tops: {} },
    'clouds': { slug: 'clouds', name: 'سُحُب', latin: 'Clouds', art: '/designs/clouds.webp', w: 648, h: 1414, layout: 'stacked', variant: 'medallion', font: 'amiri', scale: 1.0, nameSize: 17.0, paper: '#a9aade', ink: '#2f3350', accent: '#5f639e', tops: {} },
    'minimal': { slug: 'minimal', name: 'بسيط', latin: 'Minimal', art: '/designs/minimal.webp', w: 750, h: 1626, layout: 'stacked', variant: 'spine', font: 'amiri', scale: 1.0, nameSize: 18.0, paper: '#eeeee3', ink: '#3f4a35', accent: '#6b7a58', tops: {} },
    'lakeside_vows': { slug: 'lakeside_vows', name: 'عهد البحيرة', latin: 'Lakeside Vows', art: '/designs/lakeside_vows.webp', w: 750, h: 1626, layout: 'stacked', variant: 'sheet', font: 'amiri', scale: 1.0, nameSize: 17.5, paper: '#f3ece0', ink: '#4a4132', accent: '#8d7f63', tops: {} },
    'amalfi': { slug: 'amalfi', name: 'أمالفي', latin: 'Amalfi', art: '/designs/amalfi.webp', w: 648, h: 1414, layout: 'stacked', variant: 'balcony', font: 'amiri', scale: 1.0, nameSize: 18.0, paper: '#f4f1e4', ink: '#33506b', accent: '#6b8fae', tops: {} },
    'ring_exchange': { slug: 'ring_exchange', name: 'لبس الدبل', latin: 'The Ring Exchange', art: '/designs/ring_exchange.webp', w: 750, h: 1626, layout: 'stacked', variant: 'ledger', font: 'amiri', scale: 1.0, nameSize: 18.0, paper: '#f6f1e9', ink: '#3d3a33', accent: '#8a7a63', tops: {} },
    'garden_vibes': { slug: 'garden_vibes', name: 'جنينة الليل', latin: 'Garden Vibes', art: '/designs/garden_vibes.webp', w: 750, h: 1626, layout: 'stacked', variant: 'pullquote', font: 'amiri', scale: 1.0, nameSize: 18.0, paper: '#e8e2d2', ink: '#33372c', accent: '#6d6f52', tops: {} },
    'modern': { slug: 'modern', name: 'مشوار العروسين', latin: 'Newlywed Drive', art: '/designs/modern.webp', w: 750, h: 1626, layout: 'stacked', variant: 'road', font: 'ruqaa', scale: 1.0, nameSize: 17.2, paper: '#e4e5d8', ink: '#38402f', accent: '#8d9382', tops: {} },
    'embossed_bloom': { slug: 'embossed_bloom', name: 'زهرة بارزة', latin: 'Embossed Bloom', art: '/designs/embossed_bloom.webp', w: 590, h: 800, layout: 'stacked', variant: 'oval', font: 'amiri', scale: 1.0, nameSize: 17.5, paper: '#efece4', ink: '#6a6153', accent: '#c9c1b0', tops: {} },
    'photo_booth': { slug: 'photo_booth', name: 'فوتو بوث', latin: 'Photo Booth', art: '/designs/photo_booth.webp', w: 746, h: 679, layout: 'stacked', variant: 'contact', font: 'ruqaa', scale: 1.0, nameSize: 18.0, paper: '#330517', ink: '#f2e6d4', accent: '#c19a58', tops: {} },
};

export const DESIGN_ORDER = ['white_garden', 'rose_relief', 'baby_breath', 'calla_lily', 'pearl', 'white_floral', 'florals', 'swaying_flowers', 'anthurium', 'majestic', 'ballroom', 'heirloom', 'typography', 'modern_ink', 'clouds', 'minimal', 'lakeside_vows', 'amalfi', 'ring_exchange', 'garden_vibes', 'photo_booth', 'modern', 'embossed_bloom'];
