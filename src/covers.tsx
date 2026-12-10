import React, { useEffect, useRef, useState } from 'react';
import { formatDate, type Invitation } from './data';

export type CoverKind = 'envelope' | 'plain' | 'seal' | 'curtain' | 'photo';

/**
 * The other three covers a design can name for itself. Each one keeps the same
 * beat as the shared envelope: one tap, a thing opens, the page underneath
 * takes over, and the music starts inside that tap.
 */
export function SiteCover({ kind, data, hero, onStart, onDone, music }: {
    kind: CoverKind;
    data: Invitation;
    hero?: string;
    onStart: () => void;
    onDone: () => void;
    music: boolean;
}) {
    const [open, setOpen] = useState(false);
    const timers = useRef<number[]>([]);
    useEffect(() => () => { timers.current.forEach((id) => window.clearTimeout(id)); }, []);

    const ms = kind === 'curtain' ? 1750 : kind === 'photo' ? 1650 : 1500;
    const go = () => {
        if (open) return;
        setOpen(true);
        onStart();
        timers.current.push(window.setTimeout(onDone, ms));
    };

    const monogram = (data.groom.trim()[0] || '') + ' · ' + (data.bride.trim()[0] || '');
    const date = formatDate(data.date, data.time);
    const names = <span className="cv-names"><b>{data.groom}</b><em>و</em><b>{data.bride}</b></span>;

    return <div className={'cv-shell cv-' + kind + (open ? ' is-open' : '')} lang="ar" dir="rtl">
        <span className="cv-glow" aria-hidden="true" />
        <p className="cv-kicker">دعوة فرح</p>

        <button type="button" className="cv-tap" onClick={go}
            aria-label={'افتح دعوة ' + data.groom + ' و' + data.bride}>
            {kind === 'seal' ? <span className="cv-seal-art" aria-hidden="true">
                <span className="cv-seal-wax"><b>{monogram}</b></span>
                <span className="cv-seal-ring" />
            </span> : null}

            {kind === 'curtain' ? <span className="cv-stage" aria-hidden="true">
                <span className="cv-panel cv-panel-r" />
                <span className="cv-panel cv-panel-l" />
                <span className="cv-stage-light" />
            </span> : null}

            {kind === 'photo' ? <span className="cv-photo" aria-hidden="true">
                <span className="cv-photo-img">{hero ? <img src={hero} alt="" /> : null}</span>
                <span className="cv-photo-line" />
            </span> : null}

            {names}
            <span className="cv-date">{date}</span>
        </button>

        <p className="cv-hint">{open ? 'بتتفتح…' : kind === 'seal' ? 'اضغط على الختم' : kind === 'curtain' ? 'اضغط على الستارة' : 'اضغط على الصورة'}</p>
        <p className="cv-note">{music ? 'الموسيقى هتبدأ مع الدعوة' : 'الدعوة من غير موسيقى'}</p>
    </div>;
}
