import React, { useEffect, useRef, useState } from 'react';
import { formatDate, type Invitation } from './data';

/**
 * The cover a guest meets first: a sealed envelope carrying the couple's names.
 * One tap breaks the seal, swings the flap and lifts the invitation card out,
 * then the cover fades away and the invitation page underneath takes over.
 *
 * The tap handler runs `onStart` synchronously, because browsers only allow
 * audio to begin inside the user's gesture. `onDone` fires once the cover has
 * finished leaving the screen.
 */
export function EnvelopeGate({ data, onStart, onDone, music }: {
    data: Invitation;
    onStart: () => void;
    onDone: () => void;
    music: boolean;
}) {
    const [opening, setOpening] = useState(false);
    const timers = useRef<number[]>([]);
    useEffect(() => () => { timers.current.forEach((id) => window.clearTimeout(id)); }, []);

    const monogram = (data.groom.trim()[0] || '') + ' · ' + (data.bride.trim()[0] || '');
    const date = formatDate(data.date, data.time);

    const open = () => {
        if (opening) return;
        setOpening(true);
        onStart();
        timers.current.push(window.setTimeout(onDone, 2150));
    };

    return <div className={'env-gate' + (opening ? ' is-open' : '')} lang="ar" dir="rtl">
        <span className="env-glow" aria-hidden="true" />
        <span className="env-frame" aria-hidden="true" />
        <p className="env-kicker">دعوة فرح</p>

        <button type="button" className="env-tap" onClick={open}
            aria-label={'افتح دعوة ' + data.groom + ' و' + data.bride}>
            <span className="env-body">
                <span className="env-card" aria-hidden="true">
                    <span className="env-card-top">بسم الله الرحمن الرحيم</span>
                    <b className="env-card-names">{data.groom}<em>و</em>{data.bride}</b>
                    <span className="env-card-date">{date}</span>
                </span>
                <span className="env-pocket" aria-hidden="true" />
                <span className="env-flap" aria-hidden="true" />
                <span className="env-seal" aria-hidden="true"><b>{monogram}</b></span>
                <span className="env-face" aria-hidden="true">
                    <b>{data.groom}</b><em>و</em><b>{data.bride}</b>
                </span>
            </span>
        </button>

        <p className="env-hint">{opening ? 'بتتفتح…' : 'اضغط على الظرف'}</p>
        <p className="env-note">{music ? 'الموسيقى هتبدأ مع الدعوة' : 'الدعوة من غير موسيقى'}</p>
    </div>;
}
