import React, { useEffect, useRef } from 'react';
import { DEFAULT_INVITATION, STYLES, shareText, type Invitation, type StyleId } from './data';
import { InvitationCard } from './invitation';
import { SITE_THEMES } from './themes';
import markSrc from './brand/mark.png';
import { RING_LEFT, RING_RIGHT } from './brand/mark-paths';
import lockupDark from './brand/lockup-dark-a.png';
import farhaHero from './photos/farha-hero.jpg';
import burgundyHero from './photos/burgundy-hero.jpg';
import andalusHero from './photos/andalus-hero.jpg';

const WA = '201559403203';

type Icon = 'link' | 'pencil' | 'grid' | 'count' | 'pin' | 'note' | 'reply' | 'photo';

const FEATURES: { icon: Icon; title: string; body: string; soon?: boolean }[] = [
    { icon: 'link', title: 'لينك واحد على واتساب', body: 'الضيف يفتحه من غير تحميل ولا تطبيق.' },
    { icon: 'pencil', title: 'تعدّل براحتك', body: 'تغيّر أي حاجة قبل ما تبعت، واللينك يتبني من جديد.' },
    { icon: 'grid', title: 'تسع تصاميم', body: 'وأربع مناسبات: زفاف، كتب كتاب، حنة، وخطوبة.' },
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
    { n: '01', title: 'اختار التصميم', body: 'تسع دعوات جاهزة، من الستوري للظرف بالشمع.' },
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
    if (id === 'film') return <span className="rg-art rg-art-film"><b>أحمد</b><i /><b>سارة</b></span>;
    if (id === 'envelope') return <span className="rg-art rg-art-env"><span className="rg-env">
        <span className="rg-env-card"><b>أحمد · سارة</b><span className="rg-env-line" /></span>
        <span className="rg-env-pocket" />
        <span className="rg-env-flap" />
        <span className="rg-env-seal">أ·س</span>
    </span></span>;
    if (id === 'lettering') return <span className="rg-art rg-art-type"><b>أحمد</b><i>و</i><b>سارة</b><span className="rg-type-line" /></span>;
    const theme = SITE_THEMES[id];
    const src = id === 'story' ? burgundyHero : theme ? theme.hero : id === 'andalus' ? andalusHero : farhaHero;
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

const toWork = () => {
    const node = document.getElementById('work');
    if (node) window.scrollTo({ top: node.offsetTop - 20, behavior: 'smooth' });
};

export function RingsLanding() {
    const [intro] = React.useState(shouldIntro);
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
    }, []);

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
                <div className="rg-lockup">
                    <RingsMark size={118} />
                    <p className="rg-word"><b>شوبك</b><em>انفيتيشن</em></p>
                </div>
                <span className="rg-orn" aria-hidden="true"><i /><s /><i /></span>
                <h1 className="rg-h1">دعوة تفضل في الذاكرة</h1>
                <p className="rg-sub">دعوات إلكترونية لكل مناسبة، على لينك واحد توصله على واتساب.</p>
                <div className="rg-cta">
                    <button type="button" className="rg-btn" onClick={toWork}>اختار تصميمك</button>
                    <a className="rg-quiet" href="#work">شوف الشغل</a>
                </div>
                <ul className="rg-proof">
                    <li>تسع تصاميم</li>
                    <li>لينك واحد</li>
                    <li>رد بلمسة</li>
                </ul>
            </section>

            <section className="rg-sec" id="work">
                <header className="rg-head" data-in>
                    <p className="rg-kicker">التصاميم</p>
                    <h2 className="rg-h2">اختار اللي يشبهك</h2>
                </header>
                <div className="rg-mosaic">
                    {STYLES.map((style, index) => <div key={style.id} data-in className="rg-tile" style={{ transitionDelay: (index % 3) * 70 + 'ms' }}>
                        <Art id={style.id} />
                        <span className="rg-tile-name"><i>{String(index + 1).padStart(2, '0')}</i>{style.name}</span>
                    </div>)}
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
                        <span className="rg-phone-notch" aria-hidden="true" />
                        <div className="rg-phone-screen">
                            <InvitationCard invitation={DEMO} style="gold" />
                        </div>
                    </div>
                    <p className="rg-demo-note">يفتحها من اللينك على طول: من غير تطبيق ومن غير تحميل، والصفحة بتتظبط على الموبايل الأول.</p>
                </div>
            </section>

            <section className="rg-sec" id="share">
                <header className="rg-head" data-in>
                    <p className="rg-kicker">المشاركة</p>
                    <h2 className="rg-h2">الدعوة بتبعت زي أي رسالة</h2>
                </header>
                <div className="rg-wa2" data-in>
                    <div className="rg-wa2-bar">
                        <img src={markSrc} alt="" />
                        <span>شوبك انفيتيشن</span>
                        <i aria-hidden="true" />
                    </div>
                    <div className="rg-wa2-pick">
                        <span className="rg-wa2-pick-lbl">بعت لـ</span>
                        <span className="rg-wa2-contact">
                            <b>م</b>
                            <span className="rg-wa2-who"><strong>منى عبد الرحمن</strong><i>+20 100 ··· ··</i></span>
                            <svg className="rg-wa2-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </span>
                    </div>
                    <div className="rg-wa2-body">
                        <div className="rg-wa2-msg is-me">
                            <div className="rg-wa2-card">
                                <img src={markSrc} alt="" />
                                <span className="rg-wa2-names">أحمد <em>و</em> سارة</span>
                                <span className="rg-wa2-date">١٢ فبراير ٢٠٢٧ · قاعة الماسة</span>
                                <span className="rg-wa2-open">افتح الدعوة</span>
                            </div>
                            <p className="rg-wa2-cap">دعوة فرحنا 🤍</p>
                            <span className="rg-wa2-link">shopk.inv/ahmed-sara</span>
                            <span className="rg-wa2-time">٩:٤١ ✓✓</span>
                        </div>
                        <div className="rg-wa2-msg is-them">وصلت، جايين بإذن الله 🤍<span className="rg-wa2-time">٩:٤٣</span></div>
                    </div>
                    <div className="rg-wa2-composer" aria-hidden="true">
                        <span className="rg-wa2-plus">+</span>
                        <span className="rg-wa2-field">اكتب رسالة…</span>
                        <span className="rg-wa2-send"><svg viewBox="0 0 24 24"><path d="M4 12l16-7-6 7 6 7z" fill="currentColor" /></svg></span>
                    </div>
                </div>
                <p className="rg-note">لينك واحد بس على واتساب، والضيف يفتحه من غير تحميل ويرد عليك في نفس المحادثة.</p>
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

            <section className="rg-close" data-in>
                <img src={lockupDark} alt="شوبك انفيتيشن" className="rg-close-logo" />
                <h2>فرحتك تستاهل دعوة تليق بيها</h2>
                <button type="button" className="rg-btn is-gold" onClick={toWork}>اعمل دعوتك</button>
                <a className="rg-close-link" href={'https://wa.me/' + WA} target="_blank" rel="noreferrer">كلّمنا على واتساب</a>
            </section>
        </main>

        <footer className="rg-foot">
            <div className="rg-foot-brand">
                <img src={markSrc} alt="" width="30" height="30" />
                <span><b>شوبك</b><em>انفيتيشن</em></span>
            </div>
            <p className="rg-foot-line">دعوات إلكترونية لكل مناسبة، بتوصل على لينك واحد على واتساب.</p>
            <div className="rg-foot-grid">
                <div><em>التصاميم</em><span>تسع تصاميم جاهزة</span></div>
                <div><em>المناسبات</em><span>زفاف · كتب كتاب · حنة · خطوبة</span></div>
            </div>
            <span className="rg-foot-rule" aria-hidden="true" />
            <p className="rg-foot-copy">© ٢٠٢٦ شوبك انفيتيشن <i>·</i> كل الحقوق محفوظة</p>
        </footer>
    </div>;
}
