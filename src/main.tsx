import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './ui.css';
import './style.css';
import './rings.css';
import './envelope.css';
import './preview.css';
import './studio.css';
import './site.css';
import './directions.css';
import './models.css';
import './fonts/fonts.css';
import './site2/site2.css';
import { Marketing } from './site2/Marketing';

document.documentElement.lang = 'ar';
document.documentElement.dir = 'rtl';

const root = createRoot(document.getElementById('root')!);
const path = window.location.pathname.replace(/\/+$/, '');
const hash = window.location.hash.replace(/^#/, '');
// The studio, the guest invitation and the design previews stay on the app.
const onApp = hash.startsWith('preview') || hash === 'invite' || hash === 'studio' || /\/studio\/?$/.test(path);
root.render(onApp ? <App /> : <Marketing />);
