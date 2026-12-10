import React, { useEffect, useRef, useState } from 'react';
import { FileCard } from './ui';
import { daysLeft, formatDate, formatTime, mapUrl, occasionOf, toArabicDigits } from './data';
import type { GuestData } from './guest';

type Props = { data: GuestData; soundSrc?: string; theme?: unknown };

type Entry = ReturnType<typeof useEntry>;

function useEntry(soundSrc?: string) {
    const [entered, setEntered] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [muted] = useState(() => {
        try { return window.localStorage.getItem('shobk.muted') === '1'; } catch { return false; }
    });
    const audio = useRef<HTMLAudioElement | null>(null);
    const enter = () => {
        setEntered(true);
        const el = audio.current;
        if (!el || muted) return;
        el.volume = 0;
        const played = el.play();
        if (!played || typeof played.then !== 'function') { setPlaying(true); return; }
        played.then(() => {
            setPlaying(true);
            let level = 0;
            const id = window.setInterval(() => {
                level = Math.min(1, level + 0.08);
                el.volume = level;
                if (level >= 1) window.clearInterval(id);
            }, 90);
        }).catch(() => setPlaying(false));
    };
    const toggle = () => {
        const el = audio.current;
        if (!el) return;
        if (el.paused) {
            const played = el.play();
            if (played && typeof played.then === 'function') played.then(() => setPlaying(true)).catch(() => {});
            else setPlaying(true);
        } else {
            el.pause();
            setPlaying(false);
        }
    };
    return { entered, playing, enter, toggle, audio, muted };
}

function useReveal(active: boolean) {
    useEffect(() => {
        const nodes = Array.from(document.querySelectorAll('[data-reveal]'));
        if (!nodes.length) return;
        if (!('IntersectionObserver' in window)) { nodes.forEach((n) => n.classList.add('is-in')); return; }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
            });
        }, { threshold: 0.12 });
        nodes.forEach((n) => io.observe(n));
        return () => io.disconnect();
    }, [active]);
}

function useScrollLock(locked: boolean) {
    useEffect(() => {
        if (!locked) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = previous; };
    }, [locked]);
}

function Gate({ data, onOpen, note, tone }: { data: GuestData; onOpen: () => void; note: string; tone?: string }) {
    const occasion = occasionOf(data.occasion);
    const [breaking, setBreaking] = useState(false);
    const seal = (data.groom.trim()[0] || '') + '·' + (data.bride.trim()[0] || '');
    const open = () => {
        if (breaking) return;
        setBreaking(true);
        window.setTimeout(onOpen, 820);
    };
    return <div className={'dir-gate ' + (tone || '') + (breaking ? ' is-breaking' : '')}>
        <div className="dir-seal" aria-hidden="true">
            <span className="dir-seal-half is-l">{seal}</span>
            <span className="dir-seal-half is-r">{seal}</span>
            <span className="dir-seal-burst" />
        </div>
        <p className="dir-gate-bism">بسم الله الرحمن الرحيم</p>
        <p className="dir-gate-names"><span>{data.groom}</span><em aria-hidden="true">❦</em><span>{data.bride}</span></p>
        <p className="dir-gate-hint">{occasion.name} · {formatDate(data.date, data.time)}</p>
        <button type="button" className="dir-gate-btn" onClick={open}>افتح الدعوة</button>
        <p className="dir-gate-note">{note}</p>
    </div>;
}

function MusicButton({ entry }: { entry: Entry }) {
    if (!entry.audio) return null;
    return <button type="button" className="dir-music" onClick={entry.toggle} aria-pressed={entry.playing}>
        {entry.playing ? '♪ الموسيقى شغالة' : '♪ شغّل الموسيقى'}
    </button>;
}


