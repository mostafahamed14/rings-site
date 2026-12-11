import React from 'react';
import './motion.css';
import type { DesignSpec } from './designs';

/**
 * Openings, second pass. One invented gesture per design, each taken from what
 * that design actually is: a gate opens onto a garden, ink bleeds into paper,
 * type is struck letter by letter, a pearl takes the light, petals open in
 * depth. No two pages share a mechanic.
 *
 * House rules: transform and opacity only, real easing (spring or a hand tuned
 * curve), each element arrives on its own small delay, the whole thing is over
 * inside 2.5s, and reduced motion switches it all off.
 */
const LINE = 'ألف مبروك على الدعوة';
type O = { spec: DesignSpec };

/** a rose worked as one continuous spiral, so it can be drawn stroke by stroke */
const spiral = (cx: number, cy: number, r: number, turns = 2.1, steps = 52) => {
    let d = '';
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const a = t * Math.PI * 2 * turns;
        const rad = r * (1 - t * 0.88);
        d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rad).toFixed(1) + ' ' + (cy + Math.sin(a) * rad).toFixed(1);
    }
    return d;
};

const petal = 'M0 0 C -11 -13 -13 -32 0 -46 C 13 -32 11 -13 0 0 Z';

const Line = ({ cls = '' }: { cls?: string }) => <p className={'mv-line ' + cls}>{LINE}</p>;

/* 1 · جنينة بيضا — a garden gate swings open and the path leads in. */
export function MvGate({ }: O) {
    return <div className="mv mv-gate" aria-hidden="true">
        <span className="mv-hedge mv-hedge-l" /><span className="mv-hedge mv-hedge-r" />
        <span className="mv-path" />
        <i className="mv-leaf mv-leaf-l" /><i className="mv-leaf mv-leaf-r" />
        <Line cls="mv-gate-line" />
    </div>;
}

/* 2 · نقش الورد — the vine draws itself from the stem out, roses open in turn. */
const ROSES = [[92, 250, 30], [268, 190, 24], [140, 470, 34], [282, 430, 26], [196, 640, 30]];
export function MvVine({ }: O) {
    return <div className="mv mv-vine" aria-hidden="true">
        <svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">
            <path className="mv-stem" d="M195 844 C 150 690, 250 600, 196 470 C 150 350, 250 300, 195 180 C 175 120, 190 90, 195 60" />
            <path className="mv-branch mv-b1" d="M196 470 C 160 450, 120 470, 96 500" />
            <path className="mv-branch mv-b2" d="M195 300 C 240 280, 275 290, 300 320" />
            <path className="mv-branch mv-b3" d="M196 640 C 150 620, 110 630, 84 660" />
            <path className="mv-branch mv-b4" d="M195 180 C 240 160, 268 170, 292 196" />
            {ROSES.map(([x, y, r], i) => <path key={i} className="mv-rose" style={{ ['--i' as string]: i }}
                d={spiral(x, y, r)} />)}
        </svg>
        <Line cls="mv-bloom" />
    </div>;
}

/* 3 · نَفَس البيبي — a cloud of tiny blossoms comes forward out of depth. */
const PUFFS = [[70, 210, 0.7], [130, 150, 1], [210, 120, 0.55], [290, 175, 0.9], [330, 250, 0.6],
    [95, 330, 0.85], [180, 290, 1.1], [265, 330, 0.7], [60, 470, 1], [150, 430, 0.6],
    [245, 480, 0.95], [325, 430, 0.7], [110, 590, 0.8], [215, 610, 1], [300, 570, 0.6]];
export function MvPuffs({ }: O) {
    return <div className="mv mv-puffs" aria-hidden="true">
        {PUFFS.map(([x, y, s], i) => <span key={i} className="mv-puff"
            style={{ ['--x' as string]: x, ['--y' as string]: y, ['--s' as string]: s, ['--i' as string]: i }} />)}
        <Line cls="mv-puff-line" />
    </div>;
}

/* 4 · الكالا — the lily trumpet unfurls in real depth, petal over petal. */
export function MvLily({ }: O) {
    return <div className="mv mv-lily" aria-hidden="true">
        <span className="mv-stamen" />
        {[0, 1, 2, 3, 4].map((i) => <span key={i} className="mv-petal" style={{ ['--i' as string]: i }}>
            <svg viewBox="-16 -50 32 52"><path d={petal} /></svg>
        </span>)}
        <Line cls="mv-lily-line" />
    </div>;
}

