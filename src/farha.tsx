import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ButtonLink, Caption, FileCard } from './ui';
import { asDate, daysLeft, formatTime, mapUrl, occasionOf, toArabicDigits } from './data';
import type { GuestData } from './guest';
import heroSrc from './photos/farha-hero.jpg';
import hallSrc from './photos/farha-hall.jpg';
import floralSrc from './photos/farha-floral.jpg';
import stoneSrc from './photos/farha-stone.jpg';

/** Dark handmade paper behind the envelope. */
function Stone() {
    return <div className="fh-stone" aria-hidden="true" style={{ backgroundImage: 'url(' + stoneSrc + ')' }} />;
}

function WaxSeal({ groom, bride }: { groom: string; bride: string }) {
    const mark = (groom.trim()[0] || '') + ' · ' + (bride.trim()[0] || '');
    return <svg className="fh-seal-art" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
        <defs>
            <radialGradient id="fh-wax" cx="38%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#a8473c" />
                <stop offset="55%" stopColor="#8c3730" />
                <stop offset="100%" stopColor="#63241f" />
            </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="46" fill="url(#fh-wax)" />
        <circle cx="60" cy="60" r="46" fill="none" stroke="#e8c98f" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx="60" cy="60" r="38" fill="none" stroke="#f2d9a6" strokeOpacity="0.32" strokeWidth="0.8" strokeDasharray="2 4" />
        <text x="60" y="60" textAnchor="middle" dominantBaseline="central" fill="#f6e3bd" fontSize="26" fontFamily="Amiri, serif">{mark}</text>
    </svg>;
}

/** The couple walking toward the mosque at golden hour. */
function SunsetArt() {
    return <img className="fh-sunset" src={heroSrc} alt="" loading="eager" decoding="async" />;
}

/** The hall, lit for the night. */
function HallArt() {
    return <img className="fh-hall" src={hallSrc} alt="" loading="lazy" decoding="async" />;
}

function Floral() {
    return <img className="fh-floral" src={floralSrc} alt="" loading="lazy" decoding="async" />;
}

const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const ar = (value: number | string) => String(value).replace(/[0-9]/g, (d) => AR_DIGITS[Number(d)]);
const two = (value: number) => ar(String(value).padStart(2, '0'));

function partsLeft(date: string, time: string) {
    const when = asDate(date, time);
    if (!when) return { d: 0, h: 0, m: 0, s: 0 };
    const ms = when.getTime() - Date.now();
    if (ms <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    const total = Math.floor(ms / 1000);
    return { d: Math.floor(total / 86400), h: Math.floor((total % 86400) / 3600), m: Math.floor((total % 3600) / 60), s: total % 60 };
}

function partsOf(date: string, time: string) {
    const when = asDate(date, time);
    if (!when) return { day: '', dayName: '', month: '' };
    const dayName = new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(when);
    const day = ar(new Intl.DateTimeFormat('ar-EG', { day: 'numeric' }).format(when).replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d))));
    const month = new Intl.DateTimeFormat('ar-EG', { month: 'long' }).format(when);
    const year = ar(new Intl.DateTimeFormat('ar-EG', { year: 'numeric' }).format(when).replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d))));
    return { dayName, day: day + ' ' + month + ' ' + year, month };
}

