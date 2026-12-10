import React, { useEffect, useRef, useState } from 'react';
import { FileCard } from './ui';
import { formatDate, formatTime, mapUrl, occasionOf } from './data';
import type { GuestData } from './guest';
import burgundy from './photos/burgundy-hero.jpg';
import andalus from './photos/andalus-hero.jpg';
import gold from './photos/gold-hero.jpg';
import farha from './photos/farha-hero.jpg';
import emerald from './photos/emerald-hero.jpg';
import blush from './photos/blush-hero.jpg';

type Props = { data: GuestData; soundSrc?: string };

function rsvpFor(data: GuestData) {
    const phone = (data.phone || '').replace(/[^0-9]/g, '');
    return phone ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent('هحضر إن شاء الله 🤍 ' + data.groom + ' و' + data.bride) : '';
}

function programFor(data: GuestData) {
    return (data.program || '').split('·').map((part) => part.trim()).filter(Boolean);
}

/* ═══════════════ 1. STORIES: full-bleed panels, tap to move ═══════════════ */
export function StoryInvite({ data, soundSrc }: Props) {
    const occasion = occasionOf(data.occasion);
    const when = formatDate(data.date, data.time);
    const at = formatTime(data.time);
    const rsvp = rsvpFor(data);
    const items = programFor(data);
    const panels: { img: string; kicker: string; head: string; sub: string; list?: string[]; close?: boolean }[] = [
        { img: burgundy, kicker: occasion.name, head: data.groom + ' و' + data.bride, sub: 'دوس على يمين الشاشة' },
        { img: andalus, kicker: 'الدعوة', head: occasion.lead, sub: data.line },
        { img: gold, kicker: 'الميعاد', head: when, sub: at + ' · ' + data.venue },
    ];
    if (items.length) panels.push({ img: farha, kicker: 'البرنامج', head: '', sub: '', list: items });
    panels.push({ img: emerald, kicker: 'وآخر حاجة', head: 'مستنيينك', sub: data.host, close: true });

    const [index, setIndex] = useState(0);
    const [way, setWay] = useState(1);
    const startX = useRef<number | null>(null);
    const audio = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const kick = () => {
        const node = audio.current;
        if (!node || playing || window.localStorage.getItem('inv-mute') === '1') return;
        node.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };
    const toggleSound = () => {
        const node = audio.current;
        if (!node) return;
        if (playing) {
            node.pause();
            setPlaying(false);
            window.localStorage.setItem('inv-mute', '1');
        } else {
            node.play().then(() => { setPlaying(true); window.localStorage.setItem('inv-mute', '0'); }).catch(() => setPlaying(false));
        }
    };
    const move = (step: number) => {
        kick();
        setIndex((value) => {
            const next = Math.min(panels.length - 1, Math.max(0, value + step));
            setWay(next >= value ? 1 : -1);
            return next;
        });
    };
    const panel = panels[index];

    return <FileCard lang="ar" dir="rtl">
        <div className="md-story" dir="rtl"
            onTouchStart={(event) => { startX.current = event.touches[0].clientX; }}
            onTouchEnd={(event) => {
                if (startX.current === null) return;
                const dx = event.changedTouches[0].clientX - startX.current;
                if (Math.abs(dx) > 44) move(dx < 0 ? 1 : -1);
                startX.current = null;
            }}>
            <div className="md-story-bars" aria-hidden="true">
                {panels.map((_, i) => <span key={i} className={i < index ? 'is-done' : i === index ? 'is-now' : ''} />)}
            </div>
            <div className={'md-story-panel' + (way > 0 ? ' in-next' : ' in-prev')} key={index}>
                <img className="md-story-img" src={panel.img} alt="" />
                <div className="md-story-scrim" />
                <div className="md-story-words">
                    <p className="md-story-kicker">{panel.kicker}</p>
                    {panel.head ? <h1 className="md-story-head">{panel.head}</h1> : null}
                    {panel.sub ? <p className="md-story-sub">{panel.sub}</p> : null}
                    {panel.list ? <ol className="md-story-list">
                        {panel.list.map((item) => <li key={item}>{item}</li>)}
                    </ol> : null}
                    {panel.close ? <div className="md-story-cta">
                        {rsvp ? <a className="md-story-btn" href={rsvp} target="_blank" rel="noreferrer">هحضر</a> : null}
                        <a className="md-story-link" href={mapUrl(data.venue)} target="_blank" rel="noreferrer">مكان القاعة</a>
                    </div> : null}
                </div>
            </div>
            <button type="button" className="md-story-zone is-prev" aria-label="اللي فات" onClick={() => move(-1)} disabled={index === 0} />
            <button type="button" className="md-story-zone is-next" aria-label="التالي" onClick={() => move(1)} disabled={index === panels.length - 1} />
            <p className="md-story-count">{index + 1} / {panels.length}</p>
            {soundSrc ? <audio ref={audio} src={soundSrc} loop preload="auto" /> : null}
            {soundSrc ? <button type="button" className="md-audio is-story" onClick={toggleSound} aria-pressed={playing}>{playing ? '♪' : '♪̶'}</button> : null}
        </div>
    </FileCard>;
}

