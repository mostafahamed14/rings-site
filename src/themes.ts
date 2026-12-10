import type { SiteTheme } from './site';
import andalusHero from './photos/andalus-hero.jpg';
import andalusHall from './photos/andalus-hall.jpg';
import goldHero from './photos/gold-hero.jpg';
import burgundyHero from './photos/burgundy-hero.jpg';
import blushHero from './photos/blush-hero.jpg';
import farhaHall from './photos/farha-hall.jpg';
import farhaFloral from './photos/farha-floral.jpg';
import farhaHero from './photos/farha-hero.jpg';
import farhaStone from './photos/farha-stone.jpg';
import jasmineHero from './photos/jasmine-hero.jpg';
import gardenHero from './photos/garden-hero.jpg';
import bouquetHero from './photos/bouquet-hero.jpg';
import courtHero from './photos/court-hero.jpg';
import manuscriptHero from './photos/manuscript-hero.jpg';
import ivoryHero from './photos/ivory-hero.jpg';
import velvetHero from './photos/velvet-hero.jpg';
import seaHero from './photos/sea-hero.jpg';
import mountainHero from './photos/mountain-hero.jpg';
import desertHero from './photos/desert-hero.jpg';
import albumHero from './photos/album-hero.jpg';
import cinemaHero from './photos/cinema-hero.jpg';
import clipHero from './photos/clip-hero.jpg';

/**
 * One entry per template. `variant` picks the layout family in site.css,
 * so the templates differ in structure, not only in colour.
 */
export const SITE_THEMES: Record<string, SiteTheme> = {
    andalus: { id: 'andalus', name: 'باب أندلسي', variant: 'lattice', hero: andalusHero, hall: andalusHall },
    floral: { id: 'floral', name: 'ورد', variant: 'floral', hero: blushHero, hall: farhaHall, closing: farhaFloral },
    gold: { id: 'gold', name: 'ذهبي كلاسيك', variant: 'framed', hero: goldHero, hall: farhaHall, closing: farhaFloral },
    emerald: { id: 'emerald', name: 'عنّابي مخملي', variant: 'fullbleed', hero: burgundyHero, hall: andalusHall },
    blush: { id: 'blush', cover: 'plain', name: 'وردي حديث', variant: 'airy', hero: blushHero, hall: farhaHall, closing: farhaFloral },
    lettering: { id: 'lettering', cover: 'plain', name: 'الأسماء بس', variant: 'type', hero: '', hall: farhaHall },
    light: { id: 'light', name: 'تجربة ضوء', variant: 'light', hero: burgundyHero, hall: farhaHall },
    // Rebuilt on the shared page: same blocks, same order, same motion.
    story: { id: 'story', cover: 'photo', name: 'ستوري', variant: 'story', hero: farhaHero, hall: farhaHall, closing: farhaFloral },
    film: { id: 'film', cover: 'curtain', name: 'فيلم', variant: 'film', hero: burgundyHero, hall: andalusHall },
    envelope: { id: 'envelope', name: 'ظرف على الترابيزة', variant: 'envelope', hero: farhaStone, hall: farhaHall },
    farha: { id: 'farha', name: 'ليلة الفرح', variant: 'farha', hero: farhaHall, hall: andalusHall, closing: farhaFloral },
    // ── The rest of the set, on the same page ──────────────────────────────
    jasmine: { id: 'jasmine', cover: 'seal', name: 'ياسمين', variant: 'jasmine', hero: jasmineHero, hall: farhaHall, closing: farhaFloral },
    garden: { id: 'garden', cover: 'seal', name: 'حديقة', variant: 'garden', hero: gardenHero, hall: andalusHall },
    bouquet: { id: 'bouquet', cover: 'seal', name: 'باقة', variant: 'bouquet', hero: bouquetHero, hall: farhaHall, closing: farhaFloral },
    court: { id: 'court', name: 'زهور الحوش', variant: 'court', hero: courtHero, hall: andalusHall },
    manuscript: { id: 'manuscript', cover: 'seal', name: 'مخطوطة مذهّبة', variant: 'manuscript', hero: manuscriptHero, hall: goldHero },
    ivory: { id: 'ivory', cover: 'plain', name: 'عاج', variant: 'ivory', hero: ivoryHero, hall: farhaHall },
    velvet: { id: 'velvet', cover: 'curtain', name: 'مخمل أخضر', variant: 'velvet', hero: velvetHero, hall: andalusHall },
    sea: { id: 'sea', cover: 'seal', name: 'بحر', variant: 'sea', hero: seaHero, hall: andalusHall },
    mountain: { id: 'mountain', cover: 'plain', name: 'جبل', variant: 'mountain', hero: mountainHero, hall: farhaHall },
    desert: { id: 'desert', cover: 'seal', name: 'صحراء', variant: 'desert', hero: desertHero, hall: andalusHall },
    album: { id: 'album', cover: 'photo', name: 'ألبوم', variant: 'album', hero: albumHero, hall: farhaHall, closing: farhaFloral },
    cinema: { id: 'cinema', cover: 'curtain', name: 'سينما', variant: 'cinema', hero: cinemaHero, hall: burgundyHero },
    clip: { id: 'clip', cover: 'curtain', name: 'لقطة', variant: 'clip', hero: clipHero, hall: andalusHall },
};
