import React, { useEffect, useRef } from 'react';
import { DEFAULT_INVITATION, STYLES, shareText, type Invitation, type StyleId } from './data';
import { ATELIER_BY_ID, INVITE_PRICE } from './atelier';
import { DESIGNS as OWN_PAGE } from './designs';

/** A design with a page of its own opens that page; the rest open the shared renderer. */
const ownPage = (id: string) => {
    const found = ATELIER_BY_ID[id];
    if (!found) return null;
    const key = found.slug.replace(/-/g, '_');
    return OWN_PAGE[key] ? '#d/' + key : null;
};
import { HeroShow } from './hero';

import { InvitationCard } from './invitation';
import { SITE_THEMES } from './themes';
import markSrc from './brand/mark.png';
import { RING_LEFT, RING_RIGHT } from './brand/mark-paths';
import lockupDark from './brand/lockup-dark-a.png';
import farhaHero from './photos/farha-hero.jpg';
import farhaStone from './photos/farha-stone.jpg';

const WA = '201559403203';

type Icon = 'link' | 'pencil' | 'grid' | 'count' | 'pin' | 'note' | 'reply' | 'photo';

const FEATURES: { icon: Icon; title: string; body: string; soon?: boolean }[] = [
    { icon: 'link', title: 'لينك واحد على واتساب', body: 'الضيف يفتحه من غير تحميل ولا تطبيق.' },
    { icon: 'pencil', title: 'تعدّل براحتك', body: 'تغيّر أي حاجة قبل ما تبعت، واللينك يتبني من جديد.' },
    { icon: 'grid', title: '٢٣ تصميم', body: 'سبع عائلات: ورد، أنيق، كلاسيك، حديث، طبيعة، بصوركم، وفيديو.' },
    { icon: 'count', title: 'عداد للفرح', body: 'فاضل كام يوم، بيتحدّث لوحده كل يوم.' },
    { icon: 'pin', title: 'المكان على الخريطة', body: 'الضيف يدوس على المكان ويفتحه على الخريطة.' },
    { icon: 'note', title: 'لحن على الدعوة', body: 'زفة أو عود أو صندوق موسيقى، بيشتغل لما يدوس.' },
    { icon: 'reply', title: 'رد الضيوف على واتساب', body: 'الرد يرجعلك على واتساب بضغطة منه.' },
    { icon: 'photo', title: 'صوركم على الدعوة', body: 'ترفع صورة العروسين تبقى جوه الدعوة.', soon: true },
];

function FeatureIcon({ id }: { id: Icon }) {
    const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
    if (id === 'link') return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...common} d="M10 14a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1.5 1.5" /><path {...common} d="M14 10a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1.5-1.5" /></svg>;
    if (id === 'pencil') return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...common} d="M4 20h4L19 9a2.5 2.5 0 0 0-3.5-3.5L4 16v4Z" /><path {...common} d="M14 7l3.5 3.5" /></svg>;
    if (id === 'grid') return <svg viewBox="0 0 24 24" aria-hidden="true"><rect {...common} x="4" y="4" width="6.5" height="6.5" rx="1" /><rect {...common} x="13.5" y="4" width="6.5" height="6.5" rx="1" /><rect {...common} x="4" y="13.5" width="6.5" height="6.5" rx="1" /><rect {...common} x="13.5" y="13.5" width="6.5" height="6.5" rx="1" /></svg>;
    if (id === 'count') return <svg viewBox="0 0 24 24" aria-hidden="true"><rect {...common} x="4" y="6" width="16" height="14" rx="2" /><path {...common} d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4" /></svg>;
    if (id === 'pin') return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...common} d="M12 21s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10Z" /><circle {...common} cx="12" cy="11" r="2.2" /></svg>;
    if (id === 'note') return <svg viewBox="0 0 24 24" aria-hidden="true"><circle {...common} cx="8.5" cy="17" r="2.5" /><circle {...common} cx="17" cy="15" r="2.5" /><path {...common} d="M11 17V7l8.5-1.5V15" /></svg>;
    if (id === 'reply') return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...common} d="M20 12.5c0 3.6-3.6 6.5-8 6.5-1 0-2-.1-2.9-.4L5 20l1-3.2A6.6 6.6 0 0 1 4 12.5C4 8.9 7.6 6 12 6s8 2.9 8 6.5Z" /><path {...common} d="M9 12.5h6" /></svg>;
    return <svg viewBox="0 0 24 24" aria-hidden="true"><rect {...common} x="3.5" y="5" width="17" height="14" rx="2" /><circle {...common} cx="8.5" cy="10" r="1.6" /><path {...common} d="M4.5 17.5l4.8-4.6 3.4 3.2 2.6-2.3 4.2 3.7" /></svg>;
}

