import React, { useMemo, useState } from 'react';
import { COLLECTIONS, DESIGNS, STYLE_FILTERS, WHATS_ON } from './catalog';
import { DesignGrid } from './cards';
import { Footer, Header, Label } from './shell';
import { Link } from './router';

const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const ar = (value: number) => String(value).replace(/[0-9]/g, (d) => AR[Number(d)]);

export function Collection({ category }: { category: string }) {
    const [style, setStyle] = useState<string>('all');
    const current = COLLECTIONS.find((item) => item.id === category) || COLLECTIONS[0];
    const isWedding = current.id === 'wedding';
    const list = useMemo(() => DESIGNS.filter((design) => {
        if (style === 'all') return true;
        if (style === 'photos') return design.photos;
        if (style === 'video') return design.video;
        return design.styles.includes(style);
    }), [style]);

    return <div className="m">
        <Header />
        <section className="m-sec m-col-top">
            <div className="m-wrap">
                <p className="m-crumb"><Link to="/">الرئيسية</Link> <span>/</span> دعوات {current.name}</p>
                <Label>الكوليكشن</Label>
                <h1 className="m-h1">دعوات {current.name}</h1>
                <p className="m-lead m-lead-wide">كل دعوة بتفتح بظرف متحرك وموسيقى، وبعدها كل اللي الضيوف محتاجينه عن يومكم. اختار تصميم، املا بياناتك في المحرر، وابعت اللينك.</p>
                <div className="m-whatson">
                    <p className="m-whatson-title">إيه اللي في الدعوة؟</p>
                    <ul>
                        {WHATS_ON.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <p className="m-fine">* املاها بتفاصيلك أو سيبها فاضية، ومش هتظهر في الدعوة.</p>
                </div>
                <p className="m-from">من <b>${current.price}</b></p>
                <div className="m-tabs">
                    {COLLECTIONS.map((item) => <Link key={item.id}
                        to={item.id === 'wedding' ? '/collection' : '/collection/' + item.id}
                        className={'m-tab' + (item.id === current.id ? ' is-on' : '')}>{item.name}</Link>)}
                </div>
            </div>
        </section>

        <section className="m-sec m-col-body">
            <div className="m-wrap">
                {isWedding ? <>
                    <div className="m-filters" role="group" aria-label="فلترة التصميمات">
                        <button type="button" className="m-chip" data-on={style === 'all'} onClick={() => setStyle('all')}>الكل <i>{ar(DESIGNS.length)}</i></button>
                        {STYLE_FILTERS.map((filter) => <button key={filter.id} type="button" className="m-chip"
                            data-on={style === filter.id} onClick={() => setStyle(filter.id)}>
                            {filter.name} <i>{ar(filter.count)}</i>
                        </button>)}
                    </div>
                    <p className="m-count">{ar(list.length)} تصميم</p>
                    <DesignGrid designs={list} />
                </> : <div className="m-empty">
                    <p className="m-h3">تصميمات {current.name} بننقلها دلوقتي</p>
                    <p className="m-lead">الـ٢٣ تصميم بتوع الفرح جاهزين في الكوليكشن. باقي المناسبات بتنزل هنا واحد ورا التاني.</p>
                    <Link to="/collection" className="m-btn m-btn-ink">شوف دعوات الفرح</Link>
                </div>}
            </div>
        </section>
        <Footer />
    </div>;
}