function useCountdown(date: string, time: string) {
    const calc = () => {
        const target = new Date(date + 'T' + (time || '00:00') + ':00');
        const diff = Math.max(0, target.getTime() - Date.now());
        return {
            days: Math.floor(diff / 86400000),
            hours: Math.floor((diff % 86400000) / 3600000),
            minutes: Math.floor((diff % 3600000) / 60000),
            seconds: Math.floor((diff % 60000) / 1000),
        };
    };
    const [parts, setParts] = useState(calc);
    useEffect(() => {
        const id = window.setInterval(() => setParts(calc()), 1000);
        return () => window.clearInterval(id);
    }, [date, time]);
    return parts;
}

function Countdown({ date, time, tone }: { date: string; time: string; tone?: 'dark' }) {
    const parts = useCountdown(date, time);
    const pad = (value: number) => toArabicDigits(String(value).padStart(2, '0'));
    const cells: [string, string][] = [['يوم', pad(parts.days)], ['ساعة', pad(parts.hours)], ['دقيقة', pad(parts.minutes)], ['ثانية', pad(parts.seconds)]];
    return <div className={'dir-count' + (tone === 'dark' ? ' is-dark' : '')} dir="ltr">
        {cells.map(([label, value]) => <div className="dir-count-cell" key={label}>
            <b>{value}</b><span>{label}</span>
        </div>)}
    </div>;
}

function Flourish({ tone }: { tone?: 'dark' }) {
    return <svg className={'dir-flourish' + (tone === 'dark' ? ' is-dark' : '')} viewBox="0 0 220 26" aria-hidden="true">
        <path d="M6 13c22-11 44-11 66 0s44 11 66 0 44-11 66 0" />
        <circle cx="110" cy="13" r="3.4" />
    </svg>;
}

function shared(data: GuestData) {
    const occasion = occasionOf(data.occasion);
    const when = formatDate(data.date, data.time);
    const at = formatTime(data.time);
    const phone = (data.phone || '').replace(/[^0-9]/g, '');
    const program = (data.program || '').split('·').map((p) => p.trim()).filter(Boolean);
    const left = daysLeft(data.date, data.time);
    const rsvp = phone ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent('هحضر إن شاء الله 🤍 ' + data.groom + ' و' + data.bride) : '';
    return { occasion, when, at, phone, program, left, rsvp, map: mapUrl(data.venue) };
}

/* Direction 1: cinematic scroll */
export function CinemaInvite({ data, soundSrc }: Props) {
    const entry = useEntry(soundSrc);
    useScrollLock(!entry.entered);
    useReveal(entry.entered);
    const s = shared(data);
    const scenes = [
        { line: 'في ليلةٍ تُروى', kicker: 'بسم الله الرحمن الرحيم' },
        { line: 'اجتمع فيها القمر والشمع', kicker: 'المكان' },
        { line: 'بين الأهل والفرح', kicker: 'الدعوة' },
        { line: data.venue, kicker: s.when },
    ];
    return <FileCard lang="ar" dir="rtl">
        <div className={'dir-cine' + (entry.entered ? ' is-entered' : '')}>
            {soundSrc ? <audio ref={entry.audio} src={soundSrc} loop preload="auto" /> : null}
            {!entry.entered ? <Gate data={data} onOpen={entry.enter} note={soundSrc && !entry.muted ? 'الموسيقى هتبدأ مع الدعوة' : 'الدعوة من غير موسيقى'} tone="is-dark" /> : null}
            {entry.entered ? <MusicButton entry={entry} /> : null}
            <div className="dir-cine-scenes">
                {scenes.map((scene, index) => <section className={'dir-cine-scene scene-' + index} key={scene.line}>
                    <div className="dir-cine-veil" aria-hidden="true" />
                    <div className="dir-cine-copy" data-reveal>
                        <p className="dir-cine-kicker">{scene.kicker}</p>
                        <h2 className="dir-cine-line">{scene.line}</h2>
                    </div>
                </section>)}
            </div>
            <section className="dir-cine-title" data-reveal>
                <Flourish tone="dark" />
                <p className="dir-cine-small">{s.occasion.lead}</p>
                <h1 className="dir-cine-names"><span>{data.groom}</span><em aria-hidden="true">و</em><span>{data.bride}</span></h1>
                <p className="dir-cine-when">{s.when}{s.at ? ' · ' + s.at : ''}</p>
                <Countdown date={data.date} time={data.time} tone="dark" />
            </section>
            <section className="dir-cine-facts" data-reveal>
                <div><span>اليوم</span><b>{s.when}</b></div>
                {s.at ? <div><span>الساعة</span><b>{s.at}</b></div> : null}
                <div><span>المكان</span><b>{data.venue}</b></div>
                {s.left !== null && s.left > 0 ? <div><span>فاضل</span><b><bdi>{toArabicDigits(String(s.left))}</bdi> يوم</b></div> : null}
            </section>
            {s.program.length ? <section className="dir-cine-program" data-reveal>
                <p className="dir-cine-small">البرنامج</p>
                {s.program.map((item) => <p key={item} className="dir-cine-item">{item}</p>)}
            </section> : null}
            <section className="dir-cine-close" data-reveal>
                <p className="dir-cine-verse">﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾</p>
                <div className="dir-actions">
                    {s.rsvp ? <a className="dir-btn" href={s.rsvp} target="_blank" rel="noreferrer">هحضر إن شاء الله</a> : null}
                    <a className="dir-btn is-ghost" href={s.map} target="_blank" rel="noreferrer">مكان القاعة</a>
                </div>
                <p className="dir-sign">{data.groom} و{data.bride}</p>
            </section>
        </div>
    </FileCard>;
}

