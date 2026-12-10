import React from 'react';
import { COLLECTIONS, DESIGNS, EXTRAS, FAQ, WHATS_ON } from './catalog';
import { DesignGrid } from './cards';
import { Footer, Header, Label } from './shell';
import { Link } from './router';

const BENEFITS = [
    'دفعة واحدة', 'من غير اشتراك', 'متابعة الردود', 'بأكتر من لغة', 'ضمان استرداد ١٤ يوم',
    'جاهزة في دقايق', 'الضيف مش محتاج تطبيق', 'ضيوف غير محدودين',
];

const STEPS = [
    { n: '٠١', title: 'اختار تصميم', body: 'اختار المناسبة والتصميم، ضيف اللغات والإضافات، وادفع مرة واحدة. من غير اشتراك، وضمان استرداد ١٤ يوم.' },
    { n: '٠٢', title: 'خليها على مزاجك', body: 'اكتب الأسماء وتفاصيل الفرح في كل لغة اختارتها، وبعدها اختار الموسيقى والظرف. وتقدر تفضل تعدّل حتى بعد ما تبعتها.' },
    { n: '٠٣', title: 'ابعت اللينك', body: 'انسخ اللينك وابعته واتساب أو رسالة. الضيف بيفتحه على موبايله، بيرد في كام لمسة، وكل رد بيوصلك في لوحة التحكم.' },
];

const LANGUAGES = ['العربية', 'English', 'Français', 'Deutsch', 'Italiano', 'Español', 'Türkçe', 'Русский', 'Nederlands', 'Polski', 'Português', 'Norsk'];

const GUESTS = [
    { name: 'منة الله حسن', state: 'مؤكد', size: '٢', diet: 'نباتي', note: 'مستنيين اليوم ده!' },
    { name: 'أحمد سمير', state: 'مؤكد', size: '١', diet: '—', note: '' },
    { name: 'سلمى فؤاد', state: 'معتذر', size: '—', diet: '—', note: '' },
    { name: 'كريم عادل', state: 'معتذر', size: '—', diet: '—', note: '' },
    { name: 'نور الشريف', state: 'مؤكد', size: '٢', diet: 'من غير لاكتوز', note: '' },
];

