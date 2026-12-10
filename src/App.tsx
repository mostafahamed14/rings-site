import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ButtonLink, Callout, Caption, ChoiceRow, Closing, CopyButton, FileButton, FileCard, Group, Header, Heading, Paragraph, TextField, TextLink } from './ui';
import {
    DEFAULT_INVITATION,
    OCCASIONS,
    SOUNDS,
    STYLES,
    STUDIO_URL,
    daysLeft,
    formatTime,
    mapUrl,
    occasionOf,
    shareText,
    toArabicDigits,
    waUrl,
    type Invitation,
    type OccasionId,
    type SoundId,
    type StyleId,
} from './data';
import { InvitationCard } from './invitation';
import { GuestInvitation, decodeGuest, encodeGuest } from './guest';
import { RingsLanding } from './rings';
import { InvitationSite } from './site';
import { Preview } from './preview';
import { DesignPage } from './designpage';
import { Studio } from './studio';
import { SITE_THEMES } from './themes';
import zaffaSrc from './sounds/zaffa.mp3';
import oudSrc from './sounds/oud.mp3';
import musicboxSrc from './sounds/musicbox.mp3';

const SOUND_SRC: Record<SoundId, string> = { zaffa: zaffaSrc, oud: oudSrc, musicbox: musicboxSrc };

/** The kit's controls hand back either a value or an event; accept both. */
const asValue = (value: unknown): string =>
    typeof value === 'string' ? value : ((value as { target?: { value?: string } })?.target?.value ?? '');