/* ═══════════════ 2. FILM: kinetic type, shots cut like montage ═══════════════ */
export function FilmInvite({ data, soundSrc }: Props) {
    const occasion = occasionOf(data.occasion);
    const when = formatDate(data.date, data.time);
    const at = formatTime(data.time);
    const rsvp = rsvpFor(data);
    const [shot, setShot] = useState(0);
    const [paused, setPaused] = useState(false);
    const audio = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const kick = () => {
        const node = audio.current;
        if (!node || playing || window.localStorage.getItem('inv-mute') === '1') return;
        node.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };
    const toggleSound = (event: React.MouseEvent) => {
        event.stopPropagation();
        const node = audio.current;
        if (!node) return;
        if (playing) {
            node.pause();
            setPlaying(false);
            window.localStorage.setItem('inv-mute', '1');
        } else {
            node.play().then(() => { setPlaying(true); window.localStorage.setItem('inv-mute', '0'); }).catch(() => setPlaying(false));
        }
    };
    const total = 4;

    useEffect(() => {
        if (paused) return;
        const id = window.setInterval(() => setShot((value) => (value + 1) % total), 3000);
        return () => window.clearInterval(id);
    }, [paused]);

    return <FileCard lang="ar" dir="rtl">
        <div className={'md-film' + (paused ? ' is-paused' : '')} dir="rtl" onClick={() => { kick(); setPaused((value) => !value); }}>
            {soundSrc ? <audio ref={audio} src={soundSrc} loop preload="auto" /> : null}
            {soundSrc ? <button type="button" className="md-audio is-film" onClick={toggleSound} aria-pressed={playing}>{playing ? '♪' : '♪̶'}</button> : null}
            <div className="md-film-grain" aria-hidden="true" />
            {shot === 0 ? <section className="md-film-shot" key="names">
                <p className="md-film-role">{occasion.name}</p>
                <h1 className="md-film-name"><span>{data.groom}</span></h1>
                <h1 className="md-film-name is-two"><span>{data.bride}</span></h1>
                <p className="md-film-rule" />
            </section> : null}
            {shot === 1 ? <section className="md-film-shot is-date" key="date">
                <p className="md-film-role">الميعاد</p>
                <p className="md-film-big">{when}</p>
                <p className="md-film-meta">{at}</p>
            </section> : null}
            {shot === 2 ? <section className="md-film-shot is-place" key="place">
                <p className="md-film-role">المكان</p>
                <p className="md-film-big is-small">{data.venue}</p>
                <p className="md-film-meta">{data.line}</p>
            </section> : null}
            {shot === 3 ? <section className="md-film-shot is-close" key="close">
                <p className="md-film-role">احجز مكانك</p>
                <p className="md-film-big is-small">وجودك هو الحكاية</p>
                {rsvp ? <a className="md-film-btn" href={rsvp} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>هحضر</a> : null}
                <a className="md-film-link" href={mapUrl(data.venue)} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>مكان القاعة</a>
            </section> : null}
            <div className="md-film-dots" aria-hidden="true">
                {Array.from({ length: total }).map((_, i) => <span key={i} className={i === shot ? 'is-now' : ''} />)}
            </div>
            <p className="md-film-hint">{paused ? 'دوس تكمل' : 'دوس توقف'}</p>
        </div>
    </FileCard>;
}

