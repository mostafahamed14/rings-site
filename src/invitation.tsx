import React, { useId } from 'react';
import { formatDate, formatTime, occasionOf, type Invitation, type StyleId } from './data';

function Corner({ where }: { where: 'a' | 'b' | 'c' | 'd' }) {
    return <svg className={'inv-corner inv-corner-' + where} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M2 26C2 12.7 12.7 2 26 2" />
            <path d="M2 40C2 19 19 2 40 2" strokeOpacity="0.5" />
            <path d="M8 8l4 4-4 4-4-4z" fill="currentColor" stroke="none" />
        </g>
    </svg>;
}

function Corners() {
    return <><Corner where="a" /><Corner where="b" /><Corner where="c" /><Corner where="d" /></>;
}

function Lattice({ id }: { id: string }) {
    return <svg className="inv-pattern" width="100%" height="100%" aria-hidden="true" focusable="false">
        <defs>
            <pattern id={id} width="72" height="72" patternUnits="userSpaceOnUse">
                <g fill="none" stroke="#d9b877" strokeOpacity="0.16" strokeWidth="1">
                    <rect x="22" y="22" width="28" height="28" />
                    <rect x="22" y="22" width="28" height="28" transform="rotate(45 36 36)" />
                    <line x1="36" y1="0" x2="36" y2="21" />
                    <line x1="36" y1="51" x2="36" y2="72" />
                    <line x1="0" y1="36" x2="21" y2="36" />
                    <line x1="51" y1="36" x2="72" y2="36" />
                </g>
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill={'url(#' + id + ')'} />
    </svg>;
}

function Divider({ style }: { style: StyleId }) {
    return <div className={'inv-divider inv-divider-' + style} aria-hidden="true">
        <span className="inv-divider-line" />
        <span className="inv-divider-mark" />
        <span className="inv-divider-line" />
    </div>;
}

/** Bride and groom, drawn as one flat silhouette so it stays legible at any size. */
function CoupleArt() {
    return <svg className="inv-art" viewBox="0 0 260 150" aria-hidden="true" focusable="false">
        <g fill="currentColor">
            {/* the bride's veil, behind her */}
            <path d="M156 13c-16 0-27 10-27 25 0 8 1 14 3 20l-6 68h60l-6-68c2-6 3-12 3-20 0-15-11-25-27-25z" fillOpacity="0.13" />
            {/* groom */}
            <circle cx="104" cy="28" r="10.5" />
            <path d="M104 42c-8 0-14 3-16 8-1 3-2 8-2 12v20c0 2 1 3 3 3h30c2 0 3-1 3-3V62c0-4-1-9-2-12-2-5-8-8-16-8z" />
            <path d="M90 85l-1 41h9l1-41z" />
            <path d="M118 85l1 41h-9l-1-41z" />
            {/* bride */}
            <circle cx="156" cy="26" r="10" />
            <path d="M156 38c-8 0-13 5-14 13l-8 75h44l-8-75c-1-8-6-13-14-13z" />
        </g>
        <line x1="62" y1="126" x2="198" y2="126" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
    </svg>;
}

export function InvitationCard({ invitation, style, compact }: { invitation: Invitation; style: StyleId; compact?: boolean }) {
    const occasion = occasionOf(invitation.occasion);
    const patternId = useId().replace(/:/g, '');
    const date = formatDate(invitation.date, invitation.time);
    const time = formatTime(invitation.time);
    const long = Math.max(invitation.groom.length, invitation.bride.length) > 16;
    const plain = style === 'lettering';

    return <div className={'inv-card inv-' + style + (compact ? ' is-compact' : '') + (long ? ' is-long' : '')} dir="rtl" lang="ar">
        {style === 'gold' && <Corners />}
        {style === 'emerald' && <Lattice id={'inv-lattice-' + patternId} />}
        {style === 'emerald' && <span className="inv-arch" aria-hidden="true" />}
        <div className="inv-inner">
            <p className="inv-bismillah">بسم الله الرحمن الرحيم</p>
            {style === 'gold' || style === 'emerald' || style === 'blush'
                ? <p className="inv-verse">﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾</p>
                : null}
            {style === 'drawing' ? <CoupleArt /> : null}
            <Divider style={style} />
            <p className="inv-host">{invitation.host}</p>
            <p className="inv-lead">{occasion.lead}</p>
            <div className="inv-names">
                <span className="inv-name">{invitation.groom}</span>
                <span className="inv-join" aria-hidden="true">{plain ? 'و' : '❦'}</span>
                <span className="inv-name">{invitation.bride}</span>
            </div>
            <div className="inv-when">
                <p className="inv-date">{date}</p>
                {time ? <p className="inv-time">{time}</p> : null}
            </div>
            <p className="inv-venue">{invitation.venue}</p>
            {invitation.line ? <p className="inv-line">«{invitation.line}»</p> : null}
        </div>
    </div>;
}