function guestPayloadFromUrl() {
    try {
        const search = new URLSearchParams(window.location.search);
        const direct = decodeGuest(search.get('d'));
        if (direct) return direct;
        const raw = decodeURIComponent(window.location.hash.replace(/^#/, ''));
        const mark = raw.indexOf('?');
        if (mark < 0) return null;
        return decodeGuest(new URLSearchParams(raw.slice(mark + 1)).get('d'));
    } catch {
        return null;
    }
}

function Countdown({ date, time }: { date: string; time: string }) {
    const [left, setLeft] = useState(() => daysLeft(date, time));

    useEffect(() => {
        setLeft(daysLeft(date, time));
        const id = window.setInterval(() => setLeft(daysLeft(date, time)), 60000);
        return () => window.clearInterval(id);
    }, [date, time]);

    if (left === null) return null;
    if (left < 0) return <p className="inv-count">الفرح عدّى، وربنا يسعدهم.</p>;
    if (left === 0) return <p className="inv-count">الفرح النهاردة.</p>;
    return <p className="inv-count">فاضل <bdi>{toArabicDigits(String(left))}</bdi> يوم على الفرح.</p>;
}

function Ornament() {
    return <div className="inv-rule" aria-hidden="true">
        <span className="inv-rule-line" />
        <span className="inv-rule-mark" />
        <span className="inv-rule-line" />
    </div>;
}

function readView(): 'landing' | 'studio' | 'invite' | 'preview' | 'design' {
    if (typeof window === 'undefined') return 'landing';
    const hash = window.location.hash.replace(/^#/, '');
    if (/^d\//.test(hash)) return 'design';
    if (hash.startsWith('preview')) return 'preview';
    if (hash === 'invite') return 'invite';
    return hash === 'studio' || /\/studio\/?$/.test(window.location.pathname) ? 'studio' : 'landing';
}

function readDesign(): string {
    if (typeof window === 'undefined') return 'gold';
    const hash = window.location.hash.replace(/^#/, '');
    const design = hash.match(/^d\/([a-z_-]+)/i);
    if (design && design[1]) return design[1];
    const match = hash.match(/^preview\/?([a-z-]*)/i);
    if (match && match[1]) return match[1];
    return new URLSearchParams(window.location.search).get('t') || 'gold';
}

export function App() {
    const [invitation, setInvitation] = useState<Invitation>(DEFAULT_INVITATION);
    const [style, setStyle] = useState<StyleId>('farha');
    const [sound, setSound] = useState<SoundId>('zaffa');
    const [playing, setPlaying] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [gen, setGen] = useState(0);
    const [view, setView] = useState<'landing' | 'studio' | 'invite' | 'preview' | 'design'>(readView);
    const [design, setDesign] = useState<string>(readDesign);
    useEffect(() => {
        const onHash = () => { setView(readView()); setDesign(readDesign()); };
        window.addEventListener('hashchange', onHash);
        return () => window.removeEventListener('hashchange', onHash);
    }, []);
    const [opened, setOpened] = useState(false);
    const [phone, setPhone] = useState('');
    const [program, setProgram] = useState('٧:٣٠ استقبال الضيوف · ٨:٠٠ الزفة · ٩:٠٠ العشاء');
    const audio = useRef<HTMLAudioElement | null>(null);
    const wantPlay = useRef(false);

    useEffect(() => {
        const element = audio.current;
        if (!element || !mounted) return;
        element.setAttribute('src', SOUND_SRC[sound]);
    }, [mounted, sound, gen]);

    const startPlayback = () => {
        const element = audio.current;
        if (!element) return;
        const attempt = element.play();
        if (!attempt) return;
        attempt
            .then(() => {
                setPlaying(true);
                setLoading(false);
            })
            .catch(() => {
                setPlaying(false);
                setLoading(false);
            });
    };

    const toggleSound = () => {
        if (playing) {
            wantPlay.current = false;
            audio.current?.pause();
            setPlaying(false);
            return;
        }
        wantPlay.current = true;
        if (!mounted) {
            setLoading(true);
            setMounted(true);
            return;
        }
        setLoading(true);
        startPlayback();
    };

    const pickSound = (value: unknown) => {
        const id = asValue(value) as SoundId;
        setSound(id);
        if (!mounted) return;
        wantPlay.current = true;
        setLoading(true);
        setPlaying(false);
        setGen((current) => current + 1);
    };

    const update = (key: keyof Invitation) => (value: unknown) => {
        const next = asValue(value);
        setInvitation((current) => ({ ...current, [key]: next }));
        setOpened(true);
    };

    const text = useMemo(() => shareText(invitation), [invitation]);
    const styleInfo = STYLES.find((item) => item.id === style) ?? STYLES[0];
    const guestLink = useMemo(
        () => STUDIO_URL + '?d=' + encodeGuest({ ...invitation, style, phone, program, sound }),
        [invitation, style, phone, program, sound],
    );
    const guestShare = useMemo(
        () => waUrl('دعوة فرح ' + invitation.groom + ' و' + invitation.bride + '\n' + guestLink),
        [guestLink, invitation.groom, invitation.bride],
    );

    const guest = useMemo(() => guestPayloadFromUrl(), []);
    if (view === 'design') return <DesignPage slug={design} onBack={() => { window.location.hash = ''; }} />;
    if (view === 'preview') return <Preview design={design} />;

    if (guest) return <GuestInvitation data={guest} />;

    if (view === 'invite') {
        // The flagship template, opened the way a guest opens it. ?t=<style>
        // opens any of the other themes through the same envelope cover.
        const wanted = design;
        const theme = SITE_THEMES[wanted] || SITE_THEMES.gold;
        const demo = {
            ...DEFAULT_INVITATION,
            style: theme.id as StyleId,
            phone: '',
            program: '٧:٣٠ استقبال الضيوف · ٨:٠٠ الزفة · ٩:٠٠ العشاء',
            sound: 'oud' as SoundId,
            story: [
                { title: 'أول مرة', text: 'اتقابلنا في فرح صحابنا، وقعدنا نتكلم لحد ما الفرح خلص.' },
                { title: 'أول مرة اتكلمنا', text: 'كلمتها تاني يوم، وفضلنا نتكلم كل يوم بعدها.' },
                { title: 'الطلب', text: 'طلبتها في بيت أهلها وسط العيلة، وقالت أيوة.' },
            ],
            faq: [
                { q: 'أقدر أجيب أطفالي؟', a: 'أكيد، في مكان مخصص للأطفال وفي هدايا ليهم.' },
                { q: 'اللبس المطلوب إيه؟', a: 'لبس سواريه خفيف، والألوان الهادیة أحسن.' },
                { q: 'في باركينج؟', a: 'في باركينج تابع للقاعة، والركن مجاني للضيوف.' },
            ],
            questions: [
                { label: 'هتيجي معاك كام فرد؟', placeholder: 'اكتب العدد' },
                { label: 'في حد عنده حساسية من الأكل؟', placeholder: 'اختياري' },
            ],
        };
        return <InvitationSite data={demo} soundSrc={SOUND_SRC.oud} theme={theme} />;
    }

    if (view === 'landing') return <RingsLanding />;

    return <Studio />;
}
