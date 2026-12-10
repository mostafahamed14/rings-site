import React, { useEffect, useState } from 'react';
import { ButtonLink, Caption, Closing, FileCard, Group, Row, Rows, TextLink } from './ui';
import { FarhaGuest } from './farha';
import { InvitationSite } from './site';
import { SITE_THEMES } from './themes';
import { DirectionInvite, isDirection } from './directions';
import { ModelInvite, isModel } from './models';
import zaffaSrc from './sounds/zaffa.mp3';
import oudSrc from './sounds/oud.mp3';
import musicboxSrc from './sounds/musicbox.mp3';
import { daysLeft, formatDate, formatTime, mapUrl, occasionOf, toArabicDigits, waUrl, type Invitation, type StyleId } from './data';

export type GuestData = Invitation & { style: StyleId; phone: string; program: string; sound?: 'zaffa' | 'oud' | 'musicbox' };

const SOUND_SRC: Record<string, string> = { zaffa: zaffaSrc, oud: oudSrc, musicbox: musicboxSrc };

export function encodeGuest(data: GuestData): string {
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    let binary = '';
    bytes.forEach((byte) => {
        binary += String.fromCharCode(byte);
    });
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeGuest(value: string | null): GuestData | null {
    if (!value) return null;
    try {
        const base = value.replace(/-/g, '+').replace(/_/g, '/');
        const binary = atob(base + '==='.slice((base.length + 3) % 4));
        const bytes = new Uint8Array(binary.length);
        for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
        const parsed = JSON.parse(new TextDecoder().decode(bytes));
        if (!parsed || typeof parsed.groom !== 'string' || typeof parsed.bride !== 'string') return null;
        return parsed as GuestData;
    } catch {
        return null;
    }
}

function useCountdown(date: string, time: string) {
    const [left, setLeft] = useState(() => daysLeft(date, time));
    useEffect(() => {
        setLeft(daysLeft(date, time));
        const id = window.setInterval(() => setLeft(daysLeft(date, time)), 60000);
        return () => window.clearInterval(id);
    }, [date, time]);
    return left;
}

function Art() {
    return <svg className="guest-art" viewBox="0 0 260 150" aria-hidden="true" focusable="false">
        <g fill="currentColor">
            <path d="M156 13c-16 0-27 10-27 25 0 8 1 14 3 20l-6 68h60l-6-68c2-6 3-12 3-20 0-15-11-25-27-25z" fillOpacity="0.13" />
            <circle cx="104" cy="28" r="10.5" />
            <path d="M104 42c-8 0-14 3-16 8-1 3-2 8-2 12v20c0 2 1 3 3 3h30c2 0 3-1 3-3V62c0-4-1-9-2-12-2-5-8-8-16-8z" />
            <path d="M90 85l-1 41h9l1-41z" />
            <path d="M118 85l1 41h-9l-1-41z" />
            <circle cx="156" cy="26" r="10" />
            <path d="M156 38c-8 0-13 5-14 13l-8 75h44l-8-75c-1-8-6-13-14-13z" />
        </g>
        <line x1="62" y1="126" x2="198" y2="126" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
    </svg>;
}

export function GuestInvitation({ data }: { data: GuestData }) {
    const soundSrc = SOUND_SRC[data.sound || 'oud'];
    // Every design is built on the shared page, so a shared guest link opens
    // exactly what the gallery tile shows, with no owner controls: the edit bar
    // only renders where onCustomize is passed, which is the owner preview and
    // never this route. The older builds stay reachable only for a style that
    // has no theme at all, so an old link can never dead-end.
    const theme = SITE_THEMES[data.style];
    if (theme) return <InvitationSite data={data} soundSrc={soundSrc} theme={theme} />;
    if (isModel(data.style)) return <ModelInvite id={data.style} data={data} soundSrc={soundSrc} />;
    if (isDirection(data.style)) return <DirectionInvite id={data.style} data={data} soundSrc={soundSrc} />;
    if (data.style === 'farha') return <FarhaGuest data={data} soundSrc={soundSrc} />;
    return <InvitationSite data={data} soundSrc={soundSrc} theme={SITE_THEMES.gold} />;
}

function LegacyGuest({ data }: { data: GuestData }) {
    if (data.style === 'farha') return <FarhaGuest data={data} soundSrc={SOUND_SRC[data.sound || 'oud']} />;
    const occasion = occasionOf(data.occasion);
    const left = useCountdown(data.date, data.time);
    const when = formatDate(data.date, data.time);
    const at = formatTime(data.time);
    const program = (data.program || '').split('·').map((part) => part.trim()).filter(Boolean);
    const phone = (data.phone || '').replace(/[^0-9]/g, '');
    const rsvp = phone ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent('هحضر إن شاء الله 🤍 ' + data.groom + ' و' + data.bride) : '';
    const wish = phone ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent('مبروك يا ' + data.groom + ' 🤍') : '';

    return <FileCard lang="ar" dir="rtl">
        <div className={'guest guest-' + data.style}>
            <section className="guest-hero">
                <span className="guest-ornament" aria-hidden="true" />
                <p className="guest-bismillah">بسم الله الرحمن الرحيم</p>
                <h1 className="guest-names">
                    <span className="guest-name">{data.groom}</span>
                    <span className="guest-join" aria-hidden="true">❦</span>
                    <span className="guest-name">{data.bride}</span>
                </h1>
                <p className="guest-occasion">{occasion.name}</p>
                <p className="guest-when"><span>{when}</span>{at ? <span>{at}</span> : null}</p>
                {data.style === 'drawing' ? <Art /> : null}
                <p className="guest-scroll">انزل لتحت</p>
            </section>

            <section className="guest-band">
                <p className="guest-count">{left === null
                    ? 'الميعاد قريب'
                    : left < 0
                        ? 'الفرح عدّى، وربنا يسعدهم.'
                        : left === 0
                            ? 'الفرح النهاردة.'
                            : <>فاضل <bdi>{toArabicDigits(String(left))}</bdi> يوم على الفرح.</>}</p>
            </section>

            <Group label="الميعاد والمكان" heading>
                <Rows>
                    <Row name="اليوم" detail={when} />
                    {at ? <Row name="الساعة" detail={at} /> : null}
                    <Row name="المكان" detail={data.venue} />
                </Rows>
                <ButtonLink href={mapUrl(data.venue)}>افتح المكان على الخريطة</ButtonLink>
            </Group>

            {program.length > 0 ? <Group label="البرنامج" heading>
                <Rows>{program.map((item) => <Row key={item} name={item} />)}</Rows>
            </Group> : null}

            <Group label="كلمة العروسين" heading>
                <p className="guest-line">{data.line}</p>
                <p className="guest-host">{data.host}</p>
            </Group>

            {rsvp || wish ? <Group label="قول رأيك" heading>
                <div className="guest-actions">
                    {rsvp ? <ButtonLink href={rsvp}>هحضر إن شاء الله</ButtonLink> : null}
                    {wish ? <ButtonLink href={wish} variant="secondary">ابعت تهنئة</ButtonLink> : null}
                </div>
                <Caption>الرد بيوصل على واتساب العروسين على طول.</Caption>
            </Group> : null}

            <Group label="الدعوة" heading>
                <p className="guest-verse">﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾</p>
            </Group>

            <Closing>دعوة إلكترونية على لينك واحد. مفيش تطبيق ومفيش تسجيل.</Closing>
        </div>
    </FileCard>;
}
