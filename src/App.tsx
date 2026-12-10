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

function readView(): 'landing' | 'studio' | 'invite' | 'preview' {
    if (typeof window === 'undefined') return 'landing';
    const hash = window.location.hash.replace(/^#/, '');
    if (hash.startsWith('preview')) return 'preview';
    if (hash === 'invite') return 'invite';
    return hash === 'studio' || /\/studio\/?$/.test(window.location.pathname) ? 'studio' : 'landing';
}

function readDesign(): string {
    if (typeof window === 'undefined') return 'gold';
    const hash = window.location.hash.replace(/^#/, '');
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
    const [view, setView] = useState<'landing' | 'studio' | 'invite' | 'preview'>(readView);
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
        return <InvitationSite data={demo} soundSrc={SOUND_SRC.oud} theme={theme} gate="envelope" />;
    }

    if (view === 'landing') return <RingsLanding />;

    return <FileCard lang="ar" dir="rtl">
        <Header
            title="دعوة فرح على ذوقك"
            fact="٥ ستايلات · ٣ ألحان · واتساب"
            intro="اكتب الاسمين والميعاد والمكان، وشوف الدعوة بتتغير وانت بتكتب. اختار النمط واللحن، وبعدين ابعت الدعوة على واتساب."
        />
        <Ornament />
        <Group label="الدعوة" heading>
            <div className="inv-layout">
                <div className="inv-preview">
                    <div className="inv-showcase">
                        <div className="inv-stage" data-open={opened ? 'true' : 'false'}>
                            <div className="inv-reveal" aria-hidden={opened ? undefined : true}>
                                <InvitationCard invitation={invitation} style={style} />
                            </div>
                            <button
                                type="button"
                                className="inv-envelope"
                                onClick={() => setOpened(true)}
                                aria-expanded={opened}
                                aria-hidden={opened ? true : undefined}
                                tabIndex={opened ? -1 : 0}
                            >
                                <span className="inv-env-flap" aria-hidden="true" />
                                <span className="inv-env-body" aria-hidden="true" />
                                <span className="inv-env-seal" aria-hidden="true"><i /></span>
                                <span className="inv-env-names">{invitation.groom} <em>و</em> {invitation.bride}</span>
                                <span className="inv-env-occasion">{occasionOf(invitation.occasion).name}</span>
                                <span className="inv-env-hint">دوس على الظرف</span>
                            </button>
                        </div>
                    </div>
                    <div className="inv-under">
                        {opened
                            ? <button type="button" className="inv-replay" onClick={() => setOpened(false)}>اقفل الدعوة تاني</button>
                            : null}
                        <Countdown date={invitation.date} time={invitation.time} />
                        <TextLink href={mapUrl(invitation.venue)}>المكان على الخريطة</TextLink>
                    </div>
                    <div className="inv-styles">
                        {STYLES.map((item) => <button
                            key={item.id}
                            type="button"
                            className="inv-tile"
                            data-active={item.id === style ? 'true' : 'false'}
                            aria-pressed={item.id === style}
                            aria-label={item.name}
                            onClick={() => setStyle(item.id)}
                        >
                            <span className="inv-tile-thumb" aria-hidden="true">
                                <span className="inv-tile-scale">
                                    <InvitationCard invitation={invitation} style={item.id} compact />
                                </span>
                            </span>
                            <span className="inv-tile-name">{item.name}</span>
                        </button>)}
                    </div>
                    <p className="inv-style-note">{styleInfo.note}</p>
                </div>
                <div className="inv-form">
                    <Heading sub="أي حاجة تكتبها بتظهر في الدعوة على طول">بيانات الدعوة</Heading>
                    <TextField label="اسم العريس" value={invitation.groom} onChange={update('groom')} />
                    <TextField label="اسم العروسة" value={invitation.bride} onChange={update('bride')} />
                    <ChoiceRow
                        label="المناسبة"
                        options={OCCASIONS.map((item) => ({ value: item.id, label: item.name }))}
                        value={invitation.occasion}
                        onChange={(value) => update('occasion')(value as OccasionId)}
                    />
                    <div className="inv-pair">
                        <label className="inv-field">
                            <span className="inv-field-label">تاريخ الفرح</span>
                            <input type="date" value={invitation.date} onChange={(event) => update('date')(event.target.value)} />
                        </label>
                        <label className="inv-field">
                            <span className="inv-field-label">الساعة</span>
                            <input type="time" value={invitation.time} onChange={(event) => update('time')(event.target.value)} />
                        </label>
                    </div>
                    <TextField label="المكان" value={invitation.venue} onChange={update('venue')} />
                    <TextField label="سطر أهل العروسين" value={invitation.host} onChange={update('host')} />
                    <TextField label="الجملة الأخيرة" value={invitation.line} onChange={update('line')} />
                    <TextField label="البرنامج (افصل بينهم بـ ·)" value={program} onChange={(value) => setProgram(asValue(value))} />
                    <TextField label="رقم واتساب للرد على الضيوف" value={phone} onChange={(value) => setPhone(asValue(value))} />
                    <Caption>{formatTime(invitation.time) ? 'الساعة بتتكتب في الدعوة بالأرقام العربية: ' + formatTime(invitation.time) : 'اختار الساعة تظهر في الدعوة.'}</Caption>
                </div>
            </div>
        </Group>
        <Group label="الموسيقى" heading>
            <ChoiceRow
                label="اللحن"
                options={SOUNDS.map((item) => ({ value: item.id, label: item.name }))}
                value={sound}
                onChange={pickSound}
            />
            <div className="inv-sound-foot">
                <FileButton variant="secondary" onClick={toggleSound}>
                    {playing ? 'اقفل الصوت' : loading ? 'بيحمّل اللحن…' : 'شغّل اللحن'}
                </FileButton>
                <Caption>{playing ? 'اللحن شغال دلوقتي.' : loading ? 'بنحمّل اللحن، ثانية واحدة.' : 'مفيش صوت بيشتغل لوحده.'}</Caption>
            </div>
            <Caption>زفة: طبلة ومزمار · عود: مقام حجاز هادي · صندوق موسيقى: نغمة رقيقة</Caption>
            {mounted
                ? <audio
                    ref={audio}
                    loop
                    preload="auto"
                    onCanPlay={() => {
                        if (wantPlay.current) startPlayback();
                    }}
                />
                : null}
        </Group>
        <Group label="ابعت الدعوة" heading>
            <Paragraph>لينك واحد للضيوف: يفتحوه ويلاقوا الاسمين والميعاد والمكان والبرنامج، ويقدروا يردوا عليك على واتساب. اللينك بيتبني من اللي كتبته فوق، وبيتغير كل ما تعدّل حاجة.</Paragraph>
            <div className="inv-share">
                <ButtonLink href={guestShare}>ابعت لينك الدعوة على واتساب</ButtonLink>
                <CopyButton text={guestLink} label="انسخ لينك الضيوف" />
                <CopyButton text={text} label="انسخ النص لوحده" />
            </div>
        </Group>
        <Closing>الدعوة بتتظبط على الموبايل الأول. مفيش حاجة بتتبعت من الصفحة دي لوحدها.</Closing>
    </FileCard>;
}
