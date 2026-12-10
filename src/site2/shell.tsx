import React from 'react';
import { Link } from './router';

const NAV = [
    { to: '/#process', label: 'كيف بيشتغل' },
    { to: '/collection', label: 'التصميمات' },
    { to: '/#pricing', label: 'الأسعار' },
];

export function Header() {
    return <header className="m-head">
        <div className="m-wrap m-head-in">
            <Link to="/" className="m-logo" ariaLabel="Invite Atelier">Invite<span>Atelier</span></Link>
            <nav className="m-nav" aria-label="التنقل">
                {NAV.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
            </nav>
            <Link to="/#studio" className="m-btn m-btn-ink">ابدأ دلوقتي</Link>
        </div>
    </header>;
}

export function Footer() {
    return <footer className="m-foot">
        <div className="m-wrap m-foot-in">
            <div className="m-foot-brand">
                <p className="m-logo m-logo-lg">Invite<span>Atelier</span></p>
                <p>دعوات رقمية للأفراح والمناسبات. مصممة بعناية، وبتوصل كلينك واحد.</p>
            </div>
            <div>
                <p className="m-foot-title">المنتج</p>
                <Link to="/#pricing">الأسعار</Link>
                <Link to="/collection">التصميمات</Link>
            </div>
            <div>
                <p className="m-foot-title">الشركة</p>
                <Link to="/#contact">تواصل معانا</Link>
                <Link to="/#faq">أسئلة شائعة</Link>
            </div>
            <div>
                <p className="m-foot-title">الدعم</p>
                <Link to="/#guarantee">الاسترداد</Link>
                <Link to="/#guarantee">الخصوصية</Link>
                <Link to="/#guarantee">الشروط</Link>
            </div>
        </div>
        <div className="m-wrap m-foot-end">© ٢٠٢٦ Invite Atelier. كل الحقوق محفوظة.</div>
    </footer>;
}

export function Label({ children }: { children: React.ReactNode }) {
    return <p className="m-label"><span className="m-dash" aria-hidden="true" />{children}</p>;
}
