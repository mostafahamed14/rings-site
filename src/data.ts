export type StyleId = 'farha' | 'andalus' | 'gold' | 'emerald' | 'blush' | 'lettering' | 'cinema' | 'manuscript' | 'light' | 'story' | 'film' | 'envelope' | 'floral'
    | 'jasmine' | 'garden' | 'bouquet' | 'court' | 'ivory' | 'velvet' | 'sea' | 'mountain' | 'desert' | 'album' | 'clip';
export type OccasionId = 'katb' | 'farah' | 'henna' | 'khutba';
export type SoundId = 'zaffa' | 'oud' | 'musicbox';

export type StoryBeat = { title: string; text: string };
export type FaqItem = { q: string; a: string };
export type GuestQuestion = { label: string; placeholder?: string };

export type Invitation = {
    groom: string;
    bride: string;
    date: string;
    time: string;
    venue: string;
    line: string;
    host: string;
    occasion: OccasionId;
    /** Optional blocks: the page hides each one when it is empty. */
    story?: StoryBeat[];
    faq?: FaqItem[];
    questions?: GuestQuestion[];
};

export const STYLES: { id: StyleId; name: string; note: string; family: string }[] = [
    { id: 'floral', name: 'ورد', family: 'ورد', note: 'قوس ورد، ورق وردي هادي، وحكاية بخطوات' },
    { id: 'jasmine', name: 'ياسمين', family: 'ورد', note: 'ياسمين على حيطة عاج، وخطوط رفيعة' },
    { id: 'garden', name: 'حديقة', family: 'ورد', note: 'جنينة بلون الطحلب وفوانيس بين الشجر' },
    { id: 'bouquet', name: 'باقة', family: 'ورد', note: 'صورة باقة مدوّرة وورق وردي' },
    { id: 'court', name: 'زهور الحوش', family: 'ورد', note: 'حيطة حوش بيضة وجيرانيوم في القلل' },
    { id: 'gold', name: 'ذهبي كلاسيك', family: 'أنيق', note: 'ورق كريمي وإطار ذهبي وأركان مزخرفة' },
    { id: 'emerald', name: 'عنّابي مخملي', family: 'أنيق', note: 'نبيتي غامق وذهبي، صفحة كاملة' },
    { id: 'manuscript', name: 'مخطوطة مذهّبة', family: 'أنيق', note: 'ورق مذهّب وإطارات مزدوجة رفيعة' },
    { id: 'ivory', name: 'عاج', family: 'أنيق', note: 'عاج ولؤلؤ، ومن غير أي زخرفة زيادة' },
    { id: 'velvet', name: 'مخمل أخضر', family: 'أنيق', note: 'مخمل أخضر غامق وذهبي على الحيطة' },
    { id: 'andalus', name: 'باب أندلسي', family: 'كلاسيك', note: 'أقواس أندلسية، ماء وزيتون، زمردي وذهب' },
    { id: 'farha', name: 'ليلة الفرح', family: 'كلاسيك', note: 'صورة بقوس، ورق كريمي، وأحمر الشمع' },
    { id: 'envelope', name: 'ظرف على الترابيزة', family: 'كلاسيك', note: 'ورق كرافت على ترابيزة حجر، وختم شمع أحمر' },
    { id: 'lettering', name: 'الأسماء بس', family: 'حديث', note: 'أسماء كبيرة من غير زخرفة' },
    { id: 'film', name: 'فيلم', family: 'حديث', note: 'أسود سينما، خطوط ذهب رفيعة وأسماء كبيرة من غير كروت' },
    { id: 'blush', name: 'وردي حديث', family: 'حديث', note: 'وردي هادي وخطوط رفيعة ومساحة فاضية' },
    { id: 'sea', name: 'بحر', family: 'طبيعة', note: 'بحر بلون السما، وحد الصورة موجة' },
    { id: 'mountain', name: 'جبل', family: 'طبيعة', note: 'جبال بلون الحجر، وركن مقطوع' },
    { id: 'desert', name: 'صحراء', family: 'طبيعة', note: 'رمل الغروب وقوس الرملة' },
    { id: 'story', name: 'ستوري', family: 'بصوركم', note: 'بطاقات مرقّمة على ورق دافي، وصورة طويلة فوق' },
    { id: 'album', name: 'ألبوم', family: 'بصوركم', note: 'صورة مطبوعة على الترابيزة، بإطار أبيض' },
    { id: 'cinema', name: 'سينما', family: 'فيديو', note: 'شاشة عريضة، ستارة نبيتي وحرف ذهب' },
    { id: 'clip', name: 'لقطة', family: 'فيديو', note: 'لقطة فيلم بلون الفحم، وشريط نحاسي' },
];

