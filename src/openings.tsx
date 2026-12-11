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


/* ---------------------------------------------------------------------------
   The rest of the set. Same quiet order every time (the cover opens, the
   congratulation line arrives, then the page's own names and date settle), but
   each cover is built from what that design is: a letterpress print, a drawn
   rule, rings closing, an index list, a spine, a sheet, shutters, a ledger, a
   pull quote, a folded menu, tiles, a road, an oval.
--------------------------------------------------------------------------- */

/** ذكرى العيلة — printed on the spot: rules strike, then the ink block presses. */
export function OpenStamp({ }: O) {
    return <div className="op op-stamp" aria-hidden="true">
        <i className="op-stamp-rule op-stamp-r1" /><i className="op-stamp-rule op-stamp-r2" />
        <div className="op-stamp-blot"><Line cls="op-line-stamp" /></div>
        <i className="op-stamp-rule op-stamp-r3" />
    </div>;
}

/** تايبوغرافي — one rule draws across the page and the words land on it. */
export function OpenRule({ }: O) {
    return <div className="op op-rule" aria-hidden="true">
        <i className="op-rule-line" /><Line cls="op-line-rule" />
    </div>;
}

/** سُحُب — two rings close, then the page comes through them. */
export function OpenRing({ }: O) {
    return <div className="op op-ring" aria-hidden="true">
        <i className="op-ring-c" /><i className="op-ring-c op-ring-c2" /><Line cls="op-line-ring" />
    </div>;
}

/** حبر حديث — an index: ruled lines strike down the page. */
export function OpenIndex({ }: O) {
    return <div className="op op-index" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => <i className={'op-index-row op-index-r' + i} key={i} />)}
        <Line cls="op-line-index" />
    </div>;
}

/** بسيط — a spine draws down the middle of the page. */
export function OpenSpine({ }: O) {
    return <div className="op op-spine" aria-hidden="true">
        <i className="op-spine-line" />
        {[0, 1, 2, 3].map((i) => <b className={'op-spine-dot op-spine-d' + i} key={i} />)}
        <Line cls="op-line-spine" />
    </div>;
}

/** عهد البحيرة — a sheet rises over the water. */
export function OpenSheet({ }: O) {
    return <div className="op op-sheet" aria-hidden="true">
        <div className="op-sheet-body"><Line cls="op-line-sheet" /></div>
    </div>;
}

/** أمالفي — two shutters open outward off the balcony. */
export function OpenShutter({ }: O) {
    return <div className="op op-shutter" aria-hidden="true">
        <i className="op-shut op-shut-l" /><i className="op-shut op-shut-r" />
        <Line cls="op-line-shutter" />
    </div>;
}

/** لبس الدبل — a ledger fills line by line, then the stamp lands. */
export function OpenLedger({ }: O) {
    return <div className="op op-ledger" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => <i className={'op-led-row op-led-r' + i} key={i} />)}
        <b className="op-led-stamp"><Line cls="op-line-ledger" /></b>
    </div>;
}

/** جنينة الليل — a pull quote opens the page, which parts along a hairline. */
export function OpenQuote({ }: O) {
    return <div className="op op-quote" aria-hidden="true">
        <i className="op-quote-half op-quote-l" /><i className="op-quote-half op-quote-r" />
        <b className="op-quote-mark" aria-hidden="true">”</b>
        <Line cls="op-line-quote" />
    </div>;
}

/** القاعة الكبيرة — a folded menu card opens down its crease. */
export function OpenMenu({ }: O) {
    return <div className="op op-menu" aria-hidden="true">
        <i className="op-menu-top" /><i className="op-menu-bot" />
        <Line cls="op-line-menu" />
    </div>;
}

/** البالروم — the page assembles out of tiles. */
export function OpenMosaic({ }: O) {
    return <div className="op op-mosaic" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => <i className={'op-mos-tile op-mos-t' + i} key={i} />)}
        <Line cls="op-line-mosaic" />
    </div>;
}

/** مشوار العروسين — the road draws down the page and the car runs it. */
export function OpenRoad({ }: O) {
    return <div className="op op-road" aria-hidden="true">
        <i className="op-road-line" /><i className="op-road-dot" /><Line cls="op-line-road" />
    </div>;
}

/** زهرة بارزة — an oval draws itself and the paper lifts out of it. */
export function OpenOval({ }: O) {
    return <div className="op op-oval" aria-hidden="true">
        <i className="op-oval-ring" /><i className="op-oval-ring op-oval-ring2" />
        <Line cls="op-line-oval" />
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
    letterpress: OpenStamp, typefirst: OpenRule, medallion: OpenRing, index: OpenIndex,
    spine: OpenSpine, sheet: OpenSheet, balcony: OpenShutter, ledger: OpenLedger,
    pullquote: OpenQuote, menu: OpenMenu, mosaic: OpenMosaic, road: OpenRoad, oval: OpenOval,
};
