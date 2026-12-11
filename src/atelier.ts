/**
 * The catalogue: 23 wedding designs recovered from his own collection, with
 * their real names, artwork, style tags and family counts. The invitation
 * renderer underneath is still ours; this file only decides what is on show.
 */
export type AtelierDesign = {
    /** His own slug for the design, so the page can be found by it. */
    slug: string;
    /** Our template id, so the renderer keeps working. */
    id: string;
    name: string;
    latin: string;
    note: string;
    families: string[];
    art: string;
    price: number;
    photos?: boolean;
    video?: boolean;
};

/** One price for every design, set here and nowhere else. */
export const INVITE_PRICE = 59;

export const ATELIER: AtelierDesign[] = [
    { slug: 'clouds', id: 'light', name: 'سُحُب', latin: 'Clouds', note: 'أسماء مكتوبة بين السحاب، وعربية عروسين ماشية في طريق بين الشجر.', families: ['طبيعة'], art: '/media/clouds.webp', price: INVITE_PRICE },
    { slug: 'white-garden', id: 'gold', name: 'جنينة بيضا', latin: 'White Garden', note: 'أعمدة رخام أبيض وستائر مسدولة ونجفة كريستال.', families: ['ورد', 'أنيق', 'كلاسيك'], art: '/media/white_garden.webp', price: INVITE_PRICE },
    { slug: 'rose-relief', id: 'floral', name: 'ورد محفور', latin: 'Rose Relief', note: 'ورد متسلق محفور في ورق قطني حوالين إطار بيضاوي مرصّع.', families: ['ورد', 'أنيق'], art: '/media/rose_relief.webp', price: INVITE_PRICE, photos: true },
    { slug: 'photo-booth', id: 'story', name: 'فوتو بوث', latin: 'Photo Booth', note: 'صوركم بتطلع من فتحة رفيعة. ارفع من صورة لثلاث صور.', families: ['حديث', 'بصوركم'], art: '/media/photo_booth.webp', price: INVITE_PRICE, photos: true },
    { slug: 'baby-breath', id: 'jasmine', name: 'نفس الطفل', latin: "Baby's Breath", note: 'زهر أبيض صغير خفيف على ورق عاجي، زي نَفَس طالع من الصفحة.', families: ['ورد', 'كلاسيك'], art: '/media/baby_breath.webp', price: INVITE_PRICE },
    { slug: 'majestic', id: 'farha', name: 'القاعة الكبيرة', latin: 'Grand Hall', note: 'سفرة عشاء تحت نجفة نحاس وأغصان يوكاليبتوس.', families: ['أنيق'], art: '/media/majestic.webp', price: INVITE_PRICE },
    { slug: 'newlywed-drive', id: 'cinema', name: 'مشوار العروسين', latin: 'Newlywed Drive', note: 'العروسان بيمشوا في عربية مكشوفة والعلب مربوطة في الصادم.', families: ['طبيعة', 'فيديو'], art: '/media/modern.webp', price: INVITE_PRICE, video: true },
    { slug: 'embossed-bloom', id: 'album', name: 'زهرة بارزة', latin: 'Embossed Bloom', note: 'صورتكم في إطار ورد كبير بارز، وأسماؤكم مكتوبة حواليه.', families: ['أنيق', 'بصوركم'], art: '/media/embossed_bloom.webp', price: INVITE_PRICE, photos: true },
    { slug: 'heirloom', id: 'ivory', name: 'ذكرى العيلة', latin: 'Heirloom', note: 'صورتكم في إطار بيضاوي بارز على ورق كريمي.', families: ['أنيق', 'بصوركم'], art: '/media/heirloom.webp', price: INVITE_PRICE, photos: true },
    { slug: 'ballroom', id: 'velvet', name: 'البالروم', latin: 'Ballroom', note: 'نجفة كريستال وستائر سايج طويلة فوق أرضية شموع.', families: ['أنيق'], art: '/media/ballroom.webp', price: INVITE_PRICE },
    { slug: 'calla-lily', id: 'bouquet', name: 'كالا', latin: 'Calla Lily', note: 'كالات بيضا وكارت ورق بحواف مقطوعة مثبّت على حرير عاجي.', families: ['ورد', 'أنيق'], art: '/media/calla_lily.webp', price: INVITE_PRICE },
    { slug: 'pearl', id: 'manuscript', name: 'لؤلؤ', latin: 'Pearl', note: 'تفاصيل ورد مرصّعة باللؤلؤ على قماش كريمي محفور.', families: ['ورد', 'أنيق'], art: '/media/pearl.webp', price: INVITE_PRICE },
    { slug: 'anthurium', id: 'emerald', name: 'أنثوريوم', latin: 'Anthurium', note: 'أنثوريوم عنابي جانب كارت ورق زيتوني على حرير أخضر.', families: ['ورد', 'أنيق'], art: '/media/anthurium.webp', price: INVITE_PRICE },
    { slug: 'minimal', id: 'lettering', name: 'بسيط', latin: 'Minimal', note: 'رسومات بالخط الرفيع (شمبانيا، تورتة، دبل) جوّه إطار.', families: [], art: '/media/minimal.webp', price: INVITE_PRICE },
    { slug: 'typography', id: 'clip', name: 'تايبوغرافي', latin: 'Typography', note: 'خط عريض ومساحة بيضا كبيرة: النص هو الزينة.', families: ['حديث'], art: '/media/typography.webp', price: INVITE_PRICE },
    { slug: 'amalfi', id: 'sea', name: 'أمالفي', latin: 'Amalfi', note: 'ليمون بالألوان المائية ومنظر ساحلي بدرجات الأزرق.', families: ['طبيعة'], art: '/media/amalfi.webp', price: INVITE_PRICE },
    { slug: 'modern-ink', id: 'envelope', name: 'حبر حديث', latin: 'Modern Ink', note: 'خطوط رفيعة وحبر شبه أسود على ورق كريمي بملمس.', families: ['حديث'], art: '/media/modern_ink.webp', price: INVITE_PRICE },
    { slug: 'ring-exchange', id: 'court', name: 'لبس الدبل', latin: 'The Ring Exchange', note: 'لقطة قريبة: العريس بيلبّس الدبلة للعروسة.', families: ['طبيعة', 'بصوركم'], art: '/media/ring_exchange.webp', price: INVITE_PRICE, photos: true },
    { slug: 'white-floral', id: 'garden', name: 'ورد أبيض', latin: 'White Floral', note: 'ورد أبيض ويوكاليبتوس على دمشقي كريمي محفور.', families: ['ورد', 'أنيق', 'كلاسيك'], art: '/media/white_floral.webp', price: INVITE_PRICE },
    { slug: 'florals', id: 'andalus', name: 'كتان البرّ', latin: 'Wildflower Linen', note: 'زهور برية (خشخاش، لافندر، أقحوان) بتفتح في أركان الصفحة.', families: ['ورد'], art: '/media/florals.webp', price: INVITE_PRICE },
    { slug: 'garden-vibes', id: 'film', name: 'جنينة الليل', latin: 'Garden Vibes', note: 'جنينة بالليل معلّق فيها فوانيس، والضيوف واقفين بالكاسات.', families: ['طبيعة'], art: '/media/garden_vibes.webp', price: INVITE_PRICE },
    { slug: 'swaying-flowers', id: 'desert', name: 'ورد بيتمايل', latin: 'Swaying Flowers', note: 'إطارات ورد بتتحرك بهدوء حوالين أسمائكم.', families: ['ورد'], art: '/media/swaying_flowers.webp', price: INVITE_PRICE },
    { slug: 'lakeside-vows', id: 'mountain', name: 'عهد البحيرة', latin: 'Lakeside Vows', note: 'العروسان بيتبادلوا العهود تحت قوس ورد على البحيرة.', families: ['طبيعة', 'فيديو'], art: '/media/lakeside_vows.webp', price: INVITE_PRICE, video: true },
];

export const ATELIER_BY_ID: Record<string, AtelierDesign> = Object.fromEntries(ATELIER.map((item) => [item.id, item]));
