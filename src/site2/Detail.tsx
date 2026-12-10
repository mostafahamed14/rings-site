import React from 'react';
import { COLLECTIONS, DESIGNS, EXTRAS, STYLE_FILTERS, WHATS_ON } from './catalog';
import { DesignCard } from './cards';
import { Footer, Header } from './shell';
import { Link } from './router';

export function Detail({ slug }: { slug: string }) {
    const design = DESIGNS.find((item) => item.slug === slug);
    if (!design) return <div className="m">
        <Header />
        <section className="m-sec m-wrap m-empty">
            <p className="m-h3">مفيش تصميم بالاسم ده</p>
            <Link to="/collection" className="m-btn m-btn-ink">شوف التصميمات</Link>
        </section>
        <Footer />
    </div>;
    const styles = STYLE_FILTERS.filter((filter) => design.styles.includes(filter.id));
    const more = DESIGNS.filter((item) => item.slug !== design.slug).slice(0, 4);

    return <div className="m">
        <Header />
        <section className="m-sec m-detail">
            <div className="m-wrap">
                <p className="m-crumb"><Link to="/collection">دعوات فرح</Link> <span>/</span> {design.name}</p>
                <div className="m-detail-grid">
                    <figure className="m-detail-art">
                        <img src={design.hero} alt={design.name} />
                    </figure>
                    <div className="m-detail-body">
                        <p className="m-eyebrow">فرح</p>
                        <h1 className="m-h1">{design.name}</h1>
                        <p className="m-lead">{design.desc}</p>
                        <div className="m-tagrow">
                            {styles.map((item) => <span key={item.id} className="m-tag">{item.name}</span>)}
                            <span className="m-palette" aria-hidden="true">
                                {design.palette.map((color) => <i key={color} style={{ background: color }} />)}
                            </span>
                        </div>
                        <p className="m-envelope">بتفتح بظرف متحرك وموسيقى</p>
                        <div className="m-whatson">
                            <p className="m-whatson-title">إيه اللي في الدعوة؟</p>
                            <ul>{WHATS_ON.map((item) => <li key={item}>{item}</li>)}</ul>
                            <p className="m-fine">* املاها بتفاصيلك أو سيبها فاضية، ومش هتظهر في الدعوة.</p>
                        </div>
                        <p className="m-whatson-title">إضافات اختيارية</p>
                        <ul className="m-extras m-extras-tight">
                            {EXTRAS.map((extra) => <li key={extra.name}>
                                <span className="m-extra-name">{extra.name}</span>
                                <span className="m-extra-price">+${extra.price}</span>
                            </li>)}
                        </ul>
                        <p className="m-from">من <b>${(COLLECTIONS[0] || { price: 59 }).price}</b></p>
                        <Link to={'/?t=' + design.slug + '#studio'} className="m-btn m-btn-ink m-btn-wide">اعمل دعوتك</Link>
                        <p className="m-fine">دفعة واحدة آمنة عبر Stripe</p>
                    </div>
                </div>
            </div>
        </section>
        <section className="m-sec m-sec-line">
            <div className="m-wrap">
                <div className="m-row-between">
                    <h2 className="m-h3">تصميمات تانية</h2>
                    <Link to="/collection" className="m-link">شوف كل التصميمات</Link>
                </div>
                <div className="m-grid">{more.map((item) => <DesignCard key={item.slug} design={item} />)}</div>
            </div>
        </section>
        <Footer />
    </div>;
}
