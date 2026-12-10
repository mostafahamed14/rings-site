import type { SiteTheme } from './site';
import andalusHero from './photos/andalus-hero.jpg';
import andalusHall from './photos/andalus-hall.jpg';
import goldHero from './photos/gold-hero.jpg';
import burgundyHero from './photos/burgundy-hero.jpg';
import blushHero from './photos/blush-hero.jpg';
import farhaHall from './photos/farha-hall.jpg';
import farhaFloral from './photos/farha-floral.jpg';

/**
 * One entry per template. `variant` picks the layout family in site.css,
 * so the templates differ in structure, not only in colour.
 */
export const SITE_THEMES: Record<string, SiteTheme> = {
    andalus: { id: 'andalus', name: 'باب أندلسي', variant: 'lattice', hero: andalusHero, hall: andalusHall },
    floral: { id: 'floral', name: 'ورد', variant: 'floral', hero: blushHero, hall: farhaHall, closing: farhaFloral },
    gold: { id: 'gold', name: 'ذهبي كلاسيك', variant: 'framed', hero: goldHero, hall: farhaHall, closing: farhaFloral },
    emerald: { id: 'emerald', name: 'عنّابي مخملي', variant: 'fullbleed', hero: burgundyHero, hall: andalusHall },
    blush: { id: 'blush', name: 'وردي حديث', variant: 'airy', hero: blushHero, hall: farhaHall, closing: farhaFloral },
    lettering: { id: 'lettering', name: 'الأسماء بس', variant: 'type', hero: '', hall: farhaHall },
    cinema: { id: 'cinema', name: 'سِينما', variant: 'cinema', hero: burgundyHero, hall: farhaHall },
    manuscript: { id: 'manuscript', name: 'مخطوطة مذهّبة', variant: 'manuscript', hero: goldHero, hall: farhaHall },
    light: { id: 'light', name: 'تجربة ضوء', variant: 'light', hero: burgundyHero, hall: farhaHall },
};
