import React, { useEffect, useMemo, useState } from 'react';
import {
    DEFAULT_INVITATION,
    OCCASIONS,
    SOUNDS,
    STYLES,
    STUDIO_URL,
    shareText,
    waUrl,
    type FaqItem,
    type GuestQuestion,
    type Invitation,
    type OccasionId,
    type SoundId,
    type StoryBeat,
    type StyleId,
} from './data';
import { SITE_THEMES } from './themes';
import { encodeGuest, type GuestData } from './guest';
import { ChoiceRow, CopyButton, TextField } from './ui';
import { ATELIER_BY_ID } from './atelier';

/** Every design built on the shared page. Blush is retired from the gallery. */
const DESIGNS = STYLES.filter((item) => SITE_THEMES[item.id]);

const START_STORY: StoryBeat[] = [
    { title: 'أول مرة', text: 'اتقابلنا في فرح صحابنا، وقعدنا نتكلم لحد ما الفرح خلص.' },
    { title: 'أول مرة اتكلمنا', text: 'كلمتها تاني يوم، وفضلنا نتكلم كل يوم بعدها.' },
    { title: 'الطلب', text: 'طلبتها في بيت أهلها وسط العيلة، وقالت أيوة.' },
];
const START_FAQ: FaqItem[] = [
    { q: 'أقدر أجيب أطفالي؟', a: 'أكيد، في مكان مخصص للأطفال وفي هدايا ليهم.' },
    { q: 'اللبس المطلوب إيه؟', a: 'لبس سواريه خفيف، والألوان الهادیة أحسن.' },
];
const START_QUESTIONS: GuestQuestion[] = [
    { label: 'هتيجي معاك كام فرد؟', placeholder: 'اكتب العدد' },
];