/* 5 · اللؤلؤة — light travels over the pearl and lands on the names. */
export function MvPearl({ }: O) {
    return <div className="mv mv-pearl" aria-hidden="true">
        <span className="mv-orb"><i className="mv-spec" /></span>
        <span className="mv-sheen" />
        <Line cls="mv-pearl-line" />
    </div>;
}

/* 6 · الورد الأبيض — a garland is drawn from both ends and meets over the names. */
export function MvGarland({ }: O) {
    return <div className="mv mv-garland" aria-hidden="true">
        <svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">
            <path className="mv-gar mv-gar-l" d="M-10 430 C 60 430, 105 300, 195 262" />
            <path className="mv-gar mv-gar-r" d="M400 430 C 330 430, 285 300, 195 262" />
            {[[98, 392, 0], [140, 312, 1], [250, 312, 2], [292, 392, 3], [195, 256, 4]].map(([x, y, i]) =>
                <circle key={i} className="mv-bud" style={{ ['--i' as string]: i }} cx={x} cy={y} r={9} />)}
        </svg>
        <Line cls="mv-gar-line" />
    </div>;
}

/* 7 · الورد المتمايل — eight petals rotate open from the bud, one after another. */
export function MvPetals({ }: O) {
    return <div className="mv mv-petals" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <span key={i} className="mv-opetal" style={{ ['--i' as string]: i }}>
            <svg viewBox="-16 -50 32 52"><path d={petal} /></svg>
        </span>)}
        <Line cls="mv-petals-line" />
    </div>;
}

/* 8 · ورد بيتمايل — petals fall, drift and settle, then the page opens under them. */
const FALL = [[40, 0.9, 0], [110, 0.6, 1], [175, 1, 2], [240, 0.7, 3], [300, 0.95, 4], [350, 0.65, 5],
    [75, 0.5, 6], [205, 0.8, 7], [330, 1, 8]];
export function MvFall({ }: O) {
    return <div className="mv mv-fall" aria-hidden="true">
        {FALL.map(([x, s, i], k) => <span key={k} className="mv-fpetal"
            style={{ ['--x' as string]: x, ['--s' as string]: s, ['--i' as string]: k }} />)}
        <Line cls="mv-fall-line" />
    </div>;
}

/* 9 · ذكرى العيلة — ink bleeds into the paper from the middle out, then the words press in. */
export function MvInk({ }: O) {
    return <div className="mv mv-ink" aria-hidden="true">
        <span className="mv-bleed" /><span className="mv-bleed mv-bleed2" /><span className="mv-bleed mv-bleed3" />
        <Line cls="mv-ink-line" />
    </div>;
}

/* 10 · تايبوغرافي — every letter is struck like type, one after another. */
export function MvType({ }: O) {
    const chars = Array.from(LINE);
    return <div className="mv mv-type" aria-hidden="true">
        <i className="mv-rule" />
        <p className="mv-type-line">{chars.map((c, i) =>
            <span key={i} style={{ ['--i' as string]: i }}>{c === ' ' ? '\u00a0' : c}</span>)}</p>
    </div>;
}

/* 11 · سُحُب — the clouds drift apart on two depths and the words are behind them. */
export function MvClouds({ }: O) {
    return <div className="mv mv-clouds" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className={'mv-cloud mv-c' + i} />)}
        <Line cls="mv-cloud-line" />
    </div>;
}

/* 12 · مودرن إنك — ink drops land on the page and spread into the ruled lines. */
export function MvDrops({ }: O) {
    return <div className="mv mv-drops" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => <i key={i} className="mv-drop" style={{ ['--i' as string]: i }} />)}
        <Line cls="mv-drops-line" />
    </div>;
}

/* 13 · مينيمال — one hairline draws the whole composition and closes on itself. */
export function MvHair({ }: O) {
    return <div className="mv mv-hair" aria-hidden="true">
        <svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">
            <path className="mv-hair-p" d="M62 780 L62 300 C 62 176, 142 126, 195 126 C 248 126, 328 176, 328 300 L328 780" />
        </svg>
        <Line cls="mv-hair-line" />
    </div>;
}

