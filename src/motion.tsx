import React from 'react';
import './motion.css';
import type { DesignSpec } from './designs';

/**
 * Openings, third pass. One rule holds every page: never draw a shape to stand
 * in for the artwork. Each page animates its own artwork - the design's real
 * image, or the type that is already set on the page - through light, depth,
 * masks and develop. Nothing here invents a substitute drawing.
 *
 * How it works: the page's own artwork is hidden for the length of the
 * opening and a copy of the same image, in the same box, plays the gesture on
 * top. When the gesture ends the copy leaves and the real image takes over, so
 * the handoff is invisible. Transform, opacity, clip and mask only; the whole
 * thing is over inside 2.5s; reduced motion never sees any of it.
 */

type Box = { x: number; y: number; w: number; h: number; radius: string; fit: string };

const reduce = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** the real artwork's box on the page, in document coordinates */
function useArtBox(slug: string) {
    const [box, setBox] = React.useState<Box | null>(null);
    React.useEffect(() => {
        const root = document.querySelector('.dsg') as HTMLElement | null;
        if (!root) return;
        const measure = () => {
            const art = (root.querySelector('.art') || root.querySelector('.L')) as HTMLElement | null;
            if (!art) { setBox(null); return; }
            const r = art.getBoundingClientRect();
            const parent = art.parentElement;
            const fit = getComputedStyle(art).objectPosition;
            const radius = parent ? getComputedStyle(parent).borderRadius : '0px';
            setBox({ x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height, radius, fit });
        };
        measure();
        const a = window.setTimeout(measure, 260);
        const b = window.setTimeout(measure, 800);
        window.addEventListener('resize', measure);
        return () => { window.clearTimeout(a); window.clearTimeout(b); window.removeEventListener('resize', measure); };
    }, [slug]);
    return box;
}

/* 11 · بالروم — the artwork itself arrives as tiles that lock. */
const TILES = Array.from({ length: 12 }, (_, i) => i);

/** light, shadow and panels: never a substitute for the artwork, always over it */
function Layers({ spec }: { spec: DesignSpec }) {
    const art = spec.art;
    switch (spec.variant) {
        case 'ceremonial': return <span className="mvx-band" />;
        case 'letterpress': return <span className="mvx-ink" />;
        case 'medallion': return <>
            <img className="mvx-art mvx-half mvx-half-t" src={art} alt="" aria-hidden="true" />
            <img className="mvx-art mvx-half mvx-half-b" src={art} alt="" aria-hidden="true" />
        </>;
        case 'bands': return <span className="mvx-gloss" />;
        case 'sheet': return <span className="mvx-ripple" />;
        case 'balcony': return <span className="mvx-glow" />;
        case 'pullquote': return <span className="mvx-dapple" />;
        case 'road': return <span className="mvx-beam" />;
        case 'oval': return <span className="mvx-rake" />;
        case 'poster': return <span className="mvx-cast" />;
        case 'spine': return <span className="mvx-edge" />;
        case 'menu': return <>
            <img className="mvx-art mvx-pane mvx-pane-l" src={art} alt="" aria-hidden="true" />
            <img className="mvx-art mvx-pane mvx-pane-r" src={art} alt="" aria-hidden="true" />
            <span className="mvx-seam" />
        </>;
        case 'mosaic': return <>
            {TILES.map((i) => <i key={i} className="mvx-tile" style={{
                ['--c' as string]: i % 4, ['--r' as string]: Math.floor(i / 4), ['--i' as string]: i,
                ['--dx' as string]: ((i % 4) - 1.5) * 96, ['--dy' as string]: (Math.floor(i / 4) - 1) * 132,
                backgroundImage: 'url(' + art + ')',
            }} />)}
        </>;
        default: return null;
    }
}

/** the pages that animate the artwork itself, rather than only the type */
const ON_ART = new Set(['long', 'split', 'cards', 'ceremonial', 'bands', 'collage', 'letterpress',
    'medallion', 'spine', 'sheet', 'balcony', 'ledger', 'pullquote', 'contact', 'road', 'oval',
    'poster', 'menu', 'mosaic', 'typefirst', 'index']);

export function Motion({ spec }: { spec: DesignSpec }) {
    const box = useArtBox(spec.slug);
    const [live, setLive] = React.useState(true);

    React.useEffect(() => {
        if (reduce()) return;
        const root = document.querySelector('.dsg');
        const t = window.setTimeout(() => {
            root?.removeAttribute('data-mv');
            setLive(false);
        }, 3400);
        return () => window.clearTimeout(t);
    }, [spec.slug]);

    if (reduce() || !live || !ON_ART.has(spec.variant) || !box) return null;
    /* the variants that bring the artwork in as pieces of itself carry no base
       copy underneath, or the pieces would simply uncover the whole image */
    const pieces = spec.variant === 'menu' || spec.variant === 'mosaic' || spec.variant === 'medallion';
    return <div className={'mvx mvx-' + spec.variant} aria-hidden="true" style={{
        left: box.x, top: box.y, width: box.w, height: box.h,
        borderRadius: spec.variant === 'long' ? undefined : box.radius,
    }}>
        {!pieces && <img className="mvx-art" src={spec.art} alt="" aria-hidden="true"
            style={{ objectPosition: box.fit }} />}
        <Layers spec={spec} />
    </div>;
}