/* Direction 2: illuminated manuscript */
export function ManuscriptInvite({ data, soundSrc }: Props) {
    const entry = useEntry(soundSrc);
    useScrollLock(!entry.entered);
    useReveal(entry.entered);
    const s = shared(data);
    return <FileCard lang="ar" dir="rtl">
        <div className={'dir-ms' + (entry.entered ? ' is-entered' : '')}>
            {soundSrc ? <audio ref={entry.audio} src={soundSrc} loop preload="auto" /> : null}
            {!entry.entered ? <Gate data={data} onOpen={entry.enter} note={soundSrc && !entry.muted ? 'الموسيقى هتبدأ مع الدعوة' : 'الدعوة من غير موسيقى'} /> : null}
            {entry.entered ? <MusicButton entry={entry} /> : null}
            <div className="dir-ms-page">
                <svg className="dir-ms-frame" viewBox="0 0 300 520" aria-hidden="true" preserveAspectRatio="none">
                    <rect x="8" y="8" width="284" height="504" rx="6" />
                    <rect x="18" y="18" width="264" height="484" rx="3" />
                </svg>
                <p className="dir-ms-bism">بسم الله الرحمن الرحيم</p>
                <p className="dir-ms-lead">{s.occasion.lead}</p>
                <Flourish />
                <h1 className="dir-ms-names">
                    <span className="dir-ms-line"><span>{data.groom}</span></span>
                    <em aria-hidden="true">❦</em>
                    <span className="dir-ms-line"><span>{data.bride}</span></span>
                </h1>
                <p className="dir-ms-when">{s.when}{s.at ? ' · ' + s.at : ''}</p>
                <div className="dir-ms-orn" aria-hidden="true"><i /><i /><i /></div>
                <p className="dir-ms-verse">﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾</p>
                <p className="dir-ms-ref">سورة الروم ٢١</p>
                <div className="dir-ms-facts">
                    <div><span>المكان</span><b>{data.venue}</b></div>
                    <div><span>اليوم</span><b>{s.when}</b></div>
                    {s.at ? <div><span>الساعة</span><b>{s.at}</b></div> : null}
                </div>
                <Countdown date={data.date} time={data.time} />
                {s.program.length ? <div className="dir-ms-program">
                    <p className="dir-ms-label">البرنامج</p>
                    {s.program.map((item) => <p key={item}>{item}</p>)}
                </div> : null}
                <div className="dir-actions">
                    {s.rsvp ? <a className="dir-btn" href={s.rsvp} target="_blank" rel="noreferrer">هحضر إن شاء الله</a> : null}
                    <a className="dir-btn is-ghost" href={s.map} target="_blank" rel="noreferrer">مكان القاعة</a>
                </div>
                <p className="dir-ms-sign">{data.groom} و{data.bride}</p>
            </div>
        </div>
    </FileCard>;
}

