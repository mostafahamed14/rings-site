import React from 'react';
import { Link } from './router';
import type { Design } from './catalog';

export function DesignCard({ design, to }: { design: Design; to?: string }) {
    const href = to || '/collection/wedding/' + design.slug;
    return <Link to={href} className="m-card">
        <span className="m-card-art">
            <img src={design.hero} alt={design.name} loading="lazy" decoding="async" />
            {design.photos ? <span className="m-badge">بصوركم</span> : null}
            {design.video ? <span className="m-badge">فيديو مخصص</span> : null}
        </span>
        <span className="m-card-name">{design.name}</span>
        <span className="m-card-palette" aria-hidden="true">
            {design.palette.map((color) => <i key={color} style={{ background: color }} />)}
        </span>
    </Link>;
}

export function DesignGrid({ designs }: { designs: Design[] }) {
    return <div className="m-grid">{designs.map((design) => <DesignCard key={design.slug} design={design} />)}</div>;
}