const DEMO: Invitation = DEFAULT_INVITATION;

const STEPS = [
    { n: '01', title: 'اختار التصميم', body: '٢٣ دعوة جاهزة، من الورد للسينما.' },
    { n: '02', title: 'اكتب التفاصيل', body: 'الأسماء والميعاد والقاعة، والدعوة تتغيّر قدامك.' },
    { n: '03', title: 'ابعت اللينك', body: 'لينك واحد على واتساب، والرد يرجعلك في لحظة.' },
];

function RingsMark({ size = 118 }: { size?: number }) {
    return <span className="rg-mark" style={{ width: size, height: size }} aria-hidden="true">
        <svg viewBox="0 0 360 360" focusable="false">
            <defs>
                <linearGradient id="rg-gold" x1="0.1" y1="0" x2="0.9" y2="1">
                    <stop offset="0" stopColor="#E9CB8E" />
                    <stop offset="0.5" stopColor="#C99A55" />
                    <stop offset="1" stopColor="#A9743A" />
                </linearGradient>
            </defs>
            <path className="rg-ring is-l" d={RING_LEFT} pathLength={100} />
            <path className="rg-ring is-r" d={RING_RIGHT} pathLength={100} />
        </svg>
    </span>;
}

function Art({ id }: { id: StyleId }) {
    // His own artwork for every design in the catalogue.
    const atelier = ATELIER_BY_ID[id];
    if (atelier) return <span className="rg-art rg-art-his">
        <img src={atelier.art} alt="" loading="lazy" decoding="async" width="400" height="520" />
        {atelier.video ? <span className="rg-tile-flag">فيديو مخصص</span> : null}
        {atelier.photos ? <span className="rg-tile-flag">بصوركم</span> : null}
    </span>;
    if (id === 'envelope') return <span className="rg-art rg-art-stone">
        <img src={farhaStone} alt="" loading="lazy" decoding="async" width="400" height="520" />
        <span className="site-env-stack" aria-hidden="true">
            <span className="site-env-note" />
            <span className="site-env-pocket" />
            <span className="site-env-flap" />
        </span>
    </span>;
    if (id === 'lettering') return <span className="rg-art rg-art-type"><b>أحمد</b><i>و</i><b>سارة</b><span className="rg-type-line" /></span>;
    const theme = SITE_THEMES[id];
    const src = (theme && theme.hero) || farhaHero;
    return <span className="rg-art">
        <img src={src} alt="" loading="lazy" decoding="async" width="400" height="520" />
    </span>;
}


function Intro() {
    const [gone, setGone] = React.useState(false);
    React.useEffect(() => {
        const timer = window.setTimeout(() => setGone(true), 2350);
        return () => window.clearTimeout(timer);
    }, []);
    if (gone) return null;
    return <div className="rg-intro" aria-hidden="true">
        <div className="rg-intro-inner">
            <RingsMark size={150} />
            <p className="rg-intro-word"><b>شوبك</b><em>انفيتيشن</em></p>
        </div>
    </div>;
}

function shouldIntro() {
    if (typeof window === 'undefined') return false;
    try {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
        if (window.sessionStorage.getItem('rg-intro') === '1') return false;
        window.sessionStorage.setItem('rg-intro', '1');
    } catch {
        return true;
    }
    return true;
}


