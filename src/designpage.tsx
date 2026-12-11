import React from 'react';
import './layouts.css';
import { DESIGNS } from './designs';
import { LAYOUTS } from './layouts';
import { OPENINGS, OpenLong, OpSeal } from './openings';
import { MOTION } from './motion';

/** Arabic script sets heavier than the Latin it replaces, so it is trimmed a
little to sit in the same space. */
const NAME_TRIM = 1.0;

/**
 * The references all arrive the same way once the cover is off: the sections
 * come up one at a time as you scroll, not in one block. Every page gets that,
 * but each one keeps its own composition, so only the timing is shared.
 */
function useArrive(slug: string) {
    React.useEffect(() => {
        if (typeof window === 'undefined') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const root = document.querySelector('.dsg .L') as HTMLElement | null;
        if (!root) return;
        const tall = (el: Element) => el instanceof HTMLElement && !el.classList.contains('sq')
            && el.getBoundingClientRect().height > 56;
        let blocks = Array.from(root.children).filter(tall);
        if (blocks.length < 4) {
            const deeper = blocks.flatMap((b) => Array.from(b.children).filter(tall));
            if (deeper.length > blocks.length) blocks = deeper;
        }
        blocks.slice(0, 14).forEach((el, i) => {
            el.setAttribute('data-rv', '');
            el.style.setProperty('--rv-i', String(i % 4));
        });
        const io = new IntersectionObserver((rows) => {
            rows.forEach((r) => {
                if (!r.isIntersecting) return;
                (r.target as HTMLElement).classList.add('is-in');
                io.unobserve(r.target);
            });
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
        const t = window.setTimeout(() => blocks.slice(0, 14).forEach((el) => io.observe(el)), 1500);
        return () => { window.clearTimeout(t); io.disconnect(); };
    }, [slug]);
}

/**
 * One invitation page per design. The paper, ink and accent come from the
 * design itself; the composition comes from its own layout, so no two designs
 * are the same page in a different colour.
 */
export function DesignPage({ slug, onBack }: { slug: string; onBack?: () => void }) {
    const spec = DESIGNS[slug] ?? DESIGNS.white_garden;
    const Layout = LAYOUTS[spec.variant] ?? LAYOUTS.long;
    const Opening = OPENINGS[spec.variant] ?? OpenLong;
    const Motion = MOTION[spec.variant];
    useArrive(slug);
    return <div className={'dsg dsg-' + spec.slug} dir="rtl" lang="ar"
        style={{
            ['--paper' as string]: spec.paper,
            ['--ink' as string]: spec.ink,
            ['--accent' as string]: spec.accent,
            ['--dsg-display' as string]: spec.font === 'ruqaa' ? '"Aref Ruqaa", serif' : '"Amiri", serif',
            ['--dsg-name-face' as string]: '"Scheherazade New", "Aref Ruqaa", serif',
            ['--dsg-body' as string]: spec.font === 'ruqaa' ? '"Amiri", serif' : '"Almarai", sans-serif',
            ['--nm' as string]: ((spec.nameSize ?? 16) * NAME_TRIM).toFixed(2) + 'cqw',
        }}>
        {Motion ? <Motion spec={spec} /> : <><OpSeal spec={spec} /><Opening spec={spec} /></>}
        <Layout spec={spec} onRsvp={onBack} />
    </div>;
}
