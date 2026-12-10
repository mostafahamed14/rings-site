import React, { useEffect, useRef, useState } from 'react';
import photo from './photos/farha-floral.jpg';

/**
 * The hero shows the product working: one of his designs as the envelope, the
 * seal breaking, then the invitation itself scrolling to the end, on a loop.
 * Everything is CSS on a few nodes, so it costs one photo and one design image.
 */
const FEATURED = [
    { art: '/media/clouds.webp', accent: '#7d88b9', paper: '#f6f5fa', ink: '#2a2c39' },
    { art: '/media/rose_relief.webp', accent: '#a8825c', paper: '#fbf6ee', ink: '#332a22' },
    { art: '/media/amalfi.webp', accent: '#4f7fa8', paper: '#f3f8fb', ink: '#1f2c36' },
];

const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const ar = (value: number | string) => String(value).replace(/[0-9]/g, (d) => AR[Number(d)]);

const PROGRAM = [
    ['٧:٣٠', 'استقبال الضيوف'],
    ['٨:٠٠', 'الزفة'],
    ['٩:٠٠', 'العشاء'],
];

export function HeroShow() {
    const [index, setIndex] = useState(0);
    const [travel, setTravel] = useState(0);
    const [tick, setTick] = useState(0);
    const track = useRef<HTMLDivElement | null>(null);
    const featured = FEATURED[index % FEATURED.length];

    useEffect(() => {
        const id = window.setInterval(() => setIndex((value) => value + 1), 15000);
        return () => window.clearInterval(id);
    }, []);

    useEffect(() => {
        const id = window.setInterval(() => setTick((value) => value + 1), 1000);
        return () => window.clearInterval(id);
    }, []);

    useEffect(() => {
        const node = track.current;
        const screen = node && node.parentElement;
        if (!node || !screen) return;
        setTravel(Math.max(0, node.scrollHeight - screen.clientHeight));
    }, [index]);

    const days = 62 + Math.floor((tick % 600) / 600);
    const hours = (19 + Math.floor(tick / 3600)) % 24;
    const minutes = (29 + Math.floor(tick / 60)) % 60;
    const seconds = tick % 60;

    return <div className="hs" style={{ '--hs-accent': featured.accent, '--hs-paper': featured.paper, '--hs-ink': featured.ink, '--hs-travel': '-' + travel + 'px' } as React.CSSProperties}>
        <div className="hs-phone">
            <span className="hs-notch" aria-hidden="true" />
            <div className="hs-screen">
                <div className="hs-track" key={'page' + index} ref={track}>
                    <div className="hs-photo">
                        <img src={photo} alt="" loading="eager" decoding="async" />
                        <span className="hs-photo-names"><b>أحمد</b><i>و</i><b>سارة</b></span>
                    </div>
                    <div className="hs-block hs-head">
                        <p className="hs-kicker">دعوة فرح</p>
                        <p className="hs-date">الجمعة ١٢ فبراير ٢٠٢٧ · ٨:٠٠ مساءً</p>
                    </div>
                    <div className="hs-block hs-count">
                        {[[ar(days), 'يوم'], [ar(hours), 'ساعة'], [ar(minutes), 'دقيقة'], [ar(seconds), 'ثانية']].map(([value, unit]) => <div key={unit}>
                            <b>{value}</b><i>{unit}</i>
                        </div>)}
                    </div>
                    <div className="hs-block">
                        <p className="hs-label">المكان</p>
                        <p className="hs-place">قاعة الماسة، مدينة نصر، القاهرة</p>
                        <p className="hs-link">المكان على الخريطة ←</p>
                    </div>
                    <div className="hs-block">
                        <p className="hs-label">البرنامج</p>
                        {PROGRAM.map(([time, what]) => <p className="hs-row" key={time}><span>{time}</span>{what}</p>)}
                    </div>
                    <div className="hs-block hs-rsvp">
                        <p className="hs-label">هتنوّرونا؟</p>
                        <p className="hs-field">اسمك</p>
                        <p className="hs-field">رقمك</p>
                        <div className="hs-pills"><span className="is-on">هحضر</span><span>مش متأكد</span><span>مش هقدر</span></div>
                        <p className="hs-send">ابعت الرد على واتساب ←</p>
                    </div>
                    <div className="hs-block hs-end">
                        <p>أهلاً وسهلاً</p>
                    </div>
                </div>
                <div className="hs-cover" key={'cover' + index}>
                    <img src={featured.art} alt="" loading="eager" decoding="async" />
                    <span className="hs-veil" aria-hidden="true" />
                    <span className="hs-seal" aria-hidden="true"><b>أ · س</b></span>
                    <span className="hs-hint">اضغط تفتح</span>
                </div>
            </div>
        </div>
        <p className="hs-cap">دعوة حقيقية بتفتح قدامك</p>
    </div>;
}
