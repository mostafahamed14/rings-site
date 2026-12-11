import React from 'react';
import './openings.css';
import type { DesignSpec } from './designs';

/**
 * The opening is the design's own gesture, not one shared effect: a long sheet
 * unrolls, an arch grows, a magazine page turns, prints assemble, bands unroll,
 * a poster drops. Same job every time, different motion, and always the same
 * quiet order: the artwork opens, the congratulation line arrives in the
 * design's own type, then the page's names and date settle.
 */
const LINE = 'ألف مبروك على الدعوة';
const Line = ({ cls = '' }: { cls?: string }) => <p className={'op-line ' + cls}>{LINE}</p>;
type O = { spec: DesignSpec };

/**
 * The one beat every reference opens on: a wax seal pressed onto the closed
 * cover, which cracks and drops away as the cover opens. The wax takes the
 * design's own accent, so the seal belongs to that design.
 */
export function OpSeal({ }: O) {
    return <div className="opseal" aria-hidden="true">
        <i className="opseal-h opseal-l" /><i className="opseal-h opseal-r" />
        <b className="opseal-mk">{'\u2766'}</b>
    </div>;
}

/** جنينة بيضا — one long sheet of paper unrolls down the screen. */
export function OpenLong({ }: O) {
    return <div className="op op-unroll" aria-hidden="true">
        <div className="op-sheet"><Line cls="op-line-sheet" /></div>
    </div>;
}

/** نقش الورد — the page parts down the middle along its rose seam. */
export function OpenSplit({ }: O) {
    return <div className="op op-split" aria-hidden="true">
        <i className="op-half-l" />
        <i className="op-half-r" />
        <span className="op-seam" />
        <Line cls="op-line-split" />
    </div>;
}

/** نَفَس البيبي — three cards are dealt onto the table, then swept away. */
export function OpenCards({ }: O) {
    return <div className="op op-cards" aria-hidden="true">
        <b /><b /><b><Line cls="op-line-card" /></b>
    </div>;
}

/** الكالا — two gold drapes lift and a lily stem draws down the middle. */
export function OpenCeremonial({ }: O) {
    return <div className="op op-ceremony" aria-hidden="true">
        <i className="op-drape-l" /><i className="op-drape-r" />
        <span className="op-stem"><b /></span>
        <Line cls="op-line-ceremony" />
    </div>;
}

/** اللؤلؤة — a magazine page turns on its spine. */
export function OpenMagazine({ }: O) {
    return <div className="op op-mag" aria-hidden="true">
        <div className="op-mag-base"><Line cls="op-line-mag" /></div>
        <div className="op-mag-page" />
    </div>;
}

/** الورد الأبيض — an arch grows from a slot into a doorway. */
export function OpenArch({ }: O) {
    return <div className="op op-arch" aria-hidden="true">
        <div className="op-veil" />
        <div className="op-window"><Line cls="op-line-arch" /></div>
    </div>;
}

/** الأشرطة — five bands unroll across the screen, then pull apart. */
export function OpenBands({ }: O) {
    return <div className="op op-bands" aria-hidden="true">
        <span className="op-band-veil" />
        {[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ ['--i' as string]: i }} />)}
        <Line cls="op-line-bands" />
    </div>;
}

/** الورد المتمايل — six prints fly in and assemble into a collage. */
export function OpenCollage({ }: O) {
    return <div className="op op-collage" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => <b key={i} style={{ ['--i' as string]: i }} />)}
        <Line cls="op-line-collage" />
    </div>;
}

/** الأنثوريوم — a poster drops onto the wall and settles. */
export function OpenPoster({ }: O) {
    return <div className="op op-poster" aria-hidden="true">
        <div className="op-poster-sheet"><Line cls="op-line-poster" /></div>
    </div>;
}

/** فوتو بوث — three prints develop onto the dark card one after another. */
export function OpenContact({ }: O) {
    return <div className="op op-develop" aria-hidden="true">
        <i /><i /><i />
        <Line cls="op-line-develop" />
    </div>;
}

export const OPENINGS: Record<string, React.FC<O>> = {
    long: OpenLong,
    split: OpenSplit,
    cards: OpenCards,
    ceremonial: OpenCeremonial,
    magazine: OpenMagazine,
    arch: OpenArch,
    bands: OpenBands,
    collage: OpenCollage,
    poster: OpenPoster,
    contact: OpenContact,
};
