import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { INV, ar } from './content';
import './wishes.css';

/**
 * A guest's word for the couple: a line of text, a recorded voice note, or
 * both. The page keeps one quiet line under the reply button; the field itself
 * opens in a slim sheet at the foot of the screen, in the design's own paper
 * and ink, so it never fights the composition it sits in.
 */
const mmss = (s: number) => ar(Math.floor(s / 60)) + ':' + ar(String(Math.floor(s % 60)).padStart(2, '0'));

/** A voice note the guest just made: play, a hairline progress, its length. */
function Clip({ src }: { src: string }) {
    const [on, setOn] = useState(false);
    const [p, setP] = useState(0);
    const [len, setLen] = useState(0);
    const a = useRef<HTMLAudioElement | null>(null);
    return <div className="wishes-clip">
        <button type="button" className="wishes-play" aria-label={on ? 'إيقاف' : 'تشغيل'}
            onClick={() => {
                const el = a.current; if (!el) return;
                if (el.paused) { void el.play(); setOn(true); } else { el.pause(); setOn(false); }
            }}>
            <span aria-hidden="true" className={on ? 'wishes-pause' : 'wishes-tri'} />
        </button>
        <span className="wishes-bar"><i style={{ width: (len ? Math.min(100, (p / len) * 100) : 0) + '%' }} /></span>
        <span className="wishes-time">{mmss(Math.round(on || p ? p : len))}</span>
        <audio ref={a} src={src} preload="metadata"
            onLoadedMetadata={(e) => setLen(e.currentTarget.duration || 0)}
            onTimeUpdate={(e) => setP(e.currentTarget.currentTime)}
            onEnded={() => { setOn(false); setP(0); }} />
    </div>;
}
const VARS = ['--paper', '--ink', '--accent', '--dsg-body', '--dsg-name-face'];

