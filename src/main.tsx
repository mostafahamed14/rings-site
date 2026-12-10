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

document.documentElement.lang = 'ar';
document.documentElement.dir = 'rtl';

createRoot(document.getElementById('root')!).render(<App />);
