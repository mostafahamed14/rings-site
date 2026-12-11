import { useEffect, useState } from 'react';

/**
 * The fixed content set every design carries, in every composition:
 * names, date and time, place with a map, program, countdown, story,
 * questions, RSVP. Only the arrangement changes from design to design.
 */
const VENUE = 'قاعة الماسة';
const AREA = 'مدينة النصر، القاهرة';
const MAP_QUERY = 'قاعة الماسة، مدينة النصر، القاهرة';

export const INV = {
    groom: 'أحمد',
    bride: 'سارة',
    kicker: ['يسعدنا أن ندعوكم', 'لحضور حفل زفافنا'],
    weekday: 'الجمعة',
    day: '١٢',
    month: 'فبراير',
    year: '٢٠٢٧',
    dateLine: 'الجمعة ١٢ فبراير ٢٠٢٧',
    time: '٨:٠٠ مساءً',
    venue: VENUE,
    area: AREA,
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(MAP_QUERY),
    mapNote: 'الدخول من بوابة ٢، والباركنج جوه القاعة',
    program: [
        ['٧:٣٠', 'استقبال الضيوف'],
        ['٨:٠٠', 'الزفة'],
        ['٩:٠٠', 'العشاء'],
        ['١٠:٣٠', 'التورتة والرقص'],
    ] as [string, string][],
    story: [
        'اتقابلنا أول مرة في مكتبة الكلية، وكانت بتدور على كتاب مش موجود. دورت معاها لحد ما لقيته، ومن يومها وإحنا بنعمل كل حاجة مع بعض.',
        'بعد سبع سنين، قررنا نكمّل الطريق سوا، ونحب نشارككم أول يوم في البيت الجديد.',
    ],
    questions: [
        ['إيه اللبس المطلوب؟', 'لبس رسمي خفيف. الألوان الفاتحة بتطلع أحلى في الصور.'],
        ['ينفع نجيب الأطفال؟', 'الفرح للكبار، وعندنا مكان مخصص للأطفال الصغيّرين.'],
        ['فيه باركنج؟', 'أيوة، باركنج مجاني جوه القاعة، والدخول من بوابة ٢.'],
        ['نصوّر براحتنا؟', 'صوّروا براحتكم، بس بلاش فلاش وقت الزفة.'],
    ] as [string, string][],
    rsvp: 'ابعت الرد على واتساب',
    rsvpBy: 'نرجو الرد قبل ١ فبراير',
    // Set the couple's WhatsApp number here (international format, digits only)
    // and every reply and guest message opens straight into their chat.
    coupleWhatsapp: '',
    target: '2027-02-12T20:00:00+02:00',
};

const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
export const ar = (v: number | string) => String(v).replace(/[0-9]/g, (d) => AR[Number(d)]);

export function useCountdown() {
    const target = new Date(INV.target).getTime();
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
        const id = window.setInterval(() => setNow(Date.now()), 1000);
        return () => window.clearInterval(id);
    }, []);
    const left = Math.max(0, target - now);
    const s = Math.floor(left / 1000);
    return {
        d: Math.floor(s / 86400),
        h: Math.floor((s % 86400) / 3600),
        m: Math.floor((s % 3600) / 60),
        s: s % 60,
    };
}

export type Tick = ReturnType<typeof useCountdown>;