function Envelope() {
    const ref = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (typeof IntersectionObserver === 'undefined') { el.classList.add('is-open'); return; }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    el.classList.remove('is-reset');
                    void el.offsetWidth;
                    el.classList.add('is-open');
                } else {
                    el.classList.add('is-reset');
                    el.classList.remove('is-open');
                }
            });
        }, { threshold: 0.5 });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return <div className="rg-open" data-in>
        <span className="rg-open-glow" aria-hidden="true" />
        <span className="rg-open-spark is-a" aria-hidden="true" />
        <span className="rg-open-spark is-b" aria-hidden="true" />
        <span className="rg-open-spark is-c" aria-hidden="true" />
        <div className="rg-open-env" ref={ref}>
            <div className="rg-open-mouth" aria-hidden="true" />
            <div className="rg-open-card">
                <img src={markSrc} alt="" />
                <b>أحمد <em>و</em> سارة</b>
                <i>١٢ فبراير ٢٠٢٧ · قاعة الماسة</i>
                <span className="rg-open-cta">افتح الدعوة</span>
            </div>
            <div className="rg-open-pocket" aria-hidden="true" />
            <div className="rg-open-flap" aria-hidden="true" />
            <div className="rg-open-seal" aria-hidden="true"><img src={markSrc} alt="" /></div>
        </div>
    </div>;
}

const toWork = () => {
    const node = document.getElementById('work');
    if (node) window.scrollTo({ top: node.offsetTop - 20, behavior: 'smooth' });
};

/**
 * Rolling replacement: the reference-structure designs take the section over
 * one tile at a time, and an old tile leaves the moment its replacement lands.
 * The old pages stay reachable at their own URLs until then.
 */
const RETIRED: StyleId[] = [];

const GALLERY = STYLES.filter((style) => !RETIRED.includes(style.id));
/** Arabic-Indic digits, so a count rendered anywhere matches the catalogue. */
const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const arDigits = (v: number) => String(v).replace(/[0-9]/g, (d) => AR[Number(d)]);

/** The seven families, in the order the set is built and shown. */
const FAMILIES = ['ورد', 'أنيق', 'كلاسيك', 'حديث', 'طبيعة', 'بصوركم', 'فيديو'];
const countOf = (family: string) => GALLERY.filter((style) => style.families.includes(family)).length;


