import React, { useEffect, useRef, useState } from 'react';
import { DEFAULT_INVITATION, STYLES, type StyleId } from './data';
import { encodeGuest } from './guest';

const SITE_STYLES = ['gold', 'floral', 'emerald', 'andalus', 'blush', 'lettering', 'cinema', 'manuscript', 'light'];

/**
 * A design shown the way it is meant to be judged: inside a phone, playing
 * itself. The template is a same-origin iframe, so the preview can tap its
 * envelope and scroll it from the open to the last block without help.
 */
export function Preview({ design }: { design: string }) {
    const frame = useRef<HTMLIFrameElement>(null);
    const [runKey, setRunKey] = useState(0);
    const [playing, setPlaying] = useState(true);
    const [progress, setProgress] = useState(0);
    const raf = useRef<number>(0);
    const playingRef = useRef(true);
    const style = STYLES.find((item) => item.id === design);
    const name = style ? style.name : 'ذهبي كلاسيك';
    const isSite = SITE_STYLES.includes(design);
    const src = isSite
        ? '?t=' + design + '&pv=1#invite'
        : '?d=' + encodeGuest({
            ...DEFAULT_INVITATION,
            style: design as StyleId,
            phone: '',
            program: '٧:٣٠ استقبال الضيوف · ٨:٠٠ الزفة · ٩:٠٠ العشاء',
            sound: 'oud',
        });

    useEffect(() => {
        playingRef.current = playing;
    }, [playing]);

    useEffect(() => {
        const node = frame.current;
        if (!node) return;
        let openTimer = 0;
        let last = 0;
        const speed = 46; // px per second, slow enough to read the page

        const tick = (time: number) => {
            raf.current = window.requestAnimationFrame(tick);
            const doc = node.contentDocument;
            if (!doc) return;
            if (!last) { last = time; return; }
            const dt = Math.min(64, time - last) / 1000;
            last = time;
            if (!playingRef.current) return;
            const scroller = doc.scrollingElement || doc.documentElement;
            const max = scroller.scrollHeight - scroller.clientHeight;
            if (!max) return;
            const next = Math.min(max, scroller.scrollTop + speed * dt);
            scroller.scrollTop = next;
            setProgress(max > 0 ? next / max : 0);
            if (next >= max - 1) {
                // hold at the end, then start the whole thing again
                window.setTimeout(() => { if (playingRef.current) setRunKey((key) => key + 1); }, 2600);
                window.cancelAnimationFrame(raf.current);
            }
        };

        const start = () => {
            const doc = node.contentDocument;
            if (!doc) return;
            doc.documentElement.style.scrollBehavior = 'auto';
            openTimer = window.setTimeout(() => {
                // The rebuilt families skip their cover in preview mode; the
                // older styles still have their own gate, so open it for them.
                if (!isSite) doc.querySelector<HTMLElement>('.site-gate-btn')?.click();
            }, 1100);
            raf.current = window.requestAnimationFrame(tick);
        };

        if (node.contentDocument?.readyState === 'complete') start();
        else node.addEventListener('load', start, { once: true });

        return () => {
            window.clearTimeout(openTimer);
            window.cancelAnimationFrame(raf.current);
        };
    }, [runKey]);

    const replay = () => {
        setProgress(0);
        setPlaying(true);
        setRunKey((key) => key + 1);
    };

    return <div className="pv">
        <header className="pv-head">
            <a className="pv-back" href="#" aria-label="رجوع">→</a>
            <span className="pv-title">
                <b>{name}</b>
                <i>{style ? style.note : ''}</i>
            </span>
        </header>

        <div className="pv-stage">
            <div className="pv-phone">
                <span className="pv-island" aria-hidden="true" />
                <iframe key={runKey} ref={frame} title={'معاينة ' + name} src={src}
                    className="pv-frame" loading="eager" />
            </div>
        </div>

        <div className="pv-controls">
            <button type="button" className="pv-btn" onClick={() => setPlaying((value) => !value)} aria-pressed={playing}>
                {playing ? 'إيقاف مؤقت' : 'كمّل'}
            </button>
            <button type="button" className="pv-btn pv-btn-main" onClick={replay}>شوفها تاني</button>
        </div>
        <div className="pv-bar" aria-hidden="true"><span style={{ width: Math.round(progress * 100) + '%' }} /></div>
        <p className="pv-note">الدعوة بتلف لوحدها من أولها لآخرها. الموسيقى مشغولة هنا.</p>
    </div>;
}
