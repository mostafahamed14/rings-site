import React, { useState, type ReactNode } from 'react';

/**
 * The small set of layout pieces the studio and the invitation page use.
 * Written by hand so the site has no design-system dependency and can be
 * deployed anywhere as plain static files.
 */

export function FileCard({ children }: { children: ReactNode; lang?: string; dir?: string }) {
    return <main className="ui-card">{children}</main>;
}

export function Header({ title, fact, intro }: { title: string; fact?: string; intro?: string }) {
    return <header className="ui-header">
        <h1 className="ui-title">{title}</h1>
        {fact ? <p className="ui-fact">{fact}</p> : null}
        {intro ? <p className="ui-intro">{intro}</p> : null}
    </header>;
}

export function Heading({ children, sub }: { children: ReactNode; sub?: string }) {
    return <div className="ui-heading">
        <h2>{children}</h2>
        {sub ? <p className="ui-sub">{sub}</p> : null}
    </div>;
}

export function Paragraph({ children }: { children: ReactNode }) {
    return <p className="ui-paragraph">{children}</p>;
}

export function Group({ label, heading, children }: { label?: string; heading?: boolean; children: ReactNode }) {
    return <section className="ui-group">
        {label ? heading ? <h3 className="ui-group-heading">{label}</h3> : <p className="ui-group-label">{label}</p> : null}
        <div className="ui-group-body">{children}</div>
    </section>;
}

export function Rows({ children }: { children: ReactNode }) {
    return <div className="ui-rows">{children}</div>;
}

export function Row({ name, detail }: { name: string; detail?: string }) {
    return <div className="ui-row">
        <span className="ui-row-name">{name}</span>
        {detail ? <span className="ui-row-detail">{detail}</span> : null}
    </div>;
}

export function Caption({ children }: { children: ReactNode }) {
    return <p className="ui-caption">{children}</p>;
}

export function Closing({ children }: { children: ReactNode }) {
    return <p className="ui-closing">{children}</p>;
}

export function Callout({ title, tone, children }: { title?: string; tone?: 'note' | 'warn'; children: ReactNode }) {
    return <div className={'ui-callout ui-callout-' + (tone ?? 'note')}>
        {title ? <p className="ui-callout-title">{title}</p> : null}
        <div className="ui-callout-body">{children}</div>
    </div>;
}

export function ButtonLink({ href, children }: { href: string; children: ReactNode }) {
    return <a className="ui-button" href={href} target="_blank" rel="noreferrer">{children}</a>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
    return <a className="ui-link" href={href} target="_blank" rel="noreferrer">{children}</a>;
}

export function FileButton({ children, onClick, variant }: { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary' }) {
    return <button type="button" className={'ui-button ui-button-' + (variant ?? 'primary')} onClick={onClick}>{children}</button>;
}

export function CopyButton({ text, label }: { text: string; label: string }) {
    const [done, setDone] = useState(false);
    const copy = async () => {
        try {
            if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
            else {
                const area = document.createElement('textarea');
                area.value = text;
                area.style.position = 'fixed';
                area.style.opacity = '0';
                document.body.appendChild(area);
                area.select();
                document.execCommand('copy');
                document.body.removeChild(area);
            }
            setDone(true);
            window.setTimeout(() => setDone(false), 2200);
        } catch {
            setDone(false);
        }
    };
    return <button type="button" className="ui-button ui-button-secondary" onClick={copy}>{done ? 'اتنسخ ✓' : label}</button>;
}

export function TextField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
    return <label className="ui-field">
        <span className="ui-field-label">{label}</span>
        <input value={value} onChange={(event) => onChange(event.target.value)} />
    </label>;
}

export function ChoiceRow({ label, options, value, onChange }: {
    label?: string;
    options: { value: string; label: string }[];
    value: string;
    onChange: (value: string) => void;
}) {
    return <div className="ui-choice">
        {label ? <span className="ui-field-label">{label}</span> : null}
        <div className="ui-choice-row">
            {options.map((option) => <button
                key={option.value}
                type="button"
                className="ui-chip"
                data-active={option.value === value ? 'true' : 'false'}
                aria-pressed={option.value === value}
                onClick={() => onChange(option.value)}
            >{option.label}</button>)}
        </div>
    </div>;
}
