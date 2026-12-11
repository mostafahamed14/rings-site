import React from 'react';
import type { DesignSpec } from './designs';
import { INV, ar, useCountdown, type Tick } from './content';
import { Flip } from './flip';
import { Wishes } from './wishes';

const Map = ({ cls = '' }: { cls?: string }) => <a className={'map ' + cls} href={INV.mapUrl}
    target="_blank" rel="noreferrer">افتح الخريطة<span aria-hidden="true"> ↗</span></a>;

const QA = ({ cls }: { cls: string }) => <>
    {INV.questions.map(([q, a]) => <details className={cls} key={q}>
        <summary>{q}<i aria-hidden="true" /></summary>
        <p>{a}</p>
    </details>)}
</>;

const Program = ({ cls }: { cls: string }) => <>
    {INV.program.map(([t, what]) => <div className={cls} key={t}><span>{t}</span><b>{what}</b></div>)}
</>;

const Art = ({ spec, cls = '' }: { spec: DesignSpec; cls?: string }) =>
    <img className={'art ' + cls} src={spec.art} alt="" loading="eager" decoding="async" />;

const RSVP = ({ cls, onRsvp }: { cls: string; onRsvp?: () => void }) =>
    <div className="rsvp-wrap">
        <a className={'rsvp ' + cls} href="#d/" onClick={(e) => { e.preventDefault(); onRsvp?.(); }}>{INV.rsvp}</a>
        <Wishes />
    </div>;

type P = { spec: DesignSpec; onRsvp?: () => void };

/* 1 · جنينة بيضا — one long paper panel. Everything in a single narrow column,
   open fields separated by hairlines, the countdown read as one line of text. */