/* ═══════════════ 3. ENVELOPE: a real envelope on a table, card slides out ═══════════════ */
export function EnvelopeInvite({ data, soundSrc }: Props) {
    const occasion = occasionOf(data.occasion);
    const when = formatDate(data.date, data.time);
    const at = formatTime(data.time);
    const rsvp = rsvpFor(data);
    const items = programFor(data);
    const [step, setStep] = useState<'closed' | 'opening' | 'open'>('closed');
    const audio = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const kick = () => {
        const node = audio.current;
        if (!node || playing || window.localStorage.getItem('inv-mute') === '1') return;
        node.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };
    const toggleSound = () => {
        const node = audio.current;
        if (!node) return;
        if (playing) {
            node.pause();
            setPlaying(false);
            window.localStorage.setItem('inv-mute', '1');
        } else {
            node.play().then(() => { setPlaying(true); window.localStorage.setItem('inv-mute', '0'); }).catch(() => setPlaying(false));
        }
    };
    const open = () => {
        if (step !== 'closed') return;
        kick();
        setStep('opening');
        window.setTimeout(() => setStep('open'), 1250);
    };

    return <FileCard lang="ar" dir="rtl">
        <div className={'md-env' + (step === 'open' ? ' is-open' : step === 'opening' ? ' is-opening' : '')} dir="rtl">
            {soundSrc ? <audio ref={audio} src={soundSrc} loop preload="auto" /> : null}
            {soundSrc ? <button type="button" className="md-audio is-env" onClick={toggleSound} aria-pressed={playing}>{playing ? '♪' : '♪̶'}</button> : null}
            <div className="md-env-table" aria-hidden="true">
                <span className="md-env-shadow" />
            </div>
            <div className="md-env-wrap">
                <div className="md-env-body">
                    <div className="md-env-flap" />
                    <div className="md-env-pocket" />
                    <button type="button" className="md-env-seal" onClick={open} aria-label="افتح الظرف">
                        <span>{(data.groom.trim()[0] || '') + '·' + (data.bride.trim()[0] || '')}</span>
                    </button>
                    <p className="md-env-tap">دوس على الشمع</p>
                </div>
                <article className="md-env-card" onClick={() => step === 'closed' && open()}>
                    <p className="md-env-kicker">{occasion.name}</p>
                    <h1 className="md-env-names"><span>{data.groom}</span><em>و</em><span>{data.bride}</span></h1>
                    <p className="md-env-line">{occasion.lead}</p>
                    <div className="md-env-when">
                        <b>{when}</b>
                        <span>{at}</span>
                        <span>{data.venue}</span>
                    </div>
                    {items.length ? <ul className="md-env-program">{items.map((item) => <li key={item}>{item}</li>)}</ul> : null}
                    <div className="md-env-cta">
                        {rsvp ? <a className="md-env-btn" href={rsvp} target="_blank" rel="noreferrer">هحضر إن شاء الله</a> : null}
                        <a className="md-env-link" href={mapUrl(data.venue)} target="_blank" rel="noreferrer">مكان القاعة</a>
                    </div>
                    <p className="md-env-host">{data.host}</p>
                </article>
            </div>
        </div>
    </FileCard>;
}

export const MODEL_IDS = ['story', 'film', 'envelope'] as const;
export type ModelId = (typeof MODEL_IDS)[number];
export const isModel = (value: string): value is ModelId => (MODEL_IDS as readonly string[]).includes(value);

export function ModelInvite({ id, data, soundSrc }: { id: ModelId; data: GuestData; soundSrc?: string }) {
    if (id === 'story') return <StoryInvite data={data} soundSrc={soundSrc} />;
    if (id === 'film') return <FilmInvite data={data} soundSrc={soundSrc} />;
    return <EnvelopeInvite data={data} soundSrc={soundSrc} />;
}