/* 14 · ليكسايد — the water ripples out and the words settle into their reflection. */
export function MvRipple({ }: O) {
    return <div className="mv mv-ripple" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => <span key={i} className="mv-ring" style={{ ['--i' as string]: i }} />)}
        <span className="mv-water" />
        <Line cls="mv-ripple-line" />
    </div>;
}

/* 15 · أمالفي — the shutters swing on a real perspective and light spills through. */
export function MvShutters({ }: O) {
    return <div className="mv mv-shutters" aria-hidden="true">
        <span className="mv-spill" />
        <i className="mv-shut mv-shut-l" /><i className="mv-shut mv-shut-r" />
        <Line cls="mv-shut-line" />
    </div>;
}

/* 16 · تبادل الخواتم — two rings roll in, interlock, and a seal of light passes over. */
export function MvRings({ }: O) {
    return <div className="mv mv-rings" aria-hidden="true">
        <i className="mv-band mv-band-l" /><i className="mv-band mv-band-r" />
        <span className="mv-light" />
        <Line cls="mv-rings-line" />
    </div>;
}

/* 17 · جاردن فايبز — light through leaves drifts over the page, the words settle under it. */
export function MvShade({ }: O) {
    return <div className="mv mv-shade" aria-hidden="true">
        <span className="mv-beam" />
        <span className="mv-leafshade mv-ls-a" /><span className="mv-leafshade mv-ls-b" />
        <span className="mv-leafshade mv-ls-c" />
        <Line cls="mv-shade-line" />
    </div>;
}

/* 18 · فوتو بوث — the strip feeds down out of the slot and the frames develop. */
export function MvStrip({ }: O) {
    return <div className="mv mv-strip" aria-hidden="true">
        <span className="mv-slot" />
        <div className="mv-band-paper">
            {[0, 1, 2, 3].map((i) => <span key={i} className="mv-frame" style={{ ['--i' as string]: i }}>
                <b>صورتكم هنا</b><i /></span>)}
        </div>
        <Line cls="mv-strip-line" />
    </div>;
}

/* 19 · مشوار العروسين — the road draws itself and the car drives it, camera following. */
export function MvRoad({ }: O) {
    return <div className="mv mv-road" aria-hidden="true">
        <div className="mv-road-track" />
        <span className="mv-car"><i /><b /></span>
        <Line cls="mv-road-line" />
    </div>;
}

/* 20 · زهرة بارزة — raking light crosses the embossed relief and the shadow moves with it. */
export function MvRelief({ }: O) {
    return <div className="mv mv-relief" aria-hidden="true">
        <span className="mv-emboss" />
        <span className="mv-rake" />
        <Line cls="mv-relief-line" />
    </div>;
}

/* 21 · الأنثوريوم — the printed sheet drops onto the wall and its shadow tightens. */
export function MvPoster({ }: O) {
    return <div className="mv mv-poster" aria-hidden="true">
        <span className="mv-cast" />
        <div className="mv-sheet"><Line cls="mv-poster-line" /></div>
    </div>;
}

/* 22 · ماچستيك — the curtains part fold by fold, the room opens behind them. */
export function MvCurtain({ }: O) {
    return <div className="mv mv-curtain" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => <i key={i} className="mv-fold" style={{ ['--i' as string]: i }} />)}
        <Line cls="mv-curtain-line" />
    </div>;
}

/* 23 · بالروم — the page assembles out of tiles that lock with a settle. */
export function MvTiles({ }: O) {
    return <div className="mv mv-tiles" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <i key={i} className="mv-tile" style={{ ['--i' as string]: i }} />)}
        <Line cls="mv-tiles-line" />
    </div>;
}

export const MOTION: Record<string, (p: O) => React.JSX.Element> = {
    long: MvGate,
    split: MvVine,
    cards: MvPuffs,
    ceremonial: MvLily,
    magazine: MvPearl,
    arch: MvGarland,
    bands: MvPetals,
    collage: MvFall,
    letterpress: MvInk,
    typefirst: MvType,
    medallion: MvClouds,
    index: MvDrops,
    spine: MvHair,
    sheet: MvRipple,
    balcony: MvShutters,
    ledger: MvRings,
    pullquote: MvShade,
    contact: MvStrip,
    road: MvRoad,
    oval: MvRelief,
    poster: MvPoster,
    menu: MvCurtain,
    mosaic: MvTiles,
};