export function Wishes() {
    const [open, setOpen] = useState(false);
    const [text, setText] = useState('');
    const [rec, setRec] = useState<'idle' | 'on' | 'done'>('idle');
    const [secs, setSecs] = useState(0);
    const [clip, setClip] = useState<string | null>(null);
    const [msg, setMsg] = useState('');
    const [done, setDone] = useState(false);
    const [skin, setSkin] = useState<Record<string, string>>({});
    const host = useRef<HTMLDivElement | null>(null);
    const recorder = useRef<MediaRecorder | null>(null);
    const chunks = useRef<Blob[]>([]);
    const file = useRef<File | null>(null);
    const tick = useRef<number | null>(null);

    useEffect(() => () => {
        if (tick.current) window.clearInterval(tick.current);
        recorder.current?.stream.getTracks().forEach((t) => t.stop());
    }, []);
    useEffect(() => () => { if (clip) URL.revokeObjectURL(clip); }, [clip]);
    useEffect(() => {
        if (!open) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
        window.addEventListener('keydown', esc);
        return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', esc); };
    }, [open]);

    const stopTick = () => { if (tick.current) { window.clearInterval(tick.current); tick.current = null; } };

    const show = () => {
        const dsg = host.current?.closest('.dsg') as HTMLElement | null;
        if (dsg) {
            const cs = getComputedStyle(dsg);
            const v: Record<string, string> = {};
            VARS.forEach((k) => { v[k] = cs.getPropertyValue(k).trim(); });
            setSkin(v);
        }
        setOpen(true);
    };

    const start = async () => {
        setMsg('');
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mr = new MediaRecorder(stream);
            chunks.current = [];
            mr.ondataavailable = (e) => { if (e.data.size) chunks.current.push(e.data); };
            mr.onstop = () => {
                const b = new Blob(chunks.current, { type: mr.mimeType || 'audio/webm' });
                file.current = new File([b], 'كلمة-صوتية.webm', { type: b.type });
                setClip(URL.createObjectURL(b));
                setRec('done');
                stream.getTracks().forEach((t) => t.stop());
            };
            recorder.current = mr;
            mr.start();
            setSecs(0);
            setRec('on');
            stopTick();
            tick.current = window.setInterval(() => {
                setSecs((s) => {
                    if (s + 1 >= 60) { if (mr.state === 'recording') mr.stop(); stopTick(); }
                    return s + 1;
                });
            }, 1000);
        } catch {
            setMsg('الميكروفون مش متاح هنا، تقدر تكتب كلمتك.');
        }
    };

    const stop = () => { if (recorder.current?.state === 'recording') recorder.current.stop(); stopTick(); };

    const reset = () => { setClip(null); file.current = null; setRec('idle'); setSecs(0); setMsg(''); };

    const compose = () => ['كلمة على دعوة ' + INV.groom + ' و' + INV.bride, text.trim()].filter(Boolean).join('\n\n');

    const send = async () => {
        const body = compose();
        const nav = navigator as unknown as { canShare?: (d: unknown) => boolean; share?: (d: unknown) => Promise<void> };
        if (file.current && nav.canShare?.({ files: [file.current] }) && nav.share) {
            try {
                await nav.share({ text: body, files: [file.current] });
                setDone(true);
                return;
            } catch { /* the guest can still send it from their own WhatsApp */ }
        }
        const to = (INV.coupleWhatsapp || '').replace(/[^0-9]/g, '');
        window.open('https://wa.me/' + to + '?text=' + encodeURIComponent(body), '_blank', 'noopener');
        setDone(true);
        if (file.current) setMsg('الرسالة الصوتية اتحفظت على جهازك، ابعتها في نفس المحادثة.');
    };

    const ready = text.trim().length > 0 || rec === 'done';
    const close = () => { setOpen(false); if (done) { setDone(false); setText(''); reset(); } };

    return <div className="wishes" ref={host}>
        <button type="button" className="wishes-btn" aria-expanded={open} onClick={show}>
            <span aria-hidden="true" className="wishes-pen" />سيب كلمة للعروسين
        </button>
        {open && createPortal(<div className="wishes-layer" style={skin} dir="rtl" lang="ar">
            <button type="button" className="wishes-scrim" aria-label="إغلاق" onClick={close} />
            <div className="wishes-sheet" role="dialog" aria-label="كلمة للعروسين">
                {!done ? <>
                    <div className="wishes-head">
                        <span>كلمة للعروسين</span>
                        <button type="button" className="wishes-x" aria-label="إغلاق" onClick={close}>×</button>
                    </div>
                    <textarea value={text} rows={2} placeholder="اكتب كلمتك هنا…" aria-label="كلمتك للعروسين"
                        onChange={(e) => setText(e.target.value)} />
                    <div className="wishes-row">
                        {rec === 'idle' && <button type="button" className="wishes-rec" onClick={start}>
                            <span aria-hidden="true" className="wishes-dot" />سجّل صوتك
                        </button>}
                        {rec === 'on' && <button type="button" className="wishes-rec on" onClick={stop}>
                            <span aria-hidden="true" className="wishes-dot live" />بيسجّل {mmss(secs)} · خلاص
                        </button>}
                        {rec === 'done' && clip && <>
                            <Clip src={clip} />
                            <button type="button" className="wishes-link" onClick={reset}>امسح</button>
                        </>}
                        <button type="button" className="wishes-send" disabled={!ready} onClick={send}>ابعت</button>
                    </div>
                    {msg && <p className="wishes-note">{msg}</p>}
                </> : <>
                    <p className="wishes-done">وصلت كلمتك، شكرًا لك.</p>
                    {msg && <p className="wishes-note">{msg}</p>}
                    <div className="wishes-row">
                        {clip && <a className="wishes-link" href={clip} download="كلمة-صوتية.webm">تنزيل الرسالة الصوتية</a>}
                        <button type="button" className="wishes-send" onClick={close}>تمام</button>
                    </div>
                </>}
            </div>
        </div>, document.body)}
    </div>;
}