export function RingsLanding() {
    const [intro] = React.useState(shouldIntro);
    const [family, setFamily] = React.useState<string>('all');
    const host = typeof window !== 'undefined' ? window.location.host : 'rings-site.vercel.app';
    const waLine = shareText(DEMO).split('\n')[0];
    const root = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        const node = root.current;
        if (!node) return;
        const items = Array.from(node.querySelectorAll<HTMLElement>('[data-in]'));
        if (typeof IntersectionObserver === 'undefined') { items.forEach((el) => el.classList.add('is-in')); return; }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); } });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
        items.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [family]);

    useEffect(() => {
        const node = root.current;
        if (!node) return;
        if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const arts = Array.from(node.querySelectorAll<HTMLElement>('.rg-art'));
        let frame = 0;
        const paint = () => {
            frame = 0;
            const vh = window.innerHeight || 1;
            for (const art of arts) {
                const box = art.getBoundingClientRect();
                if (box.bottom < -120 || box.top > vh + 120) continue;
                const offset = (box.top + box.height / 2 - vh / 2) / vh;
                art.style.setProperty('--py', (Math.max(-1, Math.min(1, offset)) * -9).toFixed(1) + 'px');
            }
        };
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(paint); };
        paint();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    return <div className="rg" dir="rtl" lang="ar" ref={root}>
        {intro ? <Intro /> : null}
        <header className="rg-bar">
            <a className="rg-brand" href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                <img src={markSrc} alt="" width="34" height="34" />
                <span className="rg-brand-txt"><b>شوبك</b><em>انفيتيشن</em></span>
            </a>
            <button type="button" className="rg-btn is-sm" onClick={toWork}>اعمل دعوتك</button>
        </header>

        <main id="top">
            <section className="rg-hero">
                <span className="rg-orn" aria-hidden="true"><i /><s /><i /></span>
                <h1 className="rg-h1">دعوة تفضل في الذاكرة</h1>
                <p className="rg-sub">دعوات إلكترونية لكل مناسبة، على لينك واحد توصله على واتساب.</p>
                <div className="rg-cta">
                    <button type="button" className="rg-btn" onClick={toWork}>اختار تصميمك</button>
                    <a className="rg-quiet" href="#work">شوف الشغل</a>
                </div>
                <ul className="rg-proof">
                    <li>{arDigits(GALLERY.length)} تصميم</li>
                    <li>لينك واحد</li>
                    <li>رد بلمسة</li>
                </ul>
                <HeroShow />
            </section>

            <section className="rg-sec" id="work">
                <header className="rg-head" data-in>
                    <p className="rg-kicker">التصاميم</p>
                    <h2 className="rg-h2">اختار اللي يشبهك</h2>
                </header>
                <p className="rg-price">من <b>{arDigits(INVITE_PRICE)}$</b> للدعوة الواحدة · دفعة واحدة من غير اشتراك</p>
                <div className="rg-filters" role="group" aria-label="فلترة التصاميم بالعائلة">
                    <button type="button" className="rg-chip" data-active={family === 'all' ? 'true' : 'false'}
                        aria-pressed={family === 'all'} onClick={() => setFamily('all')}>
                        الكل<i>{GALLERY.length}</i>
                    </button>
                    {FAMILIES.map((name) => <button key={name} type="button" className="rg-chip"
                        data-active={family === name ? 'true' : 'false'} aria-pressed={family === name}
                        onClick={() => setFamily(name)}>
                        {name}<i>{countOf(name)}</i>
                    </button>)}
                </div>
                <div className="rg-mosaic">
                    {GALLERY.filter((style) => family === 'all' || style.families.includes(family)).map((style) => <a key={style.id} data-in className="rg-tile"
                        href={ownPage(style.id) ?? '#preview/' + style.id}
                        aria-label={'شوف تمبلت ' + style.name}
                        style={{ transitionDelay: (GALLERY.indexOf(style) % 3) * 70 + 'ms' }}>
                        <Art id={style.id} />
                        <span className="rg-tile-name"><i>{String(GALLERY.indexOf(style) + 1).padStart(2, '0')}</i>{style.name}</span>
                    </a>)}
                </div>
            </section>

            <section className="rg-sec" id="inside">
                <header className="rg-head" data-in>
                    <p className="rg-kicker">جوه الدعوة</p>
                    <h2 className="rg-h2">إيه اللي بيوصله الضيف</h2>
                </header>
                <ul className="rg-feats">
                    {FEATURES.map((item) => <li key={item.title} data-in className={item.soon ? 'is-soon' : undefined}>
                        <span className="rg-feat-ico"><FeatureIcon id={item.icon} /></span>
                        <h3>{item.title}{item.soon ? <em>قريب</em> : null}</h3>
                        <p>{item.body}</p>
                    </li>)}
                </ul>
            </section>

            <section className="rg-sec" id="guest">
                <header className="rg-head" data-in>
                    <p className="rg-kicker">زي ما الضيف يشوفها</p>
                    <h2 className="rg-h2">دعوة على تليفونه</h2>
                </header>
                <div className="rg-demo" data-in>
                    <div className="rg-phone">
                        <span className="rg-phone-btn is-vol" aria-hidden="true" />
                        <span className="rg-phone-btn is-vol2" aria-hidden="true" />
                        <span className="rg-phone-btn is-pwr" aria-hidden="true" />
                        <div className="rg-phone-bezel">
                            <div className="rg-phone-screen">
                                <span className="rg-phone-island" aria-hidden="true" />
                                <div className="rg-phone-status" aria-hidden="true">
                                    <span className="rg-phone-sig">
                                        <svg viewBox="0 0 20 12"><g fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="4.6" y="6" width="3" height="6" rx="1" /><rect x="9.2" y="3.4" width="3" height="8.6" rx="1" /><rect x="13.8" y="1" width="3" height="11" rx="1" /></g></svg>
                                        <svg viewBox="0 0 16 12"><path d="M8 10.6 5.6 8.2a3.4 3.4 0 0 1 4.8 0Z" fill="currentColor" /><path d="M3.4 6 1.6 4.2a9 9 0 0 1 12.8 0L12.6 6a6.6 6.6 0 0 0-9.2 0Z" fill="currentColor" /></svg>
                                        <svg viewBox="0 0 26 12"><rect x="0.5" y="1.2" width="21" height="9.6" rx="2.6" fill="none" stroke="currentColor" strokeOpacity="0.5" /><rect x="2.2" y="2.9" width="16" height="6.2" rx="1.4" fill="currentColor" /><rect x="23" y="4.2" width="2" height="3.6" rx="1" fill="currentColor" fillOpacity="0.55" /></svg>
                                    </span>
                                    <b>٩:٤١</b>
                                </div>
                                <div className="rg-phone-page">
                                    <iframe src="/#d/white_garden" title="دعوة حقيقية" loading="lazy" />
                                </div>
                                <span className="rg-phone-home" aria-hidden="true" />
                            </div>
                        </div>
                    </div>
                    <p className="rg-demo-note">يفتحها من اللينك على طول: من غير تطبيق ومن غير تحميل، والصفحة بتتظبط على الموبايل الأول.</p>
                </div>
            </section>

            <section className="rg-sec" id="share">
                <header className="rg-head" data-in>
                    <p className="rg-kicker">المشاركة</p>
                    <h2 className="rg-h2">بتوصل على واتساب</h2>
                </header>
                <Envelope />
                <div className="rg-share-note">
                    <span className="rg-orn" aria-hidden="true"><i /><b>◆</b><i /></span>
                    <p>لينك واحد على واتساب، والضيف يفتحه على طول ويرد عليك في نفس المحادثة.</p>
                </div>
            </section>

            <section className="rg-sec rg-sec-line">
                <header className="rg-head" data-in>
                    <p className="rg-kicker">إزاي بيشتغل</p>
                    <h2 className="rg-h2">تلات خطوات</h2>
                </header>
                <ol className="rg-steps">
                    {STEPS.map((step) => <li key={step.n} data-in>
                        <span className="rg-step-n">{step.n}</span>
                        <div><h3>{step.title}</h3><p>{step.body}</p></div>
                    </li>)}
                </ol>
            </section>

        </main>

        <footer className="rg-foot" data-in>
            <div className="rg-foot-top">
                <span className="rg-foot-orn" aria-hidden="true"><i /><b>◆</b><i /></span>
                <h2 className="rg-foot-h">فرحتك تستاهل دعوة تليق بيها</h2>
                <p className="rg-foot-line">دعوات إلكترونية لكل مناسبة، بتوصل على لينك واحد على واتساب.</p>
                <button type="button" className="rg-btn is-gold rg-foot-cta" onClick={toWork}>اعمل دعوتك</button>
                <a className="rg-foot-wa" href={'https://wa.me/' + WA} target="_blank" rel="noreferrer">أو كلّمنا على واتساب</a>
            </div>
            <ul className="rg-foot-facts">
                <li><b>٩</b><span>تصاميم</span></li>
                <li><b>٤</b><span>مناسبات</span></li>
                <li><b>١</b><span>لينك</span></li>
            </ul>
            <div className="rg-foot-base">
                <img src={lockupDark} alt="شوبك انفيتيشن" className="rg-foot-lockup" />
                <p className="rg-foot-copy">© ٢٠٢٦ شوبك انفيتيشن</p>
            </div>
        </footer>
    </div>;
}
