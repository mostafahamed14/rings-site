import React, { useEffect, useState } from 'react';

export function usePath() {
    const read = () => (window.location.pathname.replace(/\/+$/, '') || '/');
    const [path, setPath] = useState(read);
    useEffect(() => {
        const on = () => setPath(read());
        window.addEventListener('popstate', on);
        return () => window.removeEventListener('popstate', on);
    }, []);
    return path;
}

/** The studio, the guest invitation and the previews belong to the app shell,
 *  so a link to one of those does a real page load. Everything else is client
 *  side, with anchors scrolled by hand because pushState does not do it. */
export function go(to: string) {
    if (/^[^#]*#(studio|invite|preview)/.test(to)) {
        window.location.href = to;
        window.location.reload();
        return;
    }
    const [path, hash] = to.split('#');
    window.history.pushState({}, '', to);
    window.dispatchEvent(new PopStateEvent('popstate'));
    if (hash) {
        window.setTimeout(() => {
            const target = document.getElementById(hash);
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
        return;
    }
    window.scrollTo({ top: 0 });
    void path;
}

export function Link({ to, children, className, ariaLabel }: { to: string; children: React.ReactNode; className?: string; ariaLabel?: string }) {
    return <a href={to} className={className} aria-label={ariaLabel} onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        go(to);
    }}>{children}</a>;
}