export function FarhaGuest({ data, soundSrc }: { data: GuestData; soundSrc?: string }) {
    const [opened, setOpened] = useState(false);
    const [name, setName] = useState('');
    const [count, setCount] = useState('1');
    const [guestPhone, setGuestPhone] = useState('');
    const [state, setState] = useState('yes');
    const [note, setNote] = useState('');
    const [tick, setTick] = useState(() => partsLeft(data.date, data.time));
    const [playing, setPlaying] = useState(false);
    const audio = useRef<HTMLAudioElement | null>(null);
    const occasion = occasionOf(data.occasion);
    const { dayName, day } = useMemo(() => partsOf(data.date, data.time), [data.date, data.time]);
    const at = formatTime(data.time);
    const deadline = useMemo(() => {
        const when = asDate(data.date, data.time);
        if (!when) return '';
        const cut = new Date(when.getTime() - 7 * 86400000);
        return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long' }).format(cut);
    }, [data.date, data.time]);
    const left = daysLeft(data.date, data.time);
    const program = (data.program || '').split('·').map((part) => part.trim()).filter(Boolean);
    const phone = (data.phone || '').replace(/[^0-9]/g, '');

    useEffect(() => {
        if (!opened || !soundSrc) return;
        const element = audio.current;
        if (!element) return;
        element.volume = 0.5;
        const played = element.play();
        if (played && typeof played.catch === 'function') played.catch(() => setPlaying(false));
        else setPlaying(true);
    }, [opened, soundSrc]);

    useEffect(() => {
        if (!asDate(data.date, data.time)) return;
        const step = () => setTick(partsLeft(data.date, data.time));
        const id = window.setInterval(step, 1000);
        return () => window.clearInterval(id);
    }, [data.date, data.time]);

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
    };

    const monogram = (data.groom.trim()[0] || '') + ' · ' + (data.bride.trim()[0] || '');
    const stateLine = state === 'yes' ? 'سأحضر بكل سرور' : state === 'no' ? 'أعتذر عن الحضور' : 'غير متأكد بعد';
    const replyText = [
        name.trim() ? name.trim() : 'ضيف',
        stateLine,
        Number(count) > 0 ? 'وعدد المرافقين: ' + count : '',
        guestPhone.trim() ? 'رقم الهاتف: ' + guestPhone.trim() : '',
        note.trim() ? 'كلمة للعروسين: ' + note.trim() : '',
        '🤍 ' + data.groom + ' و' + data.bride,
    ].filter(Boolean).join('\n');
    const replyHref = phone ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent(replyText) : 'https://wa.me/?text=' + encodeURIComponent(replyText);

    if (!opened) {
        return <FileCard lang="ar" dir="rtl">
            <div className="fh fh-closed">
                <Stone />
                <div className="fh-env">
                    <span className="fh-env-rule" aria-hidden="true" />
                    <p className="fh-env-kicker">دعوة</p>
                    <h1 className="fh-env-names">
                        <span>{data.groom}</span>
                        <em>و</em>
                        <span>{data.bride}</span>
                    </h1>
                    <p className="fh-env-when">{dayName} {day}</p>
                    <button type="button" className="fh-seal" onClick={() => setOpened(true)} aria-label="افتح الدعوة">
                        <WaxSeal groom={data.groom} bride={data.bride} />
                    </button>
                    <p className="fh-env-hint">اضغط على الختم لتفتح الدعوة</p>
                </div>
            </div>
        </FileCard>;
    }

    return <FileCard lang="ar" dir="rtl">
        <div className="fh">
            {soundSrc ? <audio ref={audio} src={soundSrc} loop preload="none" /> : null}
            <section className="fh-hero">
                <SunsetArt />
                {soundSrc ? <button type="button" className="fh-music" onClick={toggle} aria-pressed={playing}>
                    {playing ? '♪ الموسيقى شغالة' : '♪ شغّل الموسيقى'}
                </button> : null}
            </section>

            <div className="fh-plate">
                <span className="fh-plate-seal" aria-hidden="true"><WaxSeal groom={data.groom} bride={data.bride} /></span>
                <p className="fh-bismillah">بسم الله الرحمن الرحيم</p>
                <h1 className="fh-names">
                    <span>{data.groom}</span>
                    <em aria-hidden="true">❦</em>
                    <span>{data.bride}</span>
                </h1>
                <p className="fh-occasion">{occasion.name}</p>
                <p className="fh-hero-when"><span>{dayName}، {day}</span>{at ? <span>{at}</span> : null}</p>
            </div>

            <section className="fh-verse">
                <p className="fh-verse-text">﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾</p>
                <p className="fh-verse-ref">سورة الروم ٢١</p>
                <span className="fh-mono" aria-hidden="true">{monogram}</span>
            </section>

            <div className="fh-tiles">
                <div className="fh-tile"><span>اليوم</span><b>{dayName}</b></div>
                <div className="fh-tile"><span>التاريخ</span><b>{day}</b></div>
                <div className="fh-tile"><span>الوقت</span><b>{at || '—'}</b></div>
            </div>

            <section className="fh-save">
                <p className="fh-kicker">احفظوا الموعد</p>
                <div className="fh-clock">
                    <div className="fh-clock-unit"><b>{left ? two(tick.d) : '٠'}</b><span>يوم</span></div>
                    <div className="fh-clock-unit"><b>{left ? two(tick.h) : '٠'}</b><span>ساعة</span></div>
                    <div className="fh-clock-unit"><b>{left ? two(tick.m) : '٠'}</b><span>دقيقة</span></div>
                    <div className="fh-clock-unit"><b>{left ? two(tick.s) : '٠'}</b><span>ثانية</span></div>
                </div>
                {left !== null && left < 0 ? <p className="fh-count-note">الفرح عدّى، وربنا يسعدهم.</p> : null}
            </section>

            <section className="fh-venue">
                <HallArt />
                <div className="fh-venue-body">
                    <p className="fh-kicker">المكان</p>
                    <p className="fh-venue-name">{data.venue}</p>
                    <ButtonLink href={mapUrl(data.venue)}>الوصول للقاعة</ButtonLink>
                </div>
            </section>

            {program.length > 0 ? <section className="fh-program">
                <p className="fh-kicker">البرنامج</p>
                <ul className="fh-program-list">
                    {program.map((item) => {
                        const match = item.match(/^([\u0660-\u0669\d]{1,2}[:.][\u0660-\u0669\d]{2})\s*(.*)$/);
                        const body = match ? match[2] : item;
                        const cut = body.indexOf(':');
                        const title = cut > 0 ? body.slice(0, cut).trim() : body.trim();
                        const note = cut > 0 ? body.slice(cut + 1).trim() : '';
                        return <li key={item}>
                            {match ? <span className="fh-time">{match[1]}</span> : null}
                            <span className="fh-program-text">
                                <span className="fh-program-name">{title}</span>
                                {note ? <span className="fh-program-note">{note}</span> : null}
                            </span>
                        </li>;
                    })}
                </ul>
            </section> : null}

            <section className="fh-rsvp">
                <p className="fh-kicker">تأكيد الحضور</p>
                <h2 className="fh-rsvp-title">هتنوّرونا؟</h2>
                {deadline ? <p className="fh-rsvp-note">يسعدنا تأكيد حضوركم قبل {deadline}</p> : null}
                <label className="fh-field">
                    <span>الاسم</span>
                    <input value={name} onChange={(event) => setName(event.target.value)} placeholder="اكتب اسمك" inputMode="text" />
                </label>
                <label className="fh-field">
                    <span>رقم الهاتف</span>
                    <input value={guestPhone} onChange={(event) => setGuestPhone(event.target.value)} placeholder="01xxxxxxxxx" inputMode="tel" />
                </label>
                <div className="fh-field">
                    <span>حالة الحضور</span>
                    <div className="fh-states">
                        {[['yes', 'سأحضر بكل سرور'], ['no', 'أعتذر عن الحضور'], ['maybe', 'غير متأكد بعد']].map(([id, label]) => <button
                            key={id}
                            type="button"
                            className="fh-state"
                            data-active={state === id ? 'true' : 'false'}
                            aria-pressed={state === id}
                            onClick={() => setState(id)}
                        >{label}</button>)}
                    </div>
                </div>
                <label className="fh-field">
                    <span>عدد المرافقين</span>
                    <select value={count} onChange={(event) => setCount(event.target.value)}>
                        {['0', '1', '2', '3', '4', '5'].map((value) => <option key={value} value={value}>{ar(value)}</option>)}
                    </select>
                </label>
                <label className="fh-field">
                    <span>كلمة للعروسين</span>
                    <input value={note} onChange={(event) => setNote(event.target.value)} placeholder="اختياري" inputMode="text" />
                </label>
                <div className="fh-rsvp-actions">
                    <ButtonLink href={replyHref}>إرسال التأكيد</ButtonLink>
                </div>
                <Caption>الرد بيوصل على واتساب العروسين على طول، ومعاه اسمك وعدد المرافقين.</Caption>
            </section>

            <section className="fh-close">
                <Floral />
                <p className="fh-close-host">{data.host}</p>
                <p className="fh-close-line">{data.line}</p>
                <p className="fh-close-welcome">أهلاً وسهلاً</p>
            </section>

            <p className="fh-foot">دعوة إلكترونية على لينك واحد. مفيش تطبيق ومفيش تسجيل.</p>
        </div>
    </FileCard>;
}