export const OCCASIONS: { id: OccasionId; name: string; lead: string; line: string }[] = [
    { id: 'katb', name: 'كتب كتاب', lead: 'بدعوة سيادتكم لحضور حفل كتب كتاب', line: 'فرحتنا مش بتكتمل غير بوجودكم' },
    { id: 'farah', name: 'زفاف', lead: 'بدعوة سيادتكم لحضور حفل زفاف', line: 'شاركونا فرحة العمر' },
    { id: 'henna', name: 'حنة', lead: 'بدعوة سيادتكم لحضور ليلة الحنة', line: 'ليلتنا مش تحلو غير بيكم' },
    { id: 'khutba', name: 'خطوبة', lead: 'بدعوة سيادتكم لحضور حفل خطوبة', line: 'بداية حكايتنا، وعايزينكم معانا' },
];

export const SOUNDS: { id: SoundId; name: string; note: string }[] = [
    { id: 'zaffa', name: 'زفة', note: 'طبلة ومزمار' },
    { id: 'oud', name: 'عود', note: 'مقام حجاز هادي' },
    { id: 'musicbox', name: 'صندوق موسيقى', note: 'نغمة رقيقة' },
];

export const DEFAULT_INVITATION: Invitation = {
    groom: 'أحمد محمود',
    bride: 'سارة إبراهيم',
    date: '2027-02-12',
    time: '20:00',
    venue: 'قاعة الماسة، مدينة نصر، القاهرة',
    line: 'فرحتنا مش بتكتمل غير بوجودكم',
    host: 'يتشرف السيد محمود عبد الرحمن وعائلته',
    occasion: 'katb',
};

export const STUDIO_URL = typeof window !== 'undefined'
    ? window.location.origin + window.location.pathname
    : '';

const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toArabicDigits(value: string): string {
    return value.replace(/[0-9]/g, (d) => AR[Number(d)]);
}

export function occasionOf(id: OccasionId) {
    return OCCASIONS.find((o) => o.id === id) ?? OCCASIONS[0];
}

export function asDate(date: string, time: string): Date | null {
    if (!date) return null;
    const iso = date + 'T' + (time || '20:00') + ':00';
    const parsed = new Date(iso);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function formatDate(date: string, time: string): string {
    const d = asDate(date, time);
    if (!d) return 'التاريخ لسه مش محدد';
    try {
        return new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    } catch {
        return toArabicDigits(date);
    }
}

export function formatTime(time: string): string {
    if (!time) return '';
    const parts = time.split(':').map(Number);
    const h = parts[0];
    const m = parts[1];
    const hour = h % 12 === 0 ? 12 : h % 12;
    const suffix = h < 12 ? 'صباحاً' : 'مساءً';
    return toArabicDigits(hour + ':' + String(m).padStart(2, '0')) + ' ' + suffix;
}

export function daysLeft(date: string, time: string): number | null {
    const d = asDate(date, time);
    if (!d) return null;
    return Math.ceil((d.getTime() - Date.now()) / 86400000);
}

export function shareText(inv: Invitation): string {
    const occasion = occasionOf(inv.occasion);
    const when = formatDate(inv.date, inv.time) + (inv.time ? '، ' + formatTime(inv.time) : '');
    const lines = [occasion.name + ' ' + inv.groom + ' و' + inv.bride, when, inv.venue, inv.line];
    return lines.filter((line) => line && line.trim()).join('\n');
}

export function waUrl(text: string): string {
    return 'https://wa.me/?text=' + encodeURIComponent(text);
}

export function mapUrl(venue: string): string {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(venue);
}