function Block({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
    return <section className="st-block">
        <header className="st-block-head">
            <h2>{title}</h2>
            {note ? <p>{note}</p> : null}
        </header>
        <div className="st-block-body">{children}</div>
    </section>;
}

function RemoveButton({ onClick, label }: { onClick: () => void; label: string }) {
    return <button type="button" className="st-remove" onClick={onClick} aria-label={label}>×</button>;
}

export function Studio() {
    const [invitation, setInvitation] = useState<Invitation>({
        ...DEFAULT_INVITATION,
        story: START_STORY,
        faq: START_FAQ,
        questions: START_QUESTIONS,
    });
    const [style, setStyle] = useState<StyleId>('floral');
    const [sound, setSound] = useState<SoundId>('oud');
    const [phone, setPhone] = useState('');
    const [program, setProgram] = useState('٧:٣٠ استقبال الضيوف · ٨:٠٠ الزفة · ٩:٠٠ العشاء');
    const [preview, setPreview] = useState('');

    const set = (key: keyof Invitation) => (value: string) => setInvitation((current) => ({ ...current, [key]: value }));

    const data: GuestData = { ...invitation, style, phone, program, sound };
    const key = JSON.stringify(data);
    const payload = useMemo(() => encodeGuest(JSON.parse(key) as GuestData), [key]);

    // The phone shows the real guest page. It is debounced so typing a name does
    // not reload the frame on every keystroke.
    useEffect(() => {
        const id = window.setTimeout(() => setPreview('?d=' + payload + '&pv=1'), 700);
        return () => window.clearTimeout(id);
    }, [payload]);

    const guestLink = STUDIO_URL + '?d=' + payload;
    const design = STYLES.find((item) => item.id === style);

    const story = invitation.story || [];
    const faq = invitation.faq || [];
    const questions = invitation.questions || [];

    const setStory = (index: number, patch: Partial<StoryBeat>) => setInvitation((current) => ({
        ...current,
        story: (current.story || []).map((beat, at) => (at === index ? { ...beat, ...patch } : beat)),
    }));
    const setFaq = (index: number, patch: Partial<FaqItem>) => setInvitation((current) => ({
        ...current,
        faq: (current.faq || []).map((item, at) => (at === index ? { ...item, ...patch } : item)),
    }));
    const setQuestion = (index: number, patch: Partial<GuestQuestion>) => setInvitation((current) => ({
        ...current,
        questions: (current.questions || []).map((item, at) => (at === index ? { ...item, ...patch } : item)),
    }));

    return <div className="st" dir="rtl" lang="ar">
        <header className="st-head">
            <a className="st-back" href="#">→ التصاميم</a>
            <p className="st-kicker">شوبك انفيتيشن</p>
            <h1 className="st-h1">صمّم دعوتك</h1>
            <p className="st-sub">اكتب التفاصيل، اختار التصميم، وابعت لينك واحد على واتساب.</p>
        </header>

        <div className="st-body">
            <aside className="st-side">
                <div className="st-phone">
                    <span className="st-island" aria-hidden="true" />
                    {preview ? <iframe className="st-frame" title="معاينة الدعوة" src={preview} /> : null}
                </div>
                <p className="st-phone-note">{design ? design.name + ' · ' + design.note : ''}</p>

                <div className="st-share">
                    <p className="st-share-label">لينك الدعوة</p>
                    <input className="st-link" readOnly value={guestLink} onFocus={(event) => event.currentTarget.select()} />
                    <div className="st-share-row">
                        <a className="st-wa" href={waUrl('دعوة فرح ' + invitation.groom + ' و' + invitation.bride + '\n' + guestLink)} target="_blank" rel="noreferrer">ابعت على واتساب</a>
                    </div>
                    <div className="st-share-row">
                        <CopyButton text={guestLink} label="انسخ اللينك" />
                        <CopyButton text={shareText(invitation)} label="انسخ النص" />
                    </div>
                    <p className="st-share-note">اللينك بيتغيّر كل ما تعدّل حاجة، فابعت آخر نسخة.</p>
                </div>
            </aside>

            <div className="st-col">
                <Block title="التصميم" note="كل تصميم صفحة كاملة بنفس الترتيب، والفرق في الشكل والحركة.">
                    <div className="st-tiles">
                        {DESIGNS.map((item) => {
                            const theme = SITE_THEMES[item.id];
                            return <button
                                key={item.id} type="button" className="st-tile"
                                data-active={item.id === style ? 'true' : 'false'}
                                aria-pressed={item.id === style}
                                onClick={() => setStyle(item.id)}
                            >
                                <span className="st-thumb">
                                    {ATELIER_BY_ID[item.id]?.art || theme.hero ? <img src={ATELIER_BY_ID[item.id]?.art || theme.hero} alt="" loading="lazy" decoding="async" /> : <i>{invitation.groom.split(' ')[0]}</i>}
                                    {item.id === 'envelope' ? <span className="site-env-stack" aria-hidden="true">
                                        <span className="site-env-note" />
                                        <span className="site-env-pocket" />
                                        <span className="site-env-flap" />
                                    </span> : null}
                                </span>
                                <span className="st-tile-name">{item.name}</span>
                            </button>;
                        })}
                    </div>
                </Block>

                <Block title="الأسماء والمناسبة">
                    <TextField label="اسم العريس" value={invitation.groom} onChange={set('groom')} />
                    <TextField label="اسم العروسة" value={invitation.bride} onChange={set('bride')} />
                    <ChoiceRow
                        label="المناسبة"
                        options={OCCASIONS.map((item) => ({ value: item.id, label: item.name }))}
                        value={invitation.occasion}
                        onChange={(value) => set('occasion')(value as OccasionId)}
                    />
                </Block>

                <Block title="الميعاد والمكان">
                    <div className="st-pair">
                        <label className="ui-field">
                            <span className="ui-field-label">التاريخ</span>
                            <input type="date" value={invitation.date} onChange={(event) => set('date')(event.target.value)} />
                        </label>
                        <label className="ui-field">
                            <span className="ui-field-label">الساعة</span>
                            <input type="time" value={invitation.time} onChange={(event) => set('time')(event.target.value)} />
                        </label>
                    </div>
                    <TextField label="المكان" value={invitation.venue} onChange={set('venue')} />
                    <TextField label="سطر أهل العروسين" value={invitation.host} onChange={set('host')} />
                    <TextField label="الجملة الأخيرة" value={invitation.line} onChange={set('line')} />
                </Block>

                <Block title="البرنامج" note="افصل بين الفقرات بـ · والميعاد في أول كل فقرة.">
                    <TextField label="البرنامج" value={program} onChange={setProgram} />
                </Block>

                <Block title="حكايتكم" note="بتظهر كخط زمني. لو مسحتها كلها البلوك بيختفي.">
                    {story.map((beat, index) => <div className="st-row" key={index}>
                        <div className="st-row-fields">
                            <TextField label="العنوان" value={beat.title} onChange={(value) => setStory(index, { title: value })} />
                            <TextField label="السطر" value={beat.text} onChange={(value) => setStory(index, { text: value })} />
                        </div>
                        <RemoveButton label="امسح الخطوة" onClick={() => setInvitation((current) => ({ ...current, story: (current.story || []).filter((_, at) => at !== index) }))} />
                    </div>)}
                    <button type="button" className="st-add" onClick={() => setInvitation((current) => ({ ...current, story: [...(current.story || []), { title: '', text: '' }] }))}>+ زوّد خطوة</button>
                </Block>

                <Block title="أسئلة الضيوف" note="أسئلة بتجاوبها مرة واحدة، والضيف يقراها قبل ما يرد.">
                    {faq.map((item, index) => <div className="st-row" key={index}>
                        <div className="st-row-fields">
                            <TextField label="السؤال" value={item.q} onChange={(value) => setFaq(index, { q: value })} />
                            <TextField label="الإجابة" value={item.a} onChange={(value) => setFaq(index, { a: value })} />
                        </div>
                        <RemoveButton label="امسح السؤال" onClick={() => setInvitation((current) => ({ ...current, faq: (current.faq || []).filter((_, at) => at !== index) }))} />
                    </div>)}
                    <button type="button" className="st-add" onClick={() => setInvitation((current) => ({ ...current, faq: [...(current.faq || []), { q: '', a: '' }] }))}>+ زوّد سؤال</button>
                </Block>

                <Block title="أسئلة في الرد" note="سؤال إضافي بيتحط في تأكيد الحضور، وإجابته توصل على واتساب مع الرد.">
                    {questions.map((item, index) => <div className="st-row" key={index}>
                        <div className="st-row-fields">
                            <TextField label="السؤال" value={item.label} onChange={(value) => setQuestion(index, { label: value })} />
                            <TextField label="نص المساعدة" value={item.placeholder || ''} onChange={(value) => setQuestion(index, { placeholder: value })} />
                        </div>
                        <RemoveButton label="امسح السؤال" onClick={() => setInvitation((current) => ({ ...current, questions: (current.questions || []).filter((_, at) => at !== index) }))} />
                    </div>)}
                    <button type="button" className="st-add" onClick={() => setInvitation((current) => ({ ...current, questions: [...(current.questions || []), { label: '', placeholder: '' }] }))}>+ زوّد سؤال</button>
                </Block>

                <Block title="الرد والموسيقى">
                    <TextField label="رقم واتساب للرد على الضيوف" value={phone} onChange={setPhone} />
                    <ChoiceRow
                        label="اللحن"
                        options={SOUNDS.map((item) => ({ value: item.id, label: item.name }))}
                        value={sound}
                        onChange={(value) => setSound(value as SoundId)}
                    />
                    <p className="st-hint">الرد بيوصل على الرقم ده على واتساب، ومعاه اسم الضيف وعدد المرافقين وأي إجابة كتبها.</p>
                </Block>

                <p className="st-foot">الدعوة صفحة بتتفتح على لينك واحد. مفيش تحميل ومفيش تطبيق.</p>
            </div>
        </div>
    </div>;
}
