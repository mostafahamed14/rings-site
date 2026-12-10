import React from 'react';
import './layouts.css';
import { DESIGNS } from './designs';
import { LAYOUTS } from './layouts';

/** Arabic script sets heavier than the Latin it replaces, so it is trimmed a
little to sit in the same space. */
const NAME_TRIM = 1.0;

/**
 * One invitation page per design. The paper, ink and accent come from the
 * design itself; the composition comes from its own layout, so no two designs
 * are the same page in a different colour.
 */
export function DesignPage({ slug, onBack }: { slug: string; onBack?: () => void }) {
    const spec = DESIGNS[slug] ?? DESIGNS.white_garden;
    const Layout = LAYOUTS[spec.variant] ?? LAYOUTS.long;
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
        <div className="dsg-open" aria-hidden="true">
            <span className="dsg-curtain dsg-curtain-l" />
            <span className="dsg-curtain dsg-curtain-r" />
            <span className="dsg-seal" />
            <p className="dsg-congrats">ألف مبروك على الدعوة</p>
        </div>
        <Layout spec={spec} onRsvp={onBack} />
    </div>;
}
