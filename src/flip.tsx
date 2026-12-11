import React from 'react';
import './flip.css';
import { ar } from './content';

/**
 * The countdown reads like a mechanical counter: a digit turns over on its
 * hinge when it changes, and nothing else on the page moves.
 */
function Digit({ d }: { d: string }) {
    const [prev, setPrev] = React.useState(d);
    const [turn, setTurn] = React.useState(0);
    React.useEffect(() => {
        if (d === prev) return;
        setPrev(d);
        setTurn((n) => n + 1);
    }, [d, prev]);
    return <span className="fl">
        {turn > 0 && <i key={turn} className="fl-out" aria-hidden="true">{prev}</i>}
        <b>{d}</b>
    </span>;
}

export function Flip({ n }: { n: number }) {
    return <span className="flip">{Array.from(ar(n)).map((d, i) => <Digit key={i} d={d} />)}</span>;
}
