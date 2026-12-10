// The 23 wedding designs, recovered from the live collection and written in Arabic.
export type Design = { slug: string; name: string; latin: string; desc: string; styles: string[]; photos: boolean; video: boolean; hero: string; palette: string[] };

export const DESIGNS: Design[] = [
    {
        "slug": "clouds",
        "name": "سُحُب",
        "latin": "Clouds",
        "desc": "أسماء مكتوبة بين السحاب، وعربية عروسين ماشية في طريق بين الشجر.",
        "styles": [
            "Scenic"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/clouds.webp",
        "palette": [
            "#a8b5de",
            "#a1a7b7",
            "#d3cacd",
            "#efceb6"
        ]
    },
    {
        "slug": "white-garden",
        "name": "جنينة بيضا",
        "latin": "White Garden",
        "desc": "أعمدة رخام أبيض وستائر مسدولة ونجفة كريستال.",
        "styles": [
            "Floral",
            "Elegant",
            "Classic"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/white_garden.webp",
        "palette": [
            "#e8e3da",
            "#a9aa98",
            "#c8c6b9",
            "#687055"
        ]
    },
    {
        "slug": "rose-relief",
        "name": "ورد محفور",
        "latin": "Rose Relief",
        "desc": "ورد متسلق محفور في ورق قطني حوالين إطار بيضاوي مرصّع.",
        "styles": [
            "Floral",
            "Elegant"
        ],
        "photos": true,
        "video": false,
        "hero": "/media/rose_relief.webp",
        "palette": [
            "#e2dcd5",
            "#a3a294",
            "#6b5f52",
            "#8a8678"
        ]
    },
    {
        "slug": "photo-booth",
        "name": "فوتو بوث",
        "latin": "Photo Booth",
        "desc": "صوركم بتطلع من فتحة رفيعة. ارفع من صورة لثلاث صور.",
        "styles": [
            "Modern"
        ],
        "photos": true,
        "video": false,
        "hero": "/media/photo_booth.webp",
        "palette": [
            "#320516",
            "#9e9b9b",
            "#6c6262",
            "#ded9d4"
        ]
    },
    {
        "slug": "baby-breath",
        "name": "نفس الطفل",
        "latin": "Baby's Breath",
        "desc": "زهر أبيض صغير خفيف على ورق عاجي، زي نَفَس طالع من الصفحة.",
        "styles": [
            "Floral",
            "Classic"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/baby_breath.webp",
        "palette": [
            "#e6e4de",
            "#c5c7bb",
            "#acafa4",
            "#bdc1b4"
        ]
    },
    {
        "slug": "majestic",
        "name": "القاعة الكبيرة",
        "latin": "Grand Hall",
        "desc": "سفرة عشاء تحت نجفة نحاس وأغصان يوكاليبتوس.",
        "styles": [
            "Elegant"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/majestic.webp",
        "palette": [
            "#efede6",
            "#aca796",
            "#968c75",
            "#8a7562"
        ]
    },
    {
        "slug": "newlywed-drive",
        "name": "مشوار العروسين",
        "latin": "Newlywed Drive",
        "desc": "العروسان بيمشوا في عربية مكشوفة والعلب مربوطة في الصادم.",
        "styles": [
            "Scenic"
        ],
        "photos": false,
        "video": true,
        "hero": "/media/modern.webp",
        "palette": [
            "#94918a",
            "#696a65",
            "#8a8677",
            "#837c68"
        ]
    },
    {
        "slug": "embossed-bloom",
        "name": "زهرة بارزة",
        "latin": "Embossed Bloom",
        "desc": "صورتكم في إطار ورد كبير بارز، وأسماؤكم مكتوبة حواليه.",
        "styles": [
            "Elegant"
        ],
        "photos": true,
        "video": false,
        "hero": "/media/embossed_bloom.webp",
        "palette": [
            "#d9d0c3",
            "#a5a191",
            "#d1c8bb",
            "#6f6559"
        ]
    },
    {
        "slug": "heirloom",
        "name": "ذكرى العيلة",
        "latin": "Heirloom",
        "desc": "صورتكم في إطار بيضاوي بارز على ورق كريمي.",
        "styles": [
            "Elegant"
        ],
        "photos": true,
        "video": false,
        "hero": "/media/heirloom.webp",
        "palette": [
            "#c5c2ab",
            "#abab96",
            "#6e6c5e",
            "#898977"
        ]
    },
    {
        "slug": "ballroom",
        "name": "البالروم",
        "latin": "Ballroom",
        "desc": "نجفة كريستال وستائر سايج طويلة فوق أرضية شموع.",
        "styles": [
            "Elegant"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/ballroom.webp",
        "palette": [
            "#f4efe5",
            "#6a6453",
            "#a9a394",
            "#4f4937"
        ]
    },
    {
        "slug": "calla-lily",
        "name": "كالا",
        "latin": "Calla Lily",
        "desc": "كالات بيضا وكارت ورق بحواف مقطوعة مثبّت على حرير عاجي.",
        "styles": [
            "Floral",
            "Elegant"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/calla_lily.webp",
        "palette": [
            "#eae1d2",
            "#d5cab7",
            "#b2a992",
            "#c4b8a5"
        ]
    },
    {
        "slug": "pearl",
        "name": "لؤلؤ",
        "latin": "Pearl",
        "desc": "تفاصيل ورد مرصّعة باللؤلؤ على قماش كريمي محفور.",
        "styles": [
            "Floral",
            "Elegant"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/pearl.webp",
        "palette": [
            "#f9f8f4",
            "#e9e4dd",
            "#e8e2da",
            "#dbd3c7"
        ]
    },
    {
        "slug": "anthurium",
        "name": "أنثوريوم",
        "latin": "Anthurium",
        "desc": "أنثوريوم عنابي جانب كارت ورق زيتوني على حرير أخضر.",
        "styles": [
            "Floral",
            "Elegant"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/anthurium.webp",
        "palette": [
            "#666649",
            "#56573a",
            "#8b8a6f",
            "#a3a289"
        ]
    },
    {
        "slug": "minimal",
        "name": "بسيط",
        "latin": "Minimal",
        "desc": "رسومات بالخط الرفيع (شمبانيا، تورتة، دبل) جوّه إطار.",
        "styles": [],
        "photos": false,
        "video": false,
        "hero": "/media/minimal.webp",
        "palette": [
            "#eeede1",
            "#c9cbb8",
            "#afb39c",
            "#8a9073"
        ]
    },
    {
        "slug": "typography",
        "name": "تايبوغرافي",
        "latin": "Typography",
        "desc": "خط عريض ومساحة بيضا كبيرة: النص هو الزينة.",
        "styles": [
            "Modern"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/typography.webp",
        "palette": [
            "#f5f3f2",
            "#a5a4a2",
            "#6d6d6b",
            "#c1c0be"
        ]
    },
    {
        "slug": "amalfi",
        "name": "أمالفي",
        "latin": "Amalfi",
        "desc": "ليمون بالألوان المائية ومنظر ساحلي بدرجات الأزرق.",
        "styles": [
            "Scenic"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/amalfi.webp",
        "palette": [
            "#e2ddd3",
            "#a9a898",
            "#9e936a",
            "#d1c8ae"
        ]
    },
    {
        "slug": "modern-ink",
        "name": "حبر حديث",
        "latin": "Modern Ink",
        "desc": "خطوط رفيعة وحبر شبه أسود على ورق كريمي بملمس.",
        "styles": [
            "Modern"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/modern_ink.webp",
        "palette": [
            "#f2eee9",
            "#a9a6a0",
            "#666460",
            "#888379"
        ]
    },
    {
        "slug": "ring-exchange",
        "name": "لبس الدبل",
        "latin": "The Ring Exchange",
        "desc": "لقطة قريبة: العريس بيلبّس الدبلة للعروسة.",
        "styles": [
            "Scenic"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/ring_exchange.webp",
        "palette": [
            "#a69c91",
            "#998b72",
            "#926f5a",
            "#636550"
        ]
    },
    {
        "slug": "white-floral",
        "name": "ورد أبيض",
        "latin": "White Floral",
        "desc": "ورد أبيض ويوكاليبتوس على دمشقي كريمي محفور.",
        "styles": [
            "Floral",
            "Elegant",
            "Classic"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/white_floral.webp",
        "palette": [
            "#f2efe8",
            "#a9ab9b",
            "#c8c7b7",
            "#898e76"
        ]
    },
    {
        "slug": "florals",
        "name": "كتان البرّ",
        "latin": "Wildflower Linen",
        "desc": "زهور برية (خشخاش، لافندر، أقحوان) بتفتح في أركان الصفحة.",
        "styles": [
            "Floral"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/florals.webp",
        "palette": [
            "#efede8",
            "#ccc8b7",
            "#b1ad9f",
            "#d1aea7"
        ]
    },
    {
        "slug": "garden-vibes",
        "name": "جنينة الليل",
        "latin": "Garden Vibes",
        "desc": "جنينة بالليل معلّق فيها فوانيس، والضيوف واقفين بالكاسات.",
        "styles": [
            "Scenic"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/garden_vibes.webp",
        "palette": [
            "#6c624e",
            "#544b35",
            "#90826d",
            "#96928b"
        ]
    },
    {
        "slug": "swaying-flowers",
        "name": "ورد بيتمايل",
        "latin": "Swaying Flowers",
        "desc": "إطارات ورد بتتحرك بهدوء حوالين أسمائكم.",
        "styles": [
            "Floral"
        ],
        "photos": false,
        "video": false,
        "hero": "/media/swaying_flowers.webp",
        "palette": [
            "#f3f0e6",
            "#aca595",
            "#9a6764",
            "#ccc7b7"
        ]
    },
    {
        "slug": "lakeside-vows",
        "name": "عهد البحيرة",
        "latin": "Lakeside Vows",
        "desc": "العروسان بيتبادلوا العهود تحت قوس ورد على البحيرة.",
        "styles": [
            "Scenic"
        ],
        "photos": false,
        "video": true,
        "hero": "/media/lakeside_vows.webp",
        "palette": [
            "#a18d72",
            "#aa9f89",
            "#8e7656",
            "#675936"
        ]
    }
];

export const STYLE_FILTERS = [
    { id: 'Floral', name: 'ورد', count: 9 },
    { id: 'Elegant', name: 'أنيق', count: 10 },
    { id: 'Classic', name: 'كلاسيك', count: 3 },
    { id: 'Modern', name: 'حديث', count: 3 },
    { id: 'Scenic', name: 'طبيعة', count: 6 },
    { id: 'photos', name: 'بصوركم', count: 4 },
    { id: 'video', name: 'فيديو مخصص', count: 2 },
];

export const COLLECTIONS = [
    { id: 'wedding', name: 'فرح', price: 59, line: 'احتفل بيومك' },
    { id: 'save-the-date', name: 'احفظ التاريخ', price: 24, line: 'أعلن تاريخ فرحك' },
    { id: 'bachelorette', name: 'ليلة العروسة', price: 24, line: 'آخر ليلة قبل الدبلة' },
    { id: 'bachelor', name: 'ليلة العريس', price: 24, line: 'آخر ليلة للعريس' },
    { id: 'engagement', name: 'خطوبة', price: 24, line: 'لمّ الكل يقولوا أيوه' },
    { id: 'bridal-shower', name: 'صباحية العروسة', price: 24, line: 'احتفل بالعروسة' },
];

export const EXTRAS = [
    { name: 'لغة إضافية', note: 'اللغة الأولى مشمولة، وكل لغة زيادة بسعرها', price: 6 },
    { name: 'موسيقى مخصصة', note: 'ارفع أغنيتك بدل تراكات المكتبة، زي أغنية أول رقصة. وتغيّرها وقت ما تحب.', price: 6 },
    { name: 'ألوان مخصصة', note: 'اختار ألوانك للنص والأزرار والخلفيات. الفيديوهات والظرف والزخارف بيفضلوا بلونهم الأصلي.', price: 12 },
    { name: 'ظرف مخصص', note: 'بنعملك الظرف على مزاجك، بالأحرف الأولى أو لون ختم مختلف. وبيبان كمان في معاينة اللينك.', price: 12 },
    { name: 'قايمة ضيوف بأسماء', note: 'كل ضيف أو عيلة بياخدوا لينك باسمهم على الظرف، وحد أقصى للعدد اللي يرد بيه.', price: 18 },
    { name: 'فيديو مخصص', note: 'بنعملك الفيديو على مزاجك (لون الشعر، البت، أي حاجة). متاح للتصميمات اللي عليها علامة فيديو مخصص.', price: 95 },
];

export const WHATS_ON = [
    'الأسماء والتاريخ والوقت',
    'عدّاد للأيام',
    'المكان بخريطة واتجاهات',
    'البرنامج، ليوم واحد أو أكتر*',
    'حكايتنا، بالمحطات*',
    'ردود على أسئلة الضيوف*',
    'فورم تأكيد الحضور بأسئلتك، والردود في لوحة التحكم',
];

export const FAQ = [
    { q: 'الدفع بيتم إزاي؟ في اشتراك؟', a: 'دفعة واحدة عبر Stripe، من غير أي اشتراك. بتدفع مرة واحدة وبتستخدم الدعوة براحتك.' },
    { q: 'لو غيرت رأيي أو مش عاجبتني؟', a: 'اكتبلنا في ١٤ يوم من الدفع وبنرجعلك الفلوس كاملة، من غير ما تقول السبب.' },
    { q: 'مين ورا المشروع؟', a: 'فريق صغير بيصمم دعوات رقمية، وكل تصميم بيتعمل بالإيد.' },
    { q: 'لازم أجهّز كل البيانات من الأول؟', a: 'لأ. تقدر تبدأ بالأسماء والتاريخ وتكمّل الباقي بعدين، وتعدّل حتى بعد ما تبعتها.' },
    { q: 'الدعوة بتوصل إمتى؟', a: 'جاهزة تبعتها نفس اليوم. المحرر بيعمل اللينك على طول.' },
    { q: 'الردود بتروح فين؟', a: 'في لوحة تحكم خاصة بيك، وبتنزلها ملف CSV وقت ما تحب.' },
    { q: 'الدعوة بتفضل أونلاين قد إيه؟', a: 'طول فترة الفرح وبعدها، وبتقدر تمدد وقت ما تحب.' },
    { q: 'يعني إيه «فيديو مخصص»؟', a: 'التصميمات اللي عليها العلامة دي بنعمل فيها الفيديو على مزاجك، زي لون الشعر أو شكل العربية.' },
    { q: 'بتعملوا تصميم مخصوص ليا؟', a: 'ايوه. ابعتلنا فكرتك وألوانك ولغات ضيوفك، وبنبعتلك عرض سعر.' },
];
