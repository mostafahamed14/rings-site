import React, { useEffect, useState } from 'react';
import './designs.css';
import { DESIGNS, type DesignSpec } from './designs';

/** Sample copy for the gallery: the same couple, date and place the site uses. */
const SAMPLE = {
    groom: 'أحمد',
    bride: 'سارة',
    kicker: ['يسعدنا أن ندعوكم', 'لحضور حفل زفافنا'],
    date: 'الجمعة ١٢ فبراير ٢٠٢٧',
    time: '٨:٠٠ مساءً',
    venue: ['قاعة الماسة، مدينة النصر', 'القاهرة'],
    program: [
        ['٧:٣٠', 'استقبال الضيوف'],
        ['٨:٠٠', 'الزفة'],
        ['٩:٠٠', 'العشاء'],
    ],
};

const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const ar = (v: number | string) => String(v).replace(/[0-9]/g, (d) => AR[Number(d)]);

function useCountdown() {
    const target = new Date('2027-02-12T20:00:00+02:00').getTime();
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
        const id = window.setInterval(() => setNow(Date.now()), 1000);
        return () => window.clearInterval(id);
    }, []);
    const left = Math.max(0, target - now);
    const s = Math.floor(left / 1000);
    return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

/** Arabic script sets heavier than the Latin it replaces, so it is trimmed a little
to sit in the same space. */
const NAME_TRIM = 0.88;

export function DesignPage({ slug, onBack }: { slug: string; onBack?: () => void }) {
    const spec: DesignSpec = DESIGNS[slug] ?? DESIGNS.white_garden;
    const tick = useCountdown();
    const top = (k: string) => ({ top: ((spec.tops[k] ?? 0.5) * 100).toFixed(2) + '%' });
    const stack = spec.layout === 'stacked';

    return <div className={'dsg dsg-' + spec.slug} dir="rtl" lang="ar"
        style={{
            ['--paper' as string]: spec.paper,
            ['--ink' as string]: spec.ink,
            ['--accent' as string]: spec.accent,
            ['--dsg-display' as string]: spec.font === 'ruqaa' ? '"Aref Ruqaa", serif' : '"Amiri", serif',
            ['--dsg-body' as string]: spec.font === 'ruqaa' ? '"Amiri", serif' : '"Almarai", sans-serif',
            ['--dsg-name' as string]: ((spec.nameSize ?? 16) * NAME_TRIM).toFixed(2) + 'cqw',
        }}>
        <section className="dsg-stage" style={{ aspectRatio: `${spec.w} / ${spec.h}` }}>
            <img className="dsg-art" src={spec.art} alt="" loading="eager" decoding="async" />
            <div className="dsg-type">
                <p className="dsg-kicker" style={top('kicker')}>{SAMPLE.kicker[0]}<br />{SAMPLE.kicker[1]}</p>
                {stack ? <>
                    <p className="dsg-name" style={top('name1')}>{SAMPLE.groom}</p>
                    <p className="dsg-join" style={top('join')}>و</p>
                    <p className="dsg-name" style={top('name2')}>{SAMPLE.bride}</p>
                </> : <p className="dsg-names" style={top('names')}>
                    <span>{SAMPLE.groom}</span><i>و</i><span>{SAMPLE.bride}</span>
                </p>}
                <p className="dsg-date" style={top('date')}>{SAMPLE.date}</p>
                <p className="dsg-venue" style={top('venue')}>{SAMPLE.venue[0]}<br />{SAMPLE.venue[1]}</p>
            </div>
        </section>

        <section className="dsg-body">
            <p className="dsg-eyebrow">فاضل على الفرح</p>
            <div className="dsg-clock">
                {[[ar(tick.d), 'يوم'], [ar(tick.h), 'ساعة'], [ar(tick.m), 'دقيقة'], [ar(tick.s), 'ثانية']].map(([v, u]) =>
                    <div key={u}><b>{v}</b><span>{u}</span></div>)}
            </div>
            <p className="dsg-place">{SAMPLE.venue[0]}</p>
            <p className="dsg-place-sub">{SAMPLE.venue[1]} · {SAMPLE.time}</p>
            <p className="dsg-eyebrow">البرنامج</p>
            <div className="dsg-program">
                {SAMPLE.program.map(([t, what]) => <p key={t}><span>{t}</span>{what}</p>)}
            </div>
            <p className="dsg-eyebrow">هتنوّرونا؟</p>
            <a className="dsg-cta" href="#d/" onClick={(e) => { e.preventDefault(); onBack?.(); }}>ابعت الرد على واتساب</a>
            <p className="dsg-note">دعوة على لينك واحد، بتفتح على الموبايل</p>
        </section>
    </div>;
}
