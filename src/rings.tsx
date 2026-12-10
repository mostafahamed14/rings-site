import React, { useEffect, useRef } from 'react';
import { STYLES, type StyleId } from './data';
import { SITE_THEMES } from './themes';
import markSrc from './brand/mark.png';
import lockupLight from './brand/lockup-light.png';
import lockupDark from './brand/lockup-dark.png';
import farhaHero from './photos/farha-hero.jpg';
import burgundyHero from './photos/burgundy-hero.jpg';
import andalusHero from './photos/andalus-hero.jpg';

const WA = '201559403203';

const OCCASIONS = ['فرح', 'خطوبة', 'كتب كتاب', 'حنة', 'عيد ميلاد', 'سبوع', 'عقيقة', 'تخرج', 'مناسبات'];

const STEPS = [
    { n: '01', title: 'اختار التصميم', body: 'تسع دعوات جاهزة، من الستوري للظرف بالشمع.' },
    { n: '02', title: 'اكتب التفاصيل', body: 'الأسماء والميعاد والقاعة، والدعوة تتغيّر قدامك.' },
    { n: '03', title: 'ابعت اللينك', body: 'لينك واحد على واتساب، والرد يرجعلك في لحظة.' },
];

function Rings({ size }: { size?: number }) {
    const width = size || 132;
    return <span className="rg-rings" style={{ width, height: width }} aria-hidden="true">
        <img className="rg-half is-l" src={markSrc} alt="" />
        <img className="rg-half is-r" src={markSrc} alt="" />
    </span>;
}

function Art({ id }: { id: StyleId }) {
    if (id === 'film') return <span className="rg-art rg-art-film"><b>أحمد</b><i /><b>سارة</b></span>;
    if (id === 'envelope') return <span className="rg-art rg-art-env"><span className="rg-env"><span className="rg-env-flap" /><span className="rg-env-seal">أ·س</span></span></span>;
    if (id === 'lettering') return <span className="rg-art rg-art-type"><b>أحمد</b><i>و</i><b>سارة</b></span>;
    const theme = SITE_THEMES[id];
    const src = id === 'story' ? burgundyHero : theme ? theme.hero : id === 'andalus' ? andalusHero : farhaHero;
    return <span className="rg-art"><img src={src} alt="" loading="lazy" decoding="async" width="400" height="520" /></span>;
}

export function RingsLanding({ onOpen, onStudio }: { onOpen: (style: StyleId) => void; onStudio: () => void }) {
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

    return <div className="rg" dir="rtl" lang="ar" ref={root}>
        <header className="rg-bar">
            <a className="rg-brand" href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                <img src={markSrc} alt="" width="30" height="30" />
                <span>شوبك <em>انفيتيشن</em></span>
            </a>
            <button type="button" className="rg-btn is-sm" onClick={onStudio}>اعمل دعوتك</button>
        </header>

        <main id="top">
            <section className="rg-hero">
                <div className="rg-lockup">
                    <Rings size={124} />
                    <p className="rg-word"><b>شوبك</b><em>انفيتيشن</em></p>
                </div>
                <h1 className="rg-h1">دعوة تفضل في الذاكرة</h1>
                <p className="rg-sub">دعوات إلكترونية لكل مناسبة، على لينك واحد توصله على واتساب.</p>
                <div className="rg-cta">
                    <button type="button" className="rg-btn" onClick={onStudio}>اختار تصميمك</button>
                    <a className="rg-quiet" href="#work">شوف الشغل</a>
                </div>
                <ul className="rg-proof">
                    <li>تسع تصاميم</li>
                    <li>لينك واحد</li>
                    <li>رد بلمسة</li>
                </ul>
            </section>

            <section className="rg-band" aria-label="المناسبات">
                <div className="rg-band-track">
                    {OCCASIONS.map((name) => <span key={name}>{name}<i>·</i></span>)}
                    {OCCASIONS.map((name) => <span key={name + '2'} aria-hidden="true">{name}<i>·</i></span>)}
                </div>
            </section>

            <section className="rg-sec" id="work">
                <header className="rg-head" data-in>
                    <p className="rg-kicker">التصاميم</p>
                    <h2 className="rg-h2">اختار اللي يشبهك</h2>
                </header>
                <div className="rg-mosaic">
                    {STYLES.map((style, index) => <button type="button" key={style.id} data-in className={'rg-tile' + (index === 0 ? ' is-lead' : '')} style={{ transitionDelay: (index % 3) * 70 + 'ms' }} onClick={() => onOpen(style.id)} aria-label={'افتح تصميم ' + style.name}>
                        <Art id={style.id} />
                        <span className="rg-tile-name">{style.name}</span>
                    </button>)}
                </div>
            </section>

            <section className="rg-sec rg-sec-line">
                <header className="rg-head" data-in>
                    <p className="rg-kicker">إزاي بيشتغل</p>
                    <h2 className="rg-h2">تلات خطوات</h2>
                </header>
                <ol className="rg-steps">
                    {STEPS.map((step) => <li key={step.n} data-in>
                        <b>{step.n}</b>
                        <div><h3>{step.title}</h3><p>{step.body}</p></div>
                    </li>)}
                </ol>
            </section>

            <section className="rg-close" data-in>
                <img src={lockupDark} alt="شوبك انفيتيشن" className="rg-close-logo" />
                <h2>فرحتك تستاهل دعوة تليق بيها</h2>
                <button type="button" className="rg-btn is-gold" onClick={onStudio}>اعمل دعوتك</button>
                <a className="rg-close-link" href={'https://wa.me/' + WA} target="_blank" rel="noreferrer">كلّمنا على واتساب</a>
            </section>
        </main>

        <footer className="rg-foot">
            <img src={lockupLight} alt="" />
            <p>دعوات إلكترونية على لينك واحد</p>
        </footer>
    </div>;
}