/* Direction 3: light reveal */
export function LightInvite({ data, soundSrc }: Props) {
    const entry = useEntry(soundSrc);
    useScrollLock(!entry.entered);
    const s = shared(data);
    const [open, setOpen] = useState(false);
    const stage = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        const node = stage.current;
        if (!node) return;
        const move = (x: number, y: number) => {
            const box = node.getBoundingClientRect();
            node.style.setProperty('--lx', (((x - box.left) / box.width) * 100).toFixed(1) + '%');
            node.style.setProperty('--ly', (((y - box.top) / box.height) * 100).toFixed(1) + '%');
        };
        const onPointer = (event: PointerEvent) => move(event.clientX, event.clientY);
        const onTouch = (event: TouchEvent) => {
            const touch = event.touches[0];
            if (touch) move(touch.clientX, touch.clientY);
        };
        node.addEventListener('pointermove', onPointer);
        node.addEventListener('touchmove', onTouch, { passive: true });
        return () => {
            node.removeEventListener('pointermove', onPointer);
            node.removeEventListener('touchmove', onTouch);
        };
    }, [entry.entered]);
    const lightBody = <>
        <p className="dir-light-bism">بسم الله الرحمن الرحيم</p>
        <h1 className="dir-light-names"><span>{data.groom}</span><em aria-hidden="true">و</em><span>{data.bride}</span></h1>
        <p className="dir-light-when">{s.when}{s.at ? ' · ' + s.at : ''}</p>
        <p className="dir-light-venue">{data.venue}</p>
        <p className="dir-light-verse">﴿ وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾</p>
        <Countdown date={data.date} time={data.time} tone="dark" />
    </>;
    return <FileCard lang="ar" dir="rtl">
        <div className={'dir-light' + (entry.entered ? ' is-entered' : '')}>
            {soundSrc ? <audio ref={entry.audio} src={soundSrc} loop preload="auto" /> : null}
            {!entry.entered ? <Gate data={data} onOpen={entry.enter} note={soundSrc && !entry.muted ? 'الموسيقى هتبدأ مع الدعوة' : 'الدعوة من غير موسيقى'} tone="is-dark" /> : null}
            {entry.entered ? <MusicButton entry={entry} /> : null}
            <div className={'dir-light-stage' + (open ? ' is-open' : '')} ref={stage}>
                <div className="dir-light-glow" aria-hidden="true" />
                <div className="dir-light-card">
                    {lightBody}
                    <div className="dir-actions">
                        {s.rsvp ? <a className="dir-btn" href={s.rsvp} target="_blank" rel="noreferrer">هحضر إن شاء الله</a> : null}
                        <a className="dir-btn is-ghost" href={s.map} target="_blank" rel="noreferrer">مكان القاعة</a>
                    </div>
                </div>
            </div>
            <button type="button" className="dir-light-toggle" onClick={() => setOpen((value) => !value)} aria-pressed={open}>
                {open ? 'اقفل النور' : 'حرّك إيدك على الشاشة، أو دوس هنا'}
            </button>
        </div>
    </FileCard>;
}

export const DIRECTION_IDS = ['cinema', 'manuscript', 'light'] as const;
export type DirectionId = typeof DIRECTION_IDS[number];

export function isDirection(id: string): id is DirectionId {
    return (DIRECTION_IDS as readonly string[]).includes(id);
}

export function DirectionInvite({ id, data, soundSrc }: { id: DirectionId; data: GuestData; soundSrc?: string }) {
    if (id === 'cinema') return <CinemaInvite data={data} soundSrc={soundSrc} />;
    if (id === 'manuscript') return <ManuscriptInvite data={data} soundSrc={soundSrc} />;
    return <LightInvite data={data} soundSrc={soundSrc} />;
}