export function Home() {
    return <div className="m">
        <Header />

        <section className="m-hero">
            <div className="m-wrap">
                <Label>دعوات فرح رقمية</Label>
                <h1 className="m-hero-title">دعوة <span className="m-soft">هيفتحوها</span><br /><em>مرتين</em></h1>
                <p className="m-hero-line">صمّمها في دقايق، ابعتها لينك، واجمع الردود في مكان واحد. من غير طباعة، من غير بريد، ومن غير ما تجري ورا حد.</p>
                <div className="m-hero-actions">
                    <Link to="/#studio" className="m-btn m-btn-ink">ابدأ التصميم</Link>
                    <Link to="/collection" className="m-btn m-btn-line">شوف نماذج</Link>
                </div>
                <ul className="m-hero-facts">
                    <li>دفعة واحدة من ٥٩$</li>
                    <li>من غير اشتراك</li>
                    <li>متابعة الردود مشمولة</li>
                </ul>
            </div>
        </section>

        <div className="m-marquee" aria-hidden="true">
            <div className="m-marquee-in">
                {BENEFITS.concat(BENEFITS).map((item, index) => <span key={item + index}>{item}<i /></span>)}
            </div>
        </div>

        <section className="m-sec" id="process">
            <div className="m-wrap">
                <Label>الخطوات</Label>
                <h2 className="m-h2">كيف بيشتغل</h2>
                <p className="m-lead">اختار تصميم، املا بياناتك، ابعت اللينك. كل الحكاية كده.</p>
                <div className="m-steps">
                    {STEPS.map((step) => <div key={step.n} className="m-step">
                        <p className="m-step-n">{step.n}</p>
                        <h3>{step.title}</h3>
                        <p>{step.body}</p>
                    </div>)}
                </div>
            </div>
        </section>

        <section className="m-sec m-sec-line">
            <div className="m-wrap m-two">
                <div>
                    <h2 className="m-h2">دعوة ورق ولا دعوة رقمية؟</h2>
                    <p className="m-lead">الورق جميل، فيه تقليد وملمس وإحساس. بس الدعوة الرقمية بتوفّر الطباعة والبريد، وبتوصل في لحظة، وبتجمع الردود بدالك، من غير ما تخسر الشكل.</p>
                </div>
                <div className="m-compare">
                    <div className="m-compare-col">
                        <p className="m-compare-title">دعوة ورق</p>
                        <ul>
                            <li><span>التصميم</span><b>١٥٠$</b></li>
                            <li><span>طباعة (١٠٠ نسخة)</span><b>٢٠٠$</b></li>
                            <li><span>أظرف وختم</span><b>١٠٠$</b></li>
                            <li><span>بريد</span><b>١٠٠$</b></li>
                        </ul>
                        <p className="m-compare-total"><span>الإجمالي</span><b>~٥٥٠$</b></p>
                    </div>
                    <div className="m-compare-col m-compare-win">
                        <p className="m-compare-title">دعوة رقمية <i>الأوفر</i></p>
                        <ul>
                            <li>من غير طباعة ولا شحن</li>
                            <li>لوحة ضيوف</li>
                            <li>تأكيدات فورية</li>
                            <li>متاحة دايمًا على الموبايل</li>
                        </ul>
                        <p className="m-compare-total"><span>توفير</span><b>+٤٩٠$</b></p>
                    </div>
                </div>
            </div>
        </section>

        <section className="m-sec m-sec-line">
            <div className="m-wrap">
                <Label>لوحة خاصة</Label>
                <h2 className="m-h2">كل حاجة تحت السيطرة،<br />في مكان واحد</h2>
                <p className="m-lead">ورا كل دعوة لوحة تحكم خاصة بتنظّملك كل حاجة: مين جاي، مين معتذر، ومين عايز أكل من غير لبن.</p>
                <div className="m-panel">
                    <div className="m-dash-top">
                        <span>invite-atelier.com/dashboard</span>
                        <b>لوحة الدعوة</b>
                    </div>
                    <div className="m-dash-stats">
                        <div><b>٣</b><span>مؤكد</span></div>
                        <div><b>٢</b><span>معتذر</span></div>
                        <div><b>٥</b><span>إجمالي الضيوف</span></div>
                    </div>
                    <table className="m-dash-table">
                        <thead><tr><th>الضيف</th><th>الحالة</th><th>العدد</th><th>الأكل</th></tr></thead>
                        <tbody>
                            {GUESTS.map((guest) => <tr key={guest.name}>
                                <td>{guest.name}</td>
                                <td className={guest.state === 'مؤكد' ? 'is-yes' : 'is-no'}>{guest.state}</td>
                                <td>{guest.size}</td>
                                <td>{guest.diet}</td>
                            </tr>)}
                        </tbody>
                    </table>
                </div>
                <div className="m-feats">
                    <div><h3>تحكم في الحضور</h3><p>تأكيدات فورية وواضحة، مين جاي ومين لأ.</p></div>
                    <div><h3>المتطلبات الغذائية</h3><p>الحساسية والأكل المخصوص لكل ضيف في مكان واحد.</p></div>
                    <div><h3>صدّر القوايم</h3><p>نزّل كل البيانات في ملف تفتحه على أي برنامج.</p></div>
                </div>
            </div>
        </section>

        <section className="m-sec m-sec-line">
            <div className="m-wrap m-two">
                <div>
                    <Label>بأكتر من لغة</Label>
                    <h2 className="m-h2">دعوتك،<br />بأي لغة</h2>
                    <p className="m-lead">بنكتب الدعوة باللغة اللي محتاجها. فرح دولي؟ مفيش مشكلة.</p>
                    <ul className="m-ticks">
                        <li>كل دعوة بأكتر من لغة تختارها</li>
                        <li>تبديل سهل للضيف من غير ما يسأل</li>
                        <li>مناسب للعيلة والأصحاب اللي من بره</li>
                    </ul>
                </div>
                <ul className="m-langs">
                    {LANGUAGES.map((language) => <li key={language}>{language}</li>)}
                </ul>
            </div>
        </section>

        <section className="m-sec m-sec-line" id="themes">
            <div className="m-wrap">
                <Label>الكوليكشن</Label>
                <h2 className="m-h2">اختار تصميمك</h2>
                <p className="m-lead">كل تصميم له ألوانه وخطوطه ومزاجه. الظرف والموسيقى بتختارهم لوحدهم.</p>
                <div className="m-tabs">
                    {COLLECTIONS.map((collection) => <Link key={collection.id}
                        to={collection.id === 'wedding' ? '/collection' : '/collection'}
                        className={'m-tab' + (collection.id === 'wedding' ? ' is-on' : '')}>{collection.name}</Link>)}
                </div>
                <DesignGrid designs={DESIGNS.slice(0, 12)} />
                <div className="m-row-end">
                    <Link to="/collection" className="m-btn m-btn-line">شوف الـ٢٣ تصميم</Link>
                </div>
            </div>
        </section>

        <section className="m-sec m-sec-line" id="pricing">
            <div className="m-wrap">
                <Label>أسعار واضحة</Label>
                <h2 className="m-h2">ادفع بس على اللي محتاجه</h2>
                <p className="m-lead">من غير اشتراكات، ومن غير رسوم مخفية.</p>
                <div className="m-prices">
                    {COLLECTIONS.map((collection) => <div key={collection.id} className="m-price">
                        <p className="m-price-name">{collection.name}</p>
                        <p className="m-price-num">${collection.price}</p>
                        <p className="m-price-note">مرة واحدة</p>
                        <p className="m-price-line">{collection.line}</p>
                    </div>)}
                </div>
                <div className="m-row-end">
                    <Link to="/#studio" className="m-btn m-btn-ink">ابدأ التصميم</Link>
                    <p className="m-fine">ضمان استرداد ١٤ يوم · دفع آمن عبر Stripe</p>
                </div>
            </div>
        </section>

        <section className="m-sec m-sec-line">
            <div className="m-wrap m-two">
                <div>
                    <h2 className="m-h3">إيه اللي في الدعوة؟</h2>
                    <ul className="m-ticks">
                        {WHATS_ON.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <p className="m-fine">* املاها بتفاصيلك أو سيبها فاضية، ومش هتظهر في الدعوة.</p>
                </div>
                <div>
                    <h2 className="m-h3">إضافات اختيارية</h2>
                    <ul className="m-extras">
                        {EXTRAS.map((extra) => <li key={extra.name}>
                            <span className="m-extra-name">{extra.name}</span>
                            <span className="m-extra-price">+${extra.price}</span>
                            <p>{extra.note}</p>
                        </li>)}
                    </ul>
                </div>
            </div>
        </section>

        <section className="m-sec m-sec-line">
            <div className="m-wrap m-bespoke">
                <Label>على مزاجك</Label>
                <h2 className="m-h2">حاجة مخصوص ليك؟</h2>
                <p className="m-lead">لو مفيش تصميم عاجبك، بنعمل واحد من الأول. قولنا بتتخيل إيه وبنبعتلك عرض سعر على اللي انت عايزه.</p>
                <ul className="m-ticks">
                    <li>مناسبتك وإمتى ناوي تبعت الدعوات</li>
                    <li>اللغات اللي ضيوفك بيتكلموها</li>
                    <li>أفكارك وألوانك أو حاجة شوفتها وعجبتك</li>
                </ul>
                <Link to="/#studio" className="m-btn m-btn-line">اطلب عرض سعر</Link>
            </div>
        </section>

        <section className="m-sec m-sec-line" id="guarantee">
            <div className="m-wrap m-three">
                <div><h3>ضمان استرداد ١٤ يوم</h3><p>مش عاجبك؟ اكتبلنا في ١٤ يوم من الدفع وبنرجعلك الفلوس كاملة، من غير ما تقول السبب.</p></div>
                <div><h3>بنرد في ٢٤ ساعة</h3><p>اكتبلنا قبل ما تشتري أو بعدها، في أي وقت.</p></div>
                <div><h3>دفع آمن عبر Stripe</h3><p>Stripe بيمسك الدفع من الأول للآخر. دفعة واحدة، من غير اشتراك، وبيانات كارتك مش بتوصل لسيرفراتنا.</p></div>
            </div>
        </section>

        <section className="m-sec m-sec-line" id="faq">
            <div className="m-wrap m-faq-wrap">
                <h2 className="m-h2">أسئلة شائعة</h2>
                <div className="m-faq">
                    {FAQ.map((item) => <details key={item.q}>
                        <summary>{item.q}</summary>
                        <p>{item.a}</p>
                    </details>)}
                </div>
            </div>
        </section>

        <section className="m-sec m-cta">
            <div className="m-wrap">
                <h2 className="m-h2">جاهز تبعت دعوتك؟</h2>
                <p className="m-lead">اختار تصميم، ضيف بياناتك، وابعت اللينك نفس اليوم. وتقدر تعدّل حتى بعد ما الضيوف يفتحوا.</p>
                <Link to="/#studio" className="m-btn m-btn-ink">اعمل دعوتك</Link>
            </div>
        </section>

        <Footer />
    </div>;
}