export function LongPanel({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lw">
        <figure className="ph lw-photo">
            <Art spec={spec} />
        </figure>
        <div className="lw-col">
            <p className="lw-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <h1 className="lw-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <p className="lw-date sq d145">{INV.dateLine} · {INV.time}</p>
            <div className="lw-rule" />
            <section className="lw-field">
                <h2>فاضل على الفرح</h2>
                <p className="lw-clock">
                    <b>{<Flip n={t.d} />}</b> يوم · <b>{<Flip n={t.h} />}</b> ساعة · <b>{<Flip n={t.m} />}</b> دقيقة · <b>{<Flip n={t.s} />}</b> ثانية
                </p>
            </section>
            <section className="lw-field">
                <h2>المكان</h2>
                <p className="lw-place">{INV.venue}<br />{INV.area}</p>
                <p className="lw-note">{INV.mapNote}</p>
                <Map />
            </section>
            <section className="lw-field">
                <h2>البرنامج</h2>
                <ol className="lw-time">{INV.program.map(([h, w]) => <li key={h}><span>{h}</span>{w}</li>)}</ol>
            </section>
            <section className="lw-field">
                <h2>حكايتنا</h2>
                {INV.story.map((s) => <p key={s} className="lw-story">{s}</p>)}
            </section>
            <section className="lw-field">
                <h2>أسئلة</h2>
                <QA cls="lw-q" />
            </section>
            <div className="lw-end">
                <RSVP cls="lw-rsvp" onRsvp={onRsvp} />
                <p className="lw-note">{INV.rsvpBy}</p>
            </div>
        </div>
    </article>;
}

/* 2 · ورد محفور — split page. The artwork holds a sticky column of its own while
   the invitation scrolls beside it, the date set vertically on the seam. */
export function SplitRail({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L ls">
        <aside className="ph ls-photo">
            <Art spec={spec} />
            <span className="ls-slot"><i /><b>صورتكم هنا</b><i /></span>
            <span className="ls-rail">{INV.weekday} · {INV.day} · {INV.month}</span>
        </aside>
        <div className="ls-col">
            <header className="ls-head">
                <p className="ls-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
                <h1 className="ls-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            </header>
            <div className="ls-block">
                <div className="ls-date"><b>{INV.day}</b><span>{INV.month} {INV.year}</span><span>{INV.time}</span></div>
                <div className="ls-clock">
                    {[[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']].map(([v, u]) =>
                        <div key={u}><b>{v}</b><span>{u}</span></div>)}
                </div>
            </div>
            <section className="ls-sec">
                <h2>المكان</h2>
                <p>{INV.venue}<br />{INV.area}</p>
                <Map cls="ls-map" />
            </section>
            <section className="ls-sec">
                <h2>البرنامج</h2>
                <div className="ls-prog"><Program cls="ls-prog-row" /></div>
            </section>
            <section className="ls-sec">
                <h2>حكايتنا</h2>
                {INV.story.map((s) => <p key={s}>{s}</p>)}
            </section>
            <section className="ls-sec">
                <h2>أسئلة</h2>
                <QA cls="ls-q" />
            </section>
            <RSVP cls="ls-rsvp" onRsvp={onRsvp} />
            <p className="ls-by">{INV.rsvpBy}</p>
        </div>
    </article>;
}

/* 3 · نفس الطفل — a deck of cards floating on a tinted ground. The artwork is a
   tilted print, the names ride its corner, every block is its own card. */
export function CardsDeck({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lc">
        <div className="lc-ground" aria-hidden="true" />
        <div className="ph lc-print">
            <Art spec={spec} />
        </div>
        <div className="lc-deck">
            <div className="lc-card lc-namecard sq d115">
                <p className="lc-kicker">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
                <h1 className="lc-names"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
                <p className="lc-date">{INV.dateLine}</p>
            </div>
            <div className="lc-card lc-pill">
                <div><b>{<Flip n={t.d} />}</b><span>يوم</span></div>
                <em />
                <div><b>{<Flip n={t.h} />}</b><span>ساعة</span></div>
                <em />
                <div><b>{<Flip n={t.m} />}</b><span>دقيقة</span></div>
                <em />
                <div><b>{<Flip n={t.s} />}</b><span>ثانية</span></div>
            </div>
            <div className="lc-card">
                <h2>المكان</h2>
                <p>{INV.venue} · {INV.area}</p>
                <p className="lc-time">{INV.weekday} {INV.day} {INV.month}، {INV.time}</p>
                <Map cls="lc-map" />
            </div>
            <div className="lc-card">
                <h2>البرنامج</h2>
                <div className="lc-chips">
                    {INV.program.map(([h, w]) => <span key={h}><b>{h}</b>{w}</span>)}
                </div>
            </div>
            <div className="lc-card">
                <h2>حكايتنا</h2>
                {INV.story.map((s) => <p key={s}>{s}</p>)}
            </div>
            <div className="lc-card">
                <h2>أسئلة</h2>
                <QA cls="lc-q" />
            </div>
            <div className="lc-card lc-rsvpcard">
                <RSVP cls="lc-rsvp" onRsvp={onRsvp} />
                <p className="lc-note">{INV.rsvpBy}</p>
            </div>
        </div>
    </article>;
}

/* 4 · كالا — ceremonial and centred. The artwork runs full bleed with the names
   over it, then one centred column held between ornament rules, the program
   reading as a list with its times on the side rail. */
export function Ceremonial({ spec, onRsvp }: P) {
    const t = useCountdown();
    const top = (k: string) => ({ top: ((spec.tops[k] ?? 0.5) * 100).toFixed(2) + '%' });
    return <article className="L lm">
        <div className="ph lm-photo" style={{ aspectRatio: `${spec.w} / ${spec.h}` }}>
            <Art spec={spec} />
            <div className="lm-over">
                <p className="lm-kicker sq d95" style={top('kicker')}>{INV.kicker[0]}<br />{INV.kicker[1]}</p>
                <h1 className="lm-names sq d115" style={top('name1')}><span>{INV.groom}</span></h1>
                <p className="lm-join sq d128" style={top('join')}>و</p>
                <h1 className="lm-names sq d115" style={top('name2')}><span>{INV.bride}</span></h1>
                <p className="lm-date sq d145" style={top('date')}>{INV.dateLine}</p>
            </div>
        </div>
        <div className="lm-col">
            <p className="lm-where">{INV.time} · {INV.venue} · {INV.area}</p>
            <div className="lm-orn" aria-hidden="true">❖</div>
            <section className="lm-sec">
                <h2>فاضل على الفرح</h2>
                <div className="lm-clock">
                    {[[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']].map(([v, u], i) =>
                        <React.Fragment key={u}>
                            {i > 0 && <em aria-hidden="true" />}
                            <div><b>{v}</b><span>{u}</span></div>
                        </React.Fragment>)}
                </div>
            </section>
            <div className="lm-orn" aria-hidden="true">❖</div>
            <section className="lm-sec">
                <h2>المكان</h2>
                <p>{INV.venue}<br />{INV.area}</p>
                <Map cls="lm-map" />
            </section>
            <div className="lm-orn" aria-hidden="true">❖</div>
            <section className="lm-sec">
                <h2>البرنامج</h2>
                <ul className="lm-prog">
                    {INV.program.map(([h, w]) => <li key={h}><span>{w}</span><b>{h}</b></li>)}
                </ul>
            </section>
            <div className="lm-orn" aria-hidden="true">❖</div>
            <section className="lm-sec">
                <h2>حكايتنا</h2>
                {INV.story.map((s) => <p key={s}>{s}</p>)}
            </section>
            <div className="lm-orn" aria-hidden="true">❖</div>
            <section className="lm-sec">
                <h2>أسئلة</h2>
                <QA cls="lm-q" />
            </section>
            <div className="lm-end">
                <RSVP cls="lm-rsvp" onRsvp={onRsvp} />
                <p>{INV.rsvpBy}</p>
            </div>
        </div>
    </article>;
}

/* 5 · لؤلؤ — magazine. A tall artwork strip pinned down one side, the date set as
   a large numeral block, the countdown as thin bars and the program as a table. */
export function Magazine({ spec, onRsvp }: P) {
    const t = useCountdown();
    const max = Math.max(1, t.d);
    const bars: [string, string, number][] = [
        [<Flip n={t.d} />, 'يوم', 1], [<Flip n={t.h} />, 'ساعة', t.h / 24], [<Flip n={t.m} />, 'دقيقة', t.m / 60], [<Flip n={t.s} />, 'ثانية', t.s / 60],
    ];
    return <article className="L lg">
        <header className="lg-head">
            <p className="lg-kicker sq d95">{INV.kicker[0]} {INV.kicker[1]}</p>
            <h1 className="lg-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
        </header>
        <div className="lg-grid">
            <div className="ph lg-strip">
                <Art spec={spec} />
            </div>
            <div className="lg-dateblock">
                <span className="lg-wd">{INV.weekday}</span>
                <b>{INV.day}</b>
                <span className="lg-mon">{INV.month} {INV.year}</span>
                <span className="lg-hr">{INV.time}</span>
            </div>
        </div>
        <section className="lg-sec lg-clock">
            <h2>فاضل على الفرح</h2>
            {bars.map(([v, u, p]) => <div className="lg-bar" key={u}>
                <span>{u}</span>
                <i><b style={{ width: Math.round(Math.min(1, p) * 100) + '%' }} /></i>
                <em>{v}</em>
            </div>)}
        </section>
        <section className="lg-sec">
            <h2>المكان</h2>
            <p>{INV.venue}، {INV.area}</p>
            <p className="lg-note">{INV.mapNote}</p>
            <Map cls="lg-map" />
        </section>
        <section className="lg-sec">
            <h2>البرنامج</h2>
            <table className="lg-table"><tbody>
                {INV.program.map(([h, w]) => <tr key={h}><td>{h}</td><td>{w}</td></tr>)}
            </tbody></table>
        </section>
        <section className="lg-sec">
            <h2>حكايتنا</h2>
            {INV.story.map((s) => <p key={s}>{s}</p>)}
        </section>
        <section className="lg-sec">
            <h2>أسئلة</h2>
            <QA cls="lg-q" />
        </section>
        <div className="lg-end">
            <RSVP cls="lg-rsvp" onRsvp={onRsvp} />
            <p>{INV.rsvpBy}</p>
        </div>
    </article>;
}

/* 6 · ورد أبيض — arch. The artwork is cropped into an arch, the names drop to the
   lower right of it, and every field hangs off a vertical rule on the right. */
export function Arch({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L la">
        <div className="ph la-arch">
            <Art spec={spec} />
        </div>
        <header className="la-head">
            <p className="la-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <h1 className="la-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <p className="la-date sq d145">{INV.dateLine}</p>
        </header>
        <div className="la-fields">
            <section className="la-sec">
                <h2>فاضل على الفرح</h2>
                <p className="la-row">
                    {[[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']].map(([v, u]) =>
                        <span key={u}><b>{v}</b>{u}</span>)}
                </p>
            </section>
            <section className="la-sec">
                <h2>المكان</h2>
                <p>{INV.venue}<br />{INV.area}<br />{INV.time}</p>
                <Map cls="la-map" />
            </section>
            <section className="la-sec">
                <h2>البرنامج</h2>
                {INV.program.map(([h, w]) => <p className="la-line" key={h}><span>{w}</span><b>{h}</b></p>)}
            </section>
            <section className="la-sec">
                <h2>حكايتنا</h2>
                {INV.story.map((s) => <p key={s}>{s}</p>)}
            </section>
            <section className="la-sec">
                <h2>أسئلة</h2>
                <QA cls="la-q" />
            </section>
        </div>
        <div className="la-end">
            <RSVP cls="la-rsvp" onRsvp={onRsvp} />
            <p>{INV.rsvpBy}</p>
        </div>
    </article>;
}

/* 7 · كتان البرّ — bands. Each part of the invitation is its own full band with
   its own tint, split by an ornament rule; the countdown is set large and open. */
export function Bands({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lb">
        <section className="ph lb-hero">
            <Art spec={spec} />
            <div className="lb-herotype">
                <p className="lb-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
                <h1 className="lb-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
                <p className="lb-date sq d145">{INV.dateLine}</p>
            </div>
        </section>
        <div className="lb-band lb-band-a">
            <h2>فاضل على الفرح</h2>
            <div className="lb-clock">
                {[[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']].map(([v, u]) =>
                    <div key={u}><b>{v}</b><span>{u}</span></div>)}
            </div>
        </div>
        <div className="lb-split" aria-hidden="true"><i />❖<i /></div>
        <div className="lb-band">
            <h2>المكان</h2>
            <p className="lb-big">{INV.venue}</p>
            <p>{INV.area} · {INV.time}</p>
            <Map cls="lb-map" />
        </div>
        <div className="lb-split" aria-hidden="true"><i />❖<i /></div>
        <div className="lb-band lb-band-b">
            <h2>البرنامج</h2>
            <div className="lb-prog">
                {INV.program.map(([h, w]) => <div key={h}><b>{h}</b><span>{w}</span></div>)}
            </div>
        </div>
        <div className="lb-split" aria-hidden="true"><i />❖<i /></div>
        <div className="lb-band">
            <h2>حكايتنا</h2>
            {INV.story.map((s) => <p key={s}>{s}</p>)}
        </div>
        <div className="lb-split" aria-hidden="true"><i />❖<i /></div>
        <div className="lb-band lb-band-a">
            <h2>أسئلة</h2>
            <QA cls="lb-q" />
        </div>
        <div className="lb-band lb-band-rsvp">
            <p className="lb-inv">{INV.kicker[0]} {INV.kicker[1]}</p>
            <RSVP cls="lb-rsvp" onRsvp={onRsvp} />
            <p>{INV.rsvpBy}</p>
        </div>
    </article>;
}

/* 8 · ورد بيتمايل — collage. Two prints of the artwork, one taped and turned,
   the names across them, the countdown as a ring and the program as a strip. */
export function Collage({ spec, onRsvp }: P) {
    const t = useCountdown();
    const pct = Math.max(0, Math.min(1, t.d / 365));
    const R = 30, C = 2 * Math.PI * R;
    return <article className="L lh">
        <div className="lh-collage">
            <div className="ph lh-print lh-print-a">
                <Art spec={spec} />
            </div>
            <div className="lh-print lh-print-b" aria-hidden="true">
                <Art spec={spec} />
                <span className="lh-tape" />
            </div>
        </div>
        <header className="lh-head">
            <h1 className="lh-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <p className="lh-date sq d145">{INV.dateLine} · {INV.time}</p>
        </header>
        <div className="lh-ring">
            <svg viewBox="0 0 72 72" aria-hidden="true">
                <circle cx="36" cy="36" r={R} className="lh-track" />
                <circle cx="36" cy="36" r={R} className="lh-arc" strokeDasharray={`${C * pct} ${C}`} />
            </svg>
            <div className="lh-ringnum"><b>{<Flip n={t.d} />}</b><span>يوم</span></div>
            <div className="lh-hms">
                {[[<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']].map(([v, u]) =>
                    <span key={u}><b>{v}</b>{u}</span>)}
            </div>
        </div>
        <section className="lh-sec">
            <h2>المكان</h2>
            <p>{INV.venue}<br />{INV.area}</p>
            <Map cls="lh-map" />
        </section>
        <section className="lh-sec">
            <h2>البرنامج</h2>
            <div className="lh-strip">
                {INV.program.map(([h, w]) => <div key={h}><b>{h}</b><span>{w}</span></div>)}
            </div>
        </section>
        <section className="lh-sec">
            <h2>حكايتنا</h2>
            {INV.story.map((s) => <p key={s}>{s}</p>)}
        </section>
        <section className="lh-sec">
            <h2>أسئلة</h2>
            <QA cls="lh-q" />
        </section>
        <div className="lh-end">
            <RSVP cls="lh-rsvp" onRsvp={onRsvp} />
            <p>{INV.rsvpBy}</p>
        </div>
    </article>;
}

/* 9 · أنثوريوم — poster. The artwork fills the screen and stays pinned while a
   single narrow paper column carries the invitation down over it. */
export function Poster({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L li">
        <div className="li-stage">
            <div className="ph li-bg">
                <Art spec={spec} />
            </div>
        </div>
        <div className="li-col">
            <p className="li-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <h1 className="li-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <div className="li-date sq d145">
                <b>{INV.day}</b>
                <div><span>{INV.weekday}</span><span>{INV.month} {INV.year}</span><span>{INV.time}</span></div>
            </div>
            <section className="li-sec">
                <h2>فاضل على الفرح</h2>
                <ul className="li-list">
                    {([[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']] as [React.ReactNode, string][])
                        .map(([v, u]) => <li key={u}><span>{u}</span><b>{v}</b></li>)}
                </ul>
            </section>
            <section className="li-sec">
                <h2>المكان</h2>
                <p className="li-strong">{INV.venue}</p>
                <p>{INV.area}</p>
                <p className="li-note">{INV.mapNote}</p>
                <Map cls="li-map" />
            </section>
            <section className="li-sec">
                <h2>البرنامج</h2>
                {INV.program.map(([h, w], i) => <p className="li-prog" key={h}>
                    <b>{ar(i + 1)}</b><span>{w}</span><em>{h}</em>
                </p>)}
            </section>
            <section className="li-sec">
                <h2>حكايتنا</h2>
                {INV.story.map((s) => <p key={s}>{s}</p>)}
            </section>
            <section className="li-sec">
                <h2>أسئلة</h2>
                <QA cls="li-q" />
            </section>
            <div className="li-end">
                <RSVP cls="li-rsvp" onRsvp={onRsvp} />
                <p className="li-note">{INV.rsvpBy}</p>
            </div>
        </div>
    </article>;
}

/* 10 · القاعة الكبيرة — a seated-dinner card: an artwork band on top, then one
   bordered card laid like a menu, the program running on dotted leaders. */
export function MenuCard({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lme">
        <div className="ph lme-hero"><Art spec={spec} /></div>
        <div className="lme-card">
            <p className="lme-kicker">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <h1 className="lme-names"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <p className="lme-date">{INV.dateLine} · {INV.time}</p>
            <div className="lme-rule" aria-hidden="true"><i /></div>
            <section className="lme-sec">
                <h2>البرنامج</h2>
                {INV.program.map(([h, w]) => <p className="lme-line" key={h}><span>{w}</span><b>{h}</b></p>)}
            </section>
            <div className="lme-rule" aria-hidden="true"><i /></div>
            <section className="lme-sec">
                <h2>فاضل على الفرح</h2>
                <p className="lme-clock">{<Flip n={t.d} />} يوم / {<Flip n={t.h} />} ساعة / {<Flip n={t.m} />} دقيقة / {<Flip n={t.s} />} ثانية</p>
            </section>
            <div className="lme-rule" aria-hidden="true"><i /></div>
            <section className="lme-sec">
                <h2>المكان</h2>
                <p>{INV.venue}، {INV.area}</p>
                <p className="lme-note">{INV.mapNote}</p>
                <Map cls="lme-map" />
            </section>
            <div className="lme-rule" aria-hidden="true"><i /></div>
            <section className="lme-sec">
                <h2>حكايتنا</h2>
                {INV.story.map((x) => <p key={x}>{x}</p>)}
            </section>
            <div className="lme-rule" aria-hidden="true"><i /></div>
            <section className="lme-sec">
                <h2>أسئلة</h2>
                <QA cls="lme-q" />
            </section>
            <div className="lme-end">
                <RSVP cls="lme-rsvp" onRsvp={onRsvp} />
                <p className="lme-note">{INV.rsvpBy}</p>
            </div>
        </div>
    </article>;
}

/* 11 · البالروم — curtain call into a mosaic: a full-screen curtain and
   chandelier with the names low over the table, then the invitation as a grid
   of bordered cells. */
export function Mosaic({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lbm">
        <section className="ph lbm-hero">
            <Art spec={spec} />
            <div className="lbm-type">
                <p className="lbm-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
                <h1 className="lbm-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
                <p className="lbm-date sq d145">{INV.dateLine}</p>
            </div>
        </section>
        <div className="lbm-grid">
            <div className="lbm-cell">
                <h2>فاضل على الفرح</h2>
                <div className="lbm-count">
                    {([[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']] as [React.ReactNode, string][])
                        .map(([v, u]) => <span key={u}><b>{v}</b>{u}</span>)}
                </div>
            </div>
            <div className="lbm-cell">
                <h2>المكان</h2>
                <p>{INV.venue}</p>
                <p>{INV.area} · {INV.time}</p>
                <Map cls="lbm-map" />
            </div>
            <div className="lbm-cell lbm-wide">
                <h2>البرنامج</h2>
                <div className="lbm-prog">
                    {INV.program.map(([h, w]) => <p key={h}><b>{h}</b><span>{w}</span></p>)}
                </div>
            </div>
            <div className="lbm-cell lbm-wide">
                <h2>حكايتنا</h2>
                {INV.story.map((x) => <p key={x}>{x}</p>)}
            </div>
            <div className="lbm-cell lbm-wide">
                <h2>أسئلة</h2>
                <QA cls="lbm-q" />
            </div>
            <div className="lbm-cell lbm-wide lbm-rsvpcell">
                <RSVP cls="lbm-rsvp" onRsvp={onRsvp} />
                <p>{INV.rsvpBy}</p>
            </div>
        </div>
    </article>;
}

/* 12 · ذكرى العيلة — letterpress: a printed border round the whole page, the
   artwork set as an oval print, numbered sections and stamped countdown. */
export function Letterpress({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lhe">
        <div className="lhe-frame">
            <p className="lhe-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <h1 className="lhe-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <div className="ph lhe-print"><Art spec={spec} /><span className="lhe-slot">صورتكم هنا</span></div>
            <p className="lhe-date">{INV.dateLine} · {INV.time}</p>
            <div className="lhe-stamps">
                {([[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']] as [React.ReactNode, string][])
                    .map(([v, u]) => <span key={u}><b>{v}</b>{u}</span>)}
            </div>
            <section className="lhe-sec"><h2><b>١</b> المكان</h2>
                <p>{INV.venue}، {INV.area}</p>
                <p className="lhe-note">{INV.mapNote}</p>
                <Map cls="lhe-map" />
            </section>
            <section className="lhe-sec"><h2><b>٢</b> البرنامج</h2>
                {INV.program.map(([h, w]) => <p className="lhe-line" key={h}><b>{h}</b><span>{w}</span></p>)}
            </section>
            <section className="lhe-sec"><h2><b>٣</b> حكايتنا</h2>
                {INV.story.map((x) => <p key={x}>{x}</p>)}
            </section>
            <section className="lhe-sec"><h2><b>٤</b> أسئلة</h2>
                <QA cls="lhe-q" />
            </section>
            <div className="lhe-end">
                <RSVP cls="lhe-rsvp" onRsvp={onRsvp} />
                <p className="lhe-note">{INV.rsvpBy}</p>
            </div>
        </div>
    </article>;
}

/* 13 · تايبوغرافي — type first. Almost nothing but type: the names against a
   tall date block, then labelled rows on a white page. */
export function TypeFirst({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L ltf">
        <div className="ph ltf-band"><Art spec={spec} /></div>
        <div className="ltf-body">
            <p className="ltf-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <div className="ltf-head">
                <h1 className="ltf-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
                <div className="ltf-date">
                    <b>{INV.day}</b><span>{INV.month}</span><span>{INV.year}</span>
                </div>
            </div>
            <p className="ltf-when">{INV.weekday} · {INV.time}</p>
            <div className="ltf-rule" aria-hidden="true" />
            <p className="ltf-clock">{<Flip n={t.d} />} يوم · {<Flip n={t.h} />} ساعة · {<Flip n={t.m} />} دقيقة · {<Flip n={t.s} />} ثانية</p>
            <div className="ltf-rule" aria-hidden="true" />
            <section className="ltf-row">
                <h2>المكان</h2>
                <p>{INV.venue}، {INV.area}</p>
                <Map cls="ltf-map" />
            </section>
            <section className="ltf-row">
                <h2>البرنامج</h2>
                {INV.program.map(([h, w]) => <p className="ltf-line" key={h}><span>{w}</span><b>{h}</b></p>)}
            </section>
            <section className="ltf-row">
                <h2>حكايتنا</h2>
                {INV.story.map((x) => <p key={x}>{x}</p>)}
            </section>
            <section className="ltf-row">
                <h2>أسئلة</h2>
                <QA cls="ltf-q" />
            </section>
            <div className="ltf-end">
                <RSVP cls="ltf-rsvp" onRsvp={onRsvp} />
                <p className="ltf-note">{INV.rsvpBy}</p>
            </div>
        </div>
    </article>;
}

/* 14 · حبر حديث — an index. The design's own paper runs under the whole page
   and the invitation reads as a labelled specification. */
export function IndexSheet({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lix" style={{ backgroundImage: `url(${spec.art})` }}>
        <div className="lix-in">
            <header className="lix-head">
                <h1 className="lix-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
                <p className="lix-sub sq d145">{INV.kicker[0]} {INV.kicker[1]}</p>
            </header>
            <dl className="lix-list">
                <div><dt>الموعد</dt><dd>{INV.weekday} {INV.day} {INV.month} {INV.year} · {INV.time}</dd></div>
                <div><dt>فاضل</dt><dd>{<Flip n={t.d} />} يوم · {<Flip n={t.h} />} ساعة · {<Flip n={t.m} />} دقيقة · {<Flip n={t.s} />} ثانية</dd></div>
                <div><dt>المكان</dt><dd>{INV.venue}، {INV.area}<br /><Map cls="lix-map" /></dd></div>
                <div><dt>البرنامج</dt><dd>
                    {INV.program.map(([h, w]) => <span className="lix-line" key={h}>{w}<b>{h}</b></span>)}
                </dd></div>
                <div><dt>حكايتنا</dt><dd>{INV.story.map((x) => <p key={x}>{x}</p>)}</dd></div>
                <div><dt>أسئلة</dt><dd><QA cls="lix-q" /></dd></div>
            </dl>
            <div className="lix-end">
                <RSVP cls="lix-rsvp" onRsvp={onRsvp} />
                <p className="lix-note">{INV.rsvpBy}</p>
            </div>
        </div>
    </article>;
}

/* 15 · سُحُب — a medallion. The countdown sits in a ring at the centre of the
   page and the invitation gathers round it. */
export function Medallion({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lmd">
        <div className="ph lmd-top"><Art spec={spec} /></div>
        <header className="lmd-head">
            <p className="lmd-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <h1 className="lmd-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <p className="lmd-date sq d145">{INV.dateLine} · {INV.time}</p>
        </header>
        <div className="lmd-medal" aria-label="الوقت الباقي">
            <div className="lmd-ring">
                {([[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']] as [React.ReactNode, string][])
                    .map(([v, u]) => <span key={u}><b>{v}</b>{u}</span>)}
            </div>
        </div>
        <section className="lmd-sec">
            <h2>المكان</h2>
            <p>{INV.venue}<br />{INV.area}</p>
            <Map cls="lmd-map" />
        </section>
        <section className="lmd-sec">
            <h2>البرنامج</h2>
            {INV.program.map(([h, w]) => <p className="lmd-line" key={h}><span>{w}</span><b>{h}</b></p>)}
        </section>
        <section className="lmd-sec">
            <h2>حكايتنا</h2>
            {INV.story.map((x) => <p key={x}>{x}</p>)}
        </section>
        <section className="lmd-sec">
            <h2>أسئلة</h2>
            <QA cls="lmd-q" />
        </section>
        <div className="lmd-end">
            <RSVP cls="lmd-rsvp" onRsvp={onRsvp} />
            <p className="lmd-note">{INV.rsvpBy}</p>
        </div>
    </article>;
}

/* 16 · بسيط — a spine. One continuous rule runs down the page and every part of
   the invitation hangs off it, marked with a dot. */
export function Spine({ spec, onRsvp }: P) {
    const t = useCountdown();
    const items: [string, React.ReactNode][] = [
        ['الموعد', <p key="d" className="lmr-big">{INV.weekday} {INV.day} {INV.month} {INV.year}<br /><span>{INV.time}</span></p>],
        ['فاضل على الفرح', <p key="c" className="lmr-count">
            {[[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']].map(([v, u]) =>
                <span key={u}><b>{v}</b>{u}</span>)}
        </p>],
        ['المكان', <div key="p"><p>{INV.venue}<br />{INV.area}</p><Map cls="lmr-map" /></div>],
        ['البرنامج', <div key="g">{INV.program.map(([h, w]) =>
            <p className="lmr-line" key={h}><span>{w}</span><b>{h}</b></p>)}</div>],
        ['حكايتنا', <div key="s">{INV.story.map((x) => <p key={x}>{x}</p>)}</div>],
        ['أسئلة', <QA key="q" cls="lmr-q" />],
    ];
    return <article className="L lmr">
        <div className="ph lmr-top"><Art spec={spec} /></div>
        <header className="lmr-head">
            <p className="lmr-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <h1 className="lmr-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
        </header>
        <div className="lmr-spine">
            {items.map(([title, body], i) => <section className="lmr-sec" key={title}>
                <h2><em>{ar(i + 1)}</em>{title}</h2>
                {body}
            </section>)}
        </div>
        <div className="lmr-end">
            <RSVP cls="lmr-rsvp" onRsvp={onRsvp} />
            <p className="lmr-note">{INV.rsvpBy}</p>
        </div>
    </article>;
}

/* 17 · عهد البحيرة — a sheet. The artwork stands as the whole opening, then a
   rounded sheet slides up over it and carries the invitation. */
export function Sheet({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lsh">
        <div className="ph lsh-hero"><Art spec={spec} /></div>
        <div className="lsh-sheet">
            <p className="lsh-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <h1 className="lsh-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <p className="lsh-date sq d145">{INV.dateLine} · {INV.time}</p>
            <div className="lsh-clock">
                {([[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']] as [React.ReactNode, string][])
                    .map(([v, u]) => <div key={u}><b>{v}</b><span>{u}</span></div>)}
            </div>
            <section className="lsh-sec">
                <h2>المكان</h2>
                <p>{INV.venue}، {INV.area}</p>
                <Map cls="lsh-map" />
            </section>
            <section className="lsh-sec">
                <h2>البرنامج</h2>
                {INV.program.map(([h, w]) => <p className="lsh-line" key={h}><span>{w}</span><b>{h}</b></p>)}
            </section>
            <section className="lsh-sec">
                <h2>حكايتنا</h2>
                {INV.story.map((x) => <p key={x}>{x}</p>)}
            </section>
            <section className="lsh-sec">
                <h2>أسئلة</h2>
                <QA cls="lsh-q" />
            </section>
            <div className="lsh-end">
                <RSVP cls="lsh-rsvp" onRsvp={onRsvp} />
                <p className="lsh-note">{INV.rsvpBy}</p>
            </div>
        </div>
    </article>;
}

/* 18 · أمالفي — a balcony. The artwork frames the page top and bottom, the
   invitation runs between them and the reply sits on the balustrade. */
export function Balcony({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lbc">
        <div className="ph lbc-top"><Art spec={spec} /></div>
        <div className="lbc-body">
            <p className="lbc-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <h1 className="lbc-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <p className="lbc-date sq d145">{INV.dateLine}</p>
            <div className="lbc-rule" aria-hidden="true" />
            <p className="lbc-clock">{<Flip n={t.d} />} يوم · {<Flip n={t.h} />} ساعة · {<Flip n={t.m} />} دقيقة · {<Flip n={t.s} />} ثانية</p>
            <div className="lbc-rule" aria-hidden="true" />
            <section className="lbc-sec">
                <h2>المكان</h2>
                <p>{INV.venue}<br />{INV.area} · {INV.time}</p>
                <Map cls="lbc-map" />
            </section>
            <section className="lbc-sec">
                <h2>البرنامج</h2>
                <div className="lbc-prog">
                    {INV.program.map(([h, w]) => <p key={h}><b>{h}</b><span>{w}</span></p>)}
                </div>
            </section>
            <section className="lbc-sec">
                <h2>حكايتنا</h2>
                {INV.story.map((x) => <p key={x}>{x}</p>)}
            </section>
            <section className="lbc-sec">
                <h2>أسئلة</h2>
                <QA cls="lbc-q" />
            </section>
        </div>
        <div className="lbc-foot">
            <div className="ph lbc-sea"><Art spec={spec} /></div>
            <div className="lbc-reply">
                <RSVP cls="lbc-rsvp" onRsvp={onRsvp} />
                <p>{INV.rsvpBy}</p>
            </div>
        </div>
    </article>;
}

/* 19 · لبس الدبل — a wide close-up over a ledger. The artwork runs as a cinema
   band, the names sit under it, and every part of the invitation is a numbered
   line in a ledger. */
export function Ledger({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L llg">
        <div className="ph llg-hero"><Art spec={spec} /></div>
        <header className="llg-head">
            <h1 className="llg-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <p className="llg-sub sq d145">{INV.kicker[0]} {INV.kicker[1]} · {INV.dateLine}</p>
        </header>
        <div className="llg-ledger">
            <section className="llg-row">
                <em>١</em>
                <div>
                    <h2>المكان</h2>
                    <p>{INV.venue}، {INV.area} · {INV.time}</p>
                    <Map cls="llg-map" />
                </div>
            </section>
            <section className="llg-row">
                <em>٢</em>
                <div>
                    <h2>البرنامج</h2>
                    {INV.program.map(([h, w]) => <p className="llg-line" key={h}><span>{w}</span><b>{h}</b></p>)}
                </div>
            </section>
            <section className="llg-row">
                <em>٣</em>
                <div>
                    <h2>حكايتنا</h2>
                    {INV.story.map((x) => <p key={x}>{x}</p>)}
                </div>
            </section>
            <section className="llg-row">
                <em>٤</em>
                <div>
                    <h2>أسئلة</h2>
                    <QA cls="llg-q" />
                </div>
            </section>
        </div>
        <div className="llg-strip">
            <span>فاضل على الفرح</span>
            <div>
                {([[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']] as [React.ReactNode, string][])
                    .map(([v, u]) => <p key={u}><b>{v}</b>{u}</p>)}
            </div>
        </div>
        <div className="llg-end">
            <RSVP cls="llg-rsvp" onRsvp={onRsvp} />
            <p className="llg-note">{INV.rsvpBy}</p>
        </div>
    </article>;
}

/* 20 · جنينة الليل — a pull quote. The page opens on type, the story runs large
   as a quotation, the program is a timeline and the artwork closes the page. */
export function PullQuote({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lpq">
        <header className="lpq-head">
            <p className="lpq-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <h1 className="lpq-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <p className="lpq-date sq d145">{INV.dateLine} · {INV.time}</p>
        </header>
        <div className="lpq-count">
            {([[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']] as [React.ReactNode, string][])
                .map(([v, u]) => <div key={u}><b>{v}</b><span>{u}</span></div>)}
        </div>
        <blockquote className="lpq-quote">
            <p>{INV.story[0]}</p>
            <p className="lpq-quote-b">{INV.story[1]}</p>
        </blockquote>
        <section className="lpq-sec">
            <h2>البرنامج</h2>
            <div className="lpq-track">
                {INV.program.map(([h, w]) => <div key={h}><i /><b>{h}</b><span>{w}</span></div>)}
            </div>
        </section>
        <section className="lpq-sec">
            <h2>المكان</h2>
            <p>{INV.venue}<br />{INV.area}</p>
            <Map cls="lpq-map" />
        </section>
        <section className="lpq-sec">
            <h2>أسئلة</h2>
            <QA cls="lpq-q" />
        </section>
        <div className="ph lpq-band"><Art spec={spec} /></div>
        <div className="lpq-end">
            <RSVP cls="lpq-rsvp" onRsvp={onRsvp} />
            <p className="lpq-note">{INV.rsvpBy}</p>
        </div>
    </article>;
}

/* 21 · فوتو بوث — a contact sheet. The strip is the hero, the countdown sits in
   four little frames, and every section is a line on the dark card. */
export function Contact({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lcs">
        <div className="ph lcs-band"><Art spec={spec} />
            <div className="lcs-strip" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => <span className="lcs-frame" key={i}><b>صورتكم هنا</b></span>)}
            </div>
        </div>
        <header className="lcs-head">
            <p className="lcs-kicker sq d95">{INV.kicker[0]} {INV.kicker[1]}</p>
            <h1 className="lcs-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <p className="lcs-date sq d145">{INV.dateLine} · {INV.time}</p>
        </header>
        <div className="lcs-rule" />
        <div className="lcs-frames">
            {([[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']] as [React.ReactNode, string][])
                .map(([v, u]) => <div key={u}><b>{v}</b><span>{u}</span></div>)}
        </div>
        <section className="lcs-sec">
            <h2>المكان</h2>
            <p>{INV.venue}<br />{INV.area}</p>
            <p className="lcs-note">{INV.mapNote}</p>
            <Map cls="lcs-map" />
        </section>
        <section className="lcs-sec">
            <h2>البرنامج</h2>
            <div className="lcs-prog">
                {INV.program.map(([h, w]) => <p key={h}><span>{h}</span><b>{w}</b></p>)}
            </div>
        </section>
        <section className="lcs-sec">
            <h2>حكايتنا</h2>
            {INV.story.map((x) => <p className="lcs-story" key={x}>{x}</p>)}
        </section>
        <section className="lcs-sec">
            <h2>أسئلة</h2>
            <QA cls="lcs-q" />
        </section>
        <div className="lcs-end">
            <RSVP cls="lcs-rsvp" onRsvp={onRsvp} />
            <p className="lcs-note">{INV.rsvpBy}</p>
        </div>
    </article>;
}


/* 22 · مشوار العروسين — the painting takes the whole top of the page and the
   invitation follows it down the road: numbered stops strung along a dashed
   line, the date read as an odometer, the map as the last turn-off. */
export function RoadTrip({ spec, onRsvp }: P) {
    const t = useCountdown();
    const stops: [string, React.ReactNode][] = [
        ['المكان', <div key="p"><p>{INV.venue}<br />{INV.area}</p><p className="lrd-note">{INV.mapNote}</p><Map cls="lrd-map" /></div>],
        ['البرنامج', <div key="g">{INV.program.map(([h, w]) => <p className="lrd-line" key={h}><b>{h}</b><span>{w}</span></p>)}</div>],
        ['حكايتنا', <div key="s">{INV.story.map((x) => <p key={x}>{x}</p>)}</div>],
        ['أسئلة', <QA key="q" cls="lrd-q" />],
    ];
    return <article className="L lrd">
        <header className="lrd-head">
            <p className="lrd-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <h1 className="lrd-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <p className="lrd-date sq d145">{INV.dateLine} · {INV.time}</p>
        </header>
        <figure className="ph lrd-photo"><Art spec={spec} /></figure>
        <div className="lrd-band" aria-hidden="true">
            <span>{INV.dateLine}</span>
        </div>
        <div className="lrd-odo">
            <p className="lrd-odo-lab">فاضل على المشوار</p>
            <div className="lrd-odo-row">
                {([[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']] as [React.ReactNode, string][])
                    .map(([v, u]) => <span key={u}><b>{v}</b>{u}</span>)}
            </div>
        </div>
        <div className="lrd-road">
            {stops.map(([title, body], i) => <section className="lrd-stop" key={title}>
                <h2><em>{ar(i + 1)}</em>{title}</h2>
                {body}
            </section>)}
        </div>
        <div className="lrd-end">
            <RSVP cls="lrd-rsvp" onRsvp={onRsvp} />
            <p className="lrd-note">{INV.rsvpBy}</p>
        </div>
    </article>;
}

/* 23 · زهرة بارزة — one embossed frame holds the page. The oval is the couple's
   own picture slot, the names sit under the frame, and everything below runs
   centred in a single narrow column. */
export function OvalFrame({ spec, onRsvp }: P) {
    const t = useCountdown();
    return <article className="L lov">
        <div className="lov-frame">
            <Art spec={spec} cls="lov-art" />
            <div className="lov-slot"><span>صورتكم هنا</span></div>
        </div>
        <header className="lov-head">
            <p className="lov-kicker sq d95">{INV.kicker[0]}<br />{INV.kicker[1]}</p>
            <h1 className="lov-names sq d115"><span>{INV.groom}</span><i>و</i><span>{INV.bride}</span></h1>
            <p className="lov-date sq d145">{INV.dateLine} · {INV.time}</p>
        </header>
        <div className="lov-count">
            {([[<Flip n={t.d} />, 'يوم'], [<Flip n={t.h} />, 'ساعة'], [<Flip n={t.m} />, 'دقيقة'], [<Flip n={t.s} />, 'ثانية']] as [React.ReactNode, string][])
                .map(([v, u]) => <span key={u}><b>{v}</b>{u}</span>)}
        </div>
        <section className="lov-sec">
            <h2>المكان</h2>
            <p>{INV.venue}<br />{INV.area}</p>
            <p className="lov-note">{INV.mapNote}</p>
            <Map cls="lov-map" />
        </section>
        <section className="lov-sec">
            <h2>البرنامج</h2>
            {INV.program.map(([h, w]) => <p className="lov-line" key={h}><b>{h}</b><span>{w}</span></p>)}
        </section>
        <section className="lov-sec">
            <h2>حكايتنا</h2>
            {INV.story.map((x) => <p key={x}>{x}</p>)}
        </section>
        <section className="lov-sec">
            <h2>أسئلة</h2>
            <QA cls="lov-q" />
        </section>
        <div className="lov-end">
            <RSVP cls="lov-rsvp" onRsvp={onRsvp} />
            <p className="lov-note">{INV.rsvpBy}</p>
        </div>
    </article>;
}

export const LAYOUTS: Record<string, (p: P) => React.JSX.Element> = {
    long: LongPanel, split: SplitRail, cards: CardsDeck, ceremonial: Ceremonial,
    magazine: Magazine, arch: Arch, bands: Bands, collage: Collage, poster: Poster, menu: MenuCard, mosaic: Mosaic, letterpress: Letterpress, typefirst: TypeFirst, index: IndexSheet, medallion: Medallion, spine: Spine, sheet: Sheet, balcony: Balcony, ledger: Ledger, pullquote: PullQuote, contact: Contact, road: RoadTrip, oval: OvalFrame,
};

export type { Tick };
