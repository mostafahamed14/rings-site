import React from 'react';
import { Home } from './Home';
import { Collection } from './Collection';
import { Detail } from './Detail';
import { usePath } from './router';

export function Marketing() {
    const path = usePath();

    const design = path.match(/^\/collection\/[a-z-]+\/([a-z0-9-]+)$/) || path.match(/^\/design\/([a-z0-9-]+)$/);
    if (design) return <Detail slug={design[1]} />;

    const collection = path.match(/^\/collection(?:\/([a-z-]+))?$/);
    if (collection) return <Collection category={collection[1] || 'wedding'} />;

    return <Home />;
}
