import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ButtonLink, Caption, FileCard } from './ui';
import { asDate, daysLeft, formatTime, mapUrl, occasionOf } from './data';
import type { GuestData } from './guest';
import { EnvelopeGate } from './envelope';
import { SiteCover } from './covers';

const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const ar = (value: number | string) => String(value).replace(/[0-9]/g, (d) => AR[Number(d)]);
const two = (value: number) => ar(String(value).padStart(2, '0'));

export type SiteTheme = {
    id: string;
    name: string;
    /** Picks the layout family in site.css, so designs differ in structure. */
    variant: string;
    /** Which cover the guest meets first. Shared envelope unless a design says otherwise. */
    cover?: 'plain' | 'envelope' | 'seal' | 'curtain' | 'photo';
    hero: string;
    hall: string;
    closing?: string;
    monogramNote?: string;
};

function partsLeft(date: string, time: string) {
    const when = asDate(date, time);
    if (!when) return { d: 0, h: 0, m: 0, s: 0 };
    const ms = when.getTime() - Date.now();
    if (ms <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    const total = Math.floor(ms / 1000);
    return { d: Math.floor(total / 86400), h: Math.floor((total % 86400) / 3600), m: Math.floor((total % 3600) / 60), s: total % 60 };
}

function whenParts(date: string, time: string) {
    const when = asDate(date, time);
    if (!when) return { dayName: '', day: '' };
    const dayName = new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(when);
    const day = new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(when);
    return { dayName, day };
}

/** The design preview plays the invitation itself, so it skips the cover. */
function previewMode() {
    try { return new URLSearchParams(window.location.search).get('pv') === '1'; } catch { return false; }
}

export function InvitationSite({ data, soundSrc, theme, onCustomize, gate }: { data: GuestData; soundSrc?: string; theme: SiteTheme; onCustomize?: () => void; gate?: 'plain' | 'envelope' }) {
    // One shared cover for every design unless the theme names its own, so a
    // design can grow a different opening later without touching this page.
    const cover = gate || theme.cover || 'envelope';
    const [tick, setTick] = useState(() => partsLeft(data.date, data.time));
    const [playing, setPlaying] = useState(false);
    const [entered, setEntered] = useState(() => previewMode());
    const [coverGone, setCoverGone] = useState(() => previewMode());
    const [muted, setMuted] = useState(() => {
        try { return window.localStorage.getItem('shobk.muted') === '1'; } catch { return false; }
    });
    const [name, setName] = useState('');
    const [guestPhone, setGuestPhone] = useState('');
    const [state, setState] = useState('yes');
    const [count, setCount] = useState('1');
    const [note, setNote] = useState('');
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const audio = useRef<HTMLAudioElement | null>(null);
    const { dayName, day } = useMemo(() => whenParts(data.date, data.time), [data.date, data.time]);
    const at = formatTime(data.time);
    const occasion = occasionOf(data.occasion);
    const left = daysLeft(data.date, data.time);
    const program = (data.program || '').split('·').map((part) => part.trim()).filter(Boolean);
    const phone = (data.phone || '').replace(/[^0-9]/g, '');
    const monogram = (data.groom.trim()[0] || '') + ' · ' + (data.bride.trim()[0] || '');
    const deadline = useMemo(() => {
        const when = asDate(data.date, data.time);
        if (!when) return '';
        return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long' }).format(new Date(when.getTime() - 7 * 86400000));
    }, [data.date, data.time]);

    useEffect(() => {
        const step = () => setTick(partsLeft(data.date, data.time));
        const id = window.setInterval(step, 1000);
        return () => window.clearInterval(id);
    }, [data.date, data.time]);

    // One tap opens the invitation and starts the music: browsers block audio
    // until a gesture, so the gate tap is the gesture. A guest who muted before
    // keeps that choice and the gate opens silently.
    const startMusic = () => {
        const element = audio.current;
        if (!element || muted) return;
        element.volume = 0;
        const played = element.play();
        if (!played || typeof played.then !== 'function') { setPlaying(true); return; }
        played.then(() => {
            setPlaying(true);
            let level = 0;
            const id = window.setInterval(() => {
                level = Math.min(1, level + 0.08);
                element.volume = level;
                if (level >= 1) window.clearInterval(id);
            }, 90);
        }).catch(() => setPlaying(false));
    };

    // The plain gate enters in one step; the envelope cover plays its opening
    // first, so the page is revealed underneath while the cover is still leaving.
    const enter = () => {
        setEntered(true);
        setCoverGone(true);
        startMusic();
    };
    const startCover = () => {
        setEntered(true);
        startMusic();
    };

    useEffect(() => {
        if (coverGone) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = previous; };
    }, [coverGone]);

    useEffect(() => {
        const nodes = Array.from(document.querySelectorAll('.site > section'));
        if (!nodes.length) return;
        if (!('IntersectionObserver' in window)) { nodes.forEach((node) => node.classList.add('is-in')); return; }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
            });
        }, { threshold: 0.06, rootMargin: '0px 0px -6% 0px' });
        nodes.forEach((node) => io.observe(node));
        return () => io.disconnect();
    }, [entered]);

    const toggle = () => {
        const element = audio.current;
        if (!element) return;
        if (element.paused) {
            const played = element.play();
            if (played && typeof played.catch === 'function') played.then(() => setPlaying(true)).catch(() => setPlaying(false));
            else setPlaying(true);
        } else {
            element.pause();
            setPlaying(false);
        }
        try { window.localStorage.setItem('shobk.muted', playing ? '1' : '0'); } catch { /* private mode */ }
    };

    const stateLine = state === 'yes' ? 'سأحضر بكل سرور' : state === 'no' ? 'أعتذر عن الحضور' : 'غير متأكد بعد';
    const extra = (data.questions || [])
        .map((item) => ({ label: item.label, value: (answers[item.label] || '').trim() }))
        .filter((item) => item.value)
        .map((item) => item.label + ': ' + item.value);
    const story = data.story || [];
    const faq = data.faq || [];
    const questions = data.questions || [];
    const replyText = [
        name.trim() ? name.trim() : 'ضيف',
        stateLine,
        Number(count) > 0 ? 'وعدد المرافقين: ' + count : '',
        guestPhone.trim() ? 'رقم الهاتف: ' + guestPhone.trim() : '',
        note.trim() ? 'كلمة للعروسين: ' + note.trim() : '',
        ...extra,
        '🤍 ' + data.groom + ' و' + data.bride,
    ].filter(Boolean).join('\n');
    const replyHref = phone ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent(replyText) : 'https://wa.me/?text=' + encodeURIComponent(replyText);

    return <FileCard lang="ar" dir="rtl">
        <div className={'site site-' + theme.id + ' is-' + theme.variant + (entered ? ' is-entered' : '')}>
            {soundSrc ? <audio ref={audio} src={soundSrc} loop preload="auto" /> : null}
            {soundSrc ? <button type="button" className={'site-mute' + (playing ? ' is-on' : ' is-off')} onClick={toggle}
                aria-pressed={playing} aria-label={playing ? 'اقفل الموسيقى' : 'شغّل الموسيقى'}>
                <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" focusable="false">
                    <path d="M9.5 17.5V6.4l8-1.6v11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="7.2" cy="17.6" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="15.2" cy="16" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    {playing ? null : <line x1="4" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />}
                </svg>
            </button> : null}
            {!coverGone && typeof document !== 'undefined' ? createPortal(
                <div className={'site site-' + theme.id + ' is-' + theme.variant} style={{ display: 'contents' }}>
                    {cover === 'envelope'
                        ? <EnvelopeGate data={data} music={Boolean(soundSrc)} onStart={startCover} onDone={() => setCoverGone(true)} />
                        : cover === 'plain'
                            ? <div className="site-gate">
                                <span className="site-gate-ring" aria-hidden="true">{monogram}</span>
                                <p className="site-gate-bism">بسم الله الرحمن الرحيم</p>
                                <p className="site-gate-names"><span>{data.groom}</span><em aria-hidden="true">❦</em><span>{data.bride}</span></p>
                                <p className="site-gate-hint">{occasion.name} · {dayName} {day}</p>
                                <button type="button" className="site-gate-btn" onClick={enter}>افتح الدعوة</button>
                                <p className="site-gate-note">{soundSrc && !muted ? 'الموسيقى هتبدأ مع الدعوة' : 'الدعوة من غير موسيقى'}</p>
                            </div>
                            : <SiteCover kind={cover} data={data} hero={theme.hero} music={Boolean(soundSrc) && !muted}
                                onStart={startCover} onDone={() => setCoverGone(true)} />}
                </div>, document.body) : null}

            <section className="site-hero">
                <img className="site-hero-img" src={theme.hero} alt="" loading="eager" decoding="async" />
                <span className="site-hero-frame" aria-hidden="true" />
                {theme.variant === 'envelope' ? <span className="site-env-stack" aria-hidden="true">
                    <span className="site-env-note" />
                    <span className="site-env-pocket" />
                    <span className="site-env-flap" />
                </span> : null}
                <span className="site-hero-seal" aria-hidden="true">{monogram}</span>
            </section>

            <section className="site-plate">
                <p className="site-bismillah">بسم الله الرحمن الرحيم</p>
                <h1 className="site-names">
                    <span>{data.groom}</span>
                    <em aria-hidden="true">❦</em>
                    <span>{data.bride}</span>
                </h1>
                <p className="site-occasion">{occasion.name}</p>
                <p className="site-when"><span>{dayName}، {day}</span>{at ? <span>{at}</span> : null}</p>
            </section>

            <section className="site-verse">
                <p className="site-verse-text">﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾</p>
                <p className="site-verse-ref">سورة الروم ٢١</p>
                <span className="site-mono" aria-hidden="true">{monogram}</span>
            </section>

            <div className="site-tiles">
                <div className="site-tile"><span>اليوم</span><b>{dayName}</b></div>
                <div className="site-tile"><span>التاريخ</span><b>{day}</b></div>
                <div className="site-tile"><span>الوقت</span><b>{at || '—'}</b></div>
            </div>

            <section className="site-save">
                <p className="site-kicker">احفظوا الموعد</p>
                <div className="site-clock">
                    <div className="site-clock-unit"><b>{left ? two(tick.d) : '٠'}</b><span>يوم</span></div>
                    <div className="site-clock-unit"><b>{left ? two(tick.h) : '٠'}</b><span>ساعة</span></div>
                    <div className="site-clock-unit"><b>{left ? two(tick.m) : '٠'}</b><span>دقيقة</span></div>
                    <div className="site-clock-unit"><b>{left ? two(tick.s) : '٠'}</b><span>ثانية</span></div>
                </div>
                {left !== null && left < 0 ? <p className="site-note">الفرح عدّى، وربنا يسعدهم.</p> : null}
            </section>

            <section className="site-venue">
                <img className="site-hall" src={theme.hall} alt="" loading="lazy" decoding="async" />
                <div className="site-venue-body">
                    <p className="site-kicker">المكان</p>
                    <p className="site-venue-name">{data.venue}</p>
                    <ButtonLink href={mapUrl(data.venue)}>الوصول للقاعة</ButtonLink>
                </div>
            </section>

            {program.length > 0 ? <section className="site-program">
                <p className="site-kicker">البرنامج</p>
                <ul className="site-program-list">
                    {program.map((item) => {
                        const match = item.match(/^([\u0660-\u0669\d]{1,2}[:.][\u0660-\u0669\d]{2})\s*(.*)$/);
                        const body = match ? match[2] : item;
                        const cut = body.indexOf(':');
                        const title = cut > 0 ? body.slice(0, cut).trim() : body.trim();
                        const rest = cut > 0 ? body.slice(cut + 1).trim() : '';
                        return <li key={item}>
                            {match ? <span className="site-time">{match[1]}</span> : null}
                            <span className="site-program-text">
                                <span className="site-program-name">{title}</span>
                                {rest ? <span className="site-program-note">{rest}</span> : null}
                            </span>
                        </li>;
                    })}
                </ul>
            </section> : null}

            {story.length > 0 ? <section className="site-story">
                <p className="site-kicker">حكايتنا</p>
                <ol className="site-story-list">
                    {story.map((beat) => <li key={beat.title}>
                        <span className="site-story-dot" aria-hidden="true" />
                        <span className="site-story-body">
                            <span className="site-story-title">{beat.title}</span>
                            <span className="site-story-text">{beat.text}</span>
                        </span>
                    </li>)}
                </ol>
            </section> : null}

            {faq.length > 0 ? <section className="site-faq">
                <p className="site-kicker">أسئلة الضيوف</p>
                <div className="site-faq-list">
                    {faq.map((item) => <details className="site-faq-item" key={item.q}>
                        <summary>{item.q}</summary>
                        <p>{item.a}</p>
                    </details>)}
                </div>
            </section> : null}

            <section className="site-rsvp">
                <p className="site-kicker">تأكيد الحضور</p>
                <h2 className="site-rsvp-title">هتنوّرونا؟</h2>
                {deadline ? <p className="site-note">يسعدنا تأكيد حضوركم قبل {deadline}</p> : null}
                <label className="site-field"><span>الاسم</span>
                    <input value={name} onChange={(event) => setName(event.target.value)} placeholder="اكتب اسمك" inputMode="text" />
                </label>
                <label className="site-field"><span>رقم الهاتف</span>
                    <input value={guestPhone} onChange={(event) => setGuestPhone(event.target.value)} placeholder="01xxxxxxxxx" inputMode="tel" />
                </label>
                <div className="site-field"><span>حالة الحضور</span>
                    <div className="site-states">
                        {[['yes', 'سأحضر بكل سرور'], ['no', 'أعتذر عن الحضور'], ['maybe', 'غير متأكد بعد']].map(([id, label]) => <button
                            key={id} type="button" className="site-state" data-active={state === id ? 'true' : 'false'}
                            aria-pressed={state === id} onClick={() => setState(id)}
                        >{label}</button>)}
                    </div>
                </div>
                <label className="site-field"><span>عدد المرافقين</span>
                    <select value={count} onChange={(event) => setCount(event.target.value)}>
                        {['0', '1', '2', '3', '4', '5'].map((value) => <option key={value} value={value}>{ar(value)}</option>)}
                    </select>
                </label>
                {questions.map((item) => <label className="site-field" key={item.label}><span>{item.label}</span>
                    <input value={answers[item.label] || ''} placeholder={item.placeholder || ''} inputMode="text"
                        onChange={(event) => setAnswers((current) => ({ ...current, [item.label]: event.target.value }))} />
                </label>)}
                <label className="site-field"><span>كلمة للعروسين</span>
                    <input value={note} onChange={(event) => setNote(event.target.value)} placeholder="اختياري" inputMode="text" />
                </label>
                <div className="site-rsvp-actions"><ButtonLink href={replyHref}>إرسال التأكيد</ButtonLink></div>
                <Caption>الرد بيوصل على واتساب العروسين على طول، ومعاه اسمك وعدد المرافقين.</Caption>
            </section>

            <section className="site-close">
                {theme.closing ? <img className="site-closing-art" src={theme.closing} alt="" loading="lazy" decoding="async" /> : null}
                <p className="site-close-host">{data.host}</p>
                <p className="site-close-line">{data.line}</p>
                <p className="site-close-welcome">أهلاً وسهلاً</p>
            </section>

            <p className="site-foot">دعوة إلكترونية على لينك واحد. مفيش تطبيق ومفيش تسجيل.</p>
            {onCustomize ? <button type="button" className="site-customize" onClick={onCustomize}>عدّل التفاصيل على مزاجك</button> : null}
        </div>
    </FileCard>;
}
