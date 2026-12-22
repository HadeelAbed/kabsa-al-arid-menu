import React, { useMemo, useState } from 'react';
import { CloseButton } from '@instinct/files';
import { categories, items, restaurant, sar, type Item } from './menu';

import logo from './photos/logo.png';
import heroPhoto from './photos/feast.jpg';
import shwaya from './photos/shwaya.jpg';
import mandi from './photos/mandi.jpg';
import madhbi from './photos/madhbi.jpg';
import charcoal from './photos/charcoal.jpg';
import madghout from './photos/madghout.jpg';
import madghoutMeat from './photos/madghout-meat.jpg';
import meat from './photos/meat.jpg';
import feast from './photos/feast.jpg';
import jareesh from './photos/jareesh.jpg';
import salad from './photos/salad.jpg';
import kanafa from './photos/kanafa.jpg';

const photos: Record<string, string> = {
    shwaya, mandi, madhbi, charcoal, madghout,
    'madghout-meat': madghoutMeat, meat, feast, jareesh, salad, kanafa,
};

type Line = { key: string; id: string; opt: number; qty: number };

const itemById = (id: string) => items.find((i) => i.id === id)!;
const lineTotal = (line: Line) => itemById(line.id).options[line.opt].price * line.qty;

function orderMessage(cart: Line[]) {
    const lines = cart.map((line) => {
        const item = itemById(line.id);
        const option = item.options[line.opt];
        const label = item.options.length > 1 ? ` (${option.label})` : '';
        return `• ${item.name}${label} × ${line.qty} = ${sar(option.price * line.qty)}`;
    });
    const total = cart.reduce((sum, line) => sum + lineTotal(line), 0);
    return [
        'طلب من منيو كبسة العارض',
        ...lines,
        `الإجمالي: ${sar(total)}`,
        '',
        'الاسم:',
        'العنوان أو ملاحظات الطلب:',
    ].join('\n');
}

function ItemPanel({ item, cart, onAdd, onClose }: { item: Item; cart: Line[]; onAdd: (id: string, opt: number, qty: number) => void; onClose: () => void }) {
    const [opt, setOpt] = useState(0);
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);
    const price = item.options[opt].price * qty;
    const count = cart.reduce((sum, line) => sum + line.qty, 0);
    const total = cart.reduce((sum, line) => sum + lineTotal(line), 0);

    return (
        <div className="kb-panel" id={`panel-${item.id}`} role="region" aria-label={`اختيار ${item.name}`}>
            <div className="kb-panel-head">
                <strong>{item.options.length > 1 ? 'اختر الصنف' : item.name}</strong>
                <CloseButton label="إغلاق" onClick={onClose} />
            </div>

            {item.options.length > 1 && (
                <div className="kb-options" role="radiogroup" aria-label="نوع الصنف">
                    {item.options.map((option, index) => (
                        <button
                            key={option.label}
                            type="button"
                            role="radio"
                            aria-checked={opt === index}
                            className={`kb-option${opt === index ? ' is-on' : ''}`}
                            onClick={() => setOpt(index)}
                        >
                            <span>{option.label}</span>
                            <b>{option.price}</b>
                        </button>
                    ))}
                </div>
            )}

            <div className="kb-panel-foot">
                <div className="kb-stepper" aria-label="الكمية">
                    <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} disabled={qty === 1} aria-label="تقليل الكمية">−</button>
                    <span aria-live="polite">{qty}</span>
                    <button type="button" onClick={() => setQty(Math.min(50, qty + 1))} disabled={qty === 50} aria-label="زيادة الكمية">+</button>
                </div>
                <button type="button" className="kb-add" onClick={() => { onAdd(item.id, opt, qty); setAdded(true); }}>
                    أضف للطلب · {sar(price)}
                </button>
            </div>

            {added && (
                <p className="kb-added" role="status">
                    ✓ أُضيف لطلبك. طلبك الآن {count} {count === 1 ? 'صنف' : 'أصناف'} بمجموع {sar(total)}. تقدر ترسله من قسم «طلبك» بعد المنيو.
                </p>
            )}
        </div>
    );
}

function ItemCard({ item, cart, open, onToggle, onAdd, onClose }: {
    item: Item; cart: Line[]; open: boolean; onToggle: () => void;
    onAdd: (id: string, opt: number, qty: number) => void; onClose: () => void;
}) {
    const prices = item.options.map((o) => o.price);
    const from = Math.min(...prices);
    const count = cart.filter((line) => line.id === item.id).reduce((sum, line) => sum + line.qty, 0);
    const photo = item.photo ? photos[item.photo] : undefined;

    return (
        <li className={`kb-item${open ? ' is-open' : ''}${photo ? '' : ' no-photo'}`}>
            <button type="button" className="kb-card" aria-expanded={open} aria-controls={`panel-${item.id}`} onClick={onToggle}>
                {photo && <img className="kb-card-photo" src={photo} alt={item.name} loading="lazy" />}
                <span className="kb-card-text">
                    <span className="kb-card-name">{item.name}</span>
                    {item.note && <span className="kb-card-note">{item.note}</span>}
                    <span className="kb-card-foot">
                        <span className="kb-price">{prices.length > 1 && from !== Math.max(...prices) ? `من ${from}` : from} <i>ر.س</i></span>
                        <span className="kb-plus" aria-hidden="true">{count > 0 ? `×${count}` : '+'}</span>
                    </span>
                </span>
            </button>
            {open && <ItemPanel item={item} cart={cart} onAdd={onAdd} onClose={onClose} />}
        </li>
    );
}

function FeatureCard({ item, cart, open, onToggle, onAdd, onClose }: {
    item: Item; cart: Line[]; open: boolean; onToggle: () => void;
    onAdd: (id: string, opt: number, qty: number) => void; onClose: () => void;
}) {
    const prices = item.options.map((o) => o.price);
    const count = cart.filter((line) => line.id === item.id).reduce((sum, line) => sum + line.qty, 0);
    const photo = item.photo ? photos[item.photo] : undefined;

    return (
        <li className={`kb-feature${open ? ' is-open' : ''}`}>
            <button type="button" className="kb-feature-card" aria-expanded={open} aria-controls={`panel-${item.id}`} onClick={onToggle}>
                {photo && <img className="kb-feature-photo" src={photo} alt={item.name} loading="lazy" />}
                <span className="kb-feature-text">
                    <span className="kb-feature-name">{item.name}</span>
                    {item.note && <span className="kb-feature-note">{item.note}</span>}
                    {item.options.length > 1 && (
                        <span className="kb-feature-opts">
                            {item.options.map((o) => (
                                <span key={o.label}>{o.label} <b>{o.price}</b> <i>ر.س</i></span>
                            ))}
                        </span>
                    )}
                    <span className="kb-feature-foot">
                        <span className="kb-price">من {Math.min(...prices)} <i>ر.س</i></span>
                        <span className="kb-plus" aria-hidden="true">{count > 0 ? `×${count}` : '+'}</span>
                    </span>
                </span>
            </button>
            {open && <ItemPanel item={item} cart={cart} onAdd={onAdd} onClose={onClose} />}
        </li>
    );
}

function RowItem({ item, cart, open, onToggle, onAdd, onClose }: {
    item: Item; cart: Line[]; open: boolean; onToggle: () => void;
    onAdd: (id: string, opt: number, qty: number) => void; onClose: () => void;
}) {
    const price = item.options[0].price;
    const count = cart.filter((line) => line.id === item.id).reduce((sum, line) => sum + line.qty, 0);
    const photo = item.photo ? photos[item.photo] : undefined;

    return (
        <li className={`kb-row-item${open ? ' is-open' : ''}`}>
            <button type="button" className="kb-row" aria-expanded={open} aria-controls={`panel-${item.id}`} onClick={onToggle}>
                {photo && <img className="kb-row-photo" src={photo} alt={item.name} loading="lazy" />}
                <span className="kb-row-name">{item.name}</span>
                <span className="kb-dots" aria-hidden="true" />
                <span className="kb-price">{price} <i>ر.س</i></span>
                <span className="kb-plus" aria-hidden="true">{count > 0 ? `×${count}` : '+'}</span>
            </button>
            {open && <ItemPanel item={item} cart={cart} onAdd={onAdd} onClose={onClose} />}
        </li>
    );
}

export function App() {
    const [cart, setCart] = useState<Line[]>([]);
    const [openId, setOpenId] = useState<string | null>(null);
    const [cat, setCat] = useState('all');
    const [query, setQuery] = useState('');

    const count = cart.reduce((sum, line) => sum + line.qty, 0);
    const total = cart.reduce((sum, line) => sum + lineTotal(line), 0);

    const add = (id: string, opt: number, qty: number) => {
        setCart((current) => {
            const key = `${id}|${opt}`;
            const existing = current.find((line) => line.key === key);
            if (existing) return current.map((line) => (line.key === key ? { ...line, qty: line.qty + qty } : line));
            return [...current, { key, id, opt, qty }];
        });
    };
    const setQty = (key: string, delta: number) => {
        setCart((current) => current
            .map((line) => (line.key === key ? { ...line, qty: Math.max(0, line.qty + delta) } : line))
            .filter((line) => line.qty > 0));
    };

    const visible = useMemo(() => {
        const q = query.trim();
        return items.filter((item) => (cat === 'all' || item.cat === cat)
            && (!q || item.name.includes(q) || (item.note || '').includes(q)));
    }, [cat, query]);

    const sections = categories
        .map((category) => ({ ...category, list: visible.filter((item) => item.cat === category.id) }))
        .filter((section) => section.list.length > 0);

    const message = orderMessage(cart);
    const waHref = `${restaurant.whatsapp}?text=${encodeURIComponent(message)}`;

    return (
        <div className="kb-page" lang="ar" dir="rtl">
            <header className="kb-masthead">
                <div className="kb-wrap kb-masthead-in">
                    <img className="kb-logo" src={logo} alt="كبسة العارض" />
                    <div className="kb-masthead-actions">
                        <a className="kb-ghost kb-phone" href={`tel:${restaurant.phoneE164}`}>{restaurant.phoneDisplay}</a>
                        <a className="kb-cta" href={restaurant.whatsapp} target="_blank" rel="noreferrer">اطلب على واتساب</a>
                    </div>
                </div>
            </header>

            <section className="kb-hero">
                <div className="kb-wrap kb-hero-in">
                    <div className="kb-hero-copy">
                        <p className="kb-eyebrow">منيو كبسة العارض</p>
                        <h1>اختر الذبيحة المناسبة<br /><em>وخلي الباقي علينا</em></h1>
                        <p className="kb-lede">مندي وكبسة ومضغوط على الأصول، وعزائم كاملة للمناسبات. تصفح المنيو، جهّز طلبك، وأرسله على واتساب المطعم.</p>
                        <div className="kb-hero-actions">
                            <a className="kb-cta" href={restaurant.whatsapp} target="_blank" rel="noreferrer">اطلب على واتساب</a>
                            <a className="kb-ghost" href={`tel:${restaurant.phoneE164}`}>اتصل بالمطعم</a>
                        </div>
                        <p className="kb-hero-note">طازج توصلك لباب بيتك. الطلب عبر واتساب أو الاتصال.</p>
                    </div>
                    <div className="kb-hero-media">
                        <img src={heroPhoto} alt="صينية مندي لحم من منيو كبسة العارض" />
                        <span className="kb-hero-badge"><small>للعزائم والمناسبات</small><b>تيس كامل</b></span>
                    </div>
                </div>
            </section>

            <div className="kb-strip">
                <div className="kb-wrap kb-strip-in">
                    <span>مندي وكبسة ومضغوط</span>
                    <span>عزائم وتيس كامل</span>
                    <span>اطلب على واتساب</span>
                </div>
            </div>

            <section className="kb-menu" id="menu">
                <div className="kb-wrap">
                    <div className="kb-controls">
                        <div className="kb-chips" role="tablist" aria-label="أقسام المنيو">
                            <button type="button" role="tab" aria-selected={cat === 'all'} className={`kb-chip${cat === 'all' ? ' is-on' : ''}`} onClick={() => setCat('all')}>الكل</button>
                            {categories.map((category) => (
                                <button key={category.id} type="button" role="tab" aria-selected={cat === category.id} className={`kb-chip${cat === category.id ? ' is-on' : ''}`} onClick={() => setCat(category.id)}>{category.name}</button>
                            ))}
                        </div>
                        <label className="kb-search">
                            <span className="kb-visually-hidden">ابحث في المنيو</span>
                            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن طبق" type="search" />
                        </label>
                    </div>

                    {sections.length === 0 && (
                        <p className="kb-empty">ما لقينا طبق بهذا الاسم. جرّب كلمة ثانية أو ارجع لكل المنيو.</p>
                    )}

                    {sections.map((section) => (
                        <section className="kb-section" key={section.id}>
                            <div className="kb-section-head">
                                <h2>{section.name}</h2>
                                <span className="kb-count">{section.list.length}</span>
                            </div>
                            {section.id === 'feast' ? (
                                <ul className="kb-list">
                                    {section.list.map((item) => (
                                        <FeatureCard key={item.id} item={item} cart={cart} open={openId === item.id}
                                            onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                                            onAdd={add} onClose={() => setOpenId(null)} />
                                    ))}
                                </ul>
                            ) : section.id === 'chicken' || section.id === 'meat' ? (
                                <ul className="kb-grid">
                                    {section.list.map((item) => (
                                        <ItemCard key={item.id} item={item} cart={cart} open={openId === item.id}
                                            onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                                            onAdd={add} onClose={() => setOpenId(null)} />
                                    ))}
                                </ul>
                            ) : (
                                <ul className="kb-list">
                                    {section.list.map((item) => (
                                        <RowItem key={item.id} item={item} cart={cart} open={openId === item.id}
                                            onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                                            onAdd={add} onClose={() => setOpenId(null)} />
                                    ))}
                                </ul>
                            )}
                        </section>
                    ))}
                </div>
            </section>

            <section className="kb-order" id="order">
                <div className="kb-wrap">
                    <div className="kb-order-card">
                        <div className="kb-order-head">
                            <h2>طلبك</h2>
                            {count > 0 && <span>{`${count} ${count === 1 ? 'صنف' : 'أصناف'}`}</span>}
                        </div>

                        {cart.length === 0 ? (
                            <div className="kb-order-empty">
                                <span className="kb-order-empty-icon" aria-hidden="true">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 7h14l-1.6 8.8a2 2 0 0 1-2 1.6H9.4a2 2 0 0 1-2-1.6L5.6 5.2A1.6 1.6 0 0 0 4 4H2.5" /><circle cx="9.5" cy="20" r="1.2" /><circle cx="17" cy="20" r="1.2" /></svg>
                                </span>
                                <b>سلتك فاضية</b>
                                <span className="kb-order-empty-text">افتح أي طبق من المنيو، اختار الحجم والكمية، وبيتجمع طلبك هنا جاهز للإرسال على واتساب المطعم.</span>
                            </div>
                        ) : (
                            <>
                                <ul className="kb-order-lines">
                                    {cart.map((line) => {
                                        const item = itemById(line.id);
                                        const option = item.options[line.opt];
                                        return (
                                            <li key={line.key}>
                                                <span className="kb-order-name">
                                                    {item.name}
                                                    {item.options.length > 1 && <small>{option.label}</small>}
                                                </span>
                                                <span className="kb-stepper kb-stepper-sm">
                                                    <button type="button" onClick={() => setQty(line.key, -1)} aria-label={`تقليل ${item.name}`}>−</button>
                                                    <span>{line.qty}</span>
                                                    <button type="button" onClick={() => setQty(line.key, 1)} aria-label={`زيادة ${item.name}`}>+</button>
                                                </span>
                                                <b className="kb-order-price">{sar(lineTotal(line))}</b>
                                            </li>
                                        );
                                    })}
                                </ul>

                                <div className="kb-order-total"><span>الإجمالي</span><b>{sar(total)}</b></div>

                                <div className="kb-bubble">
                                    <span className="kb-bubble-label">هذا نص الرسالة اللي بتوصل واتساب المطعم</span>
                                    <pre>{message}</pre>
                                </div>

                                <a className="kb-cta kb-cta-wide" href={waHref} target="_blank" rel="noreferrer">أرسل الطلب على واتساب</a>
                                <button type="button" className="kb-clear" onClick={() => setCart([])}>تفريغ الطلب</button>
                            </>
                        )}
                    </div>
                </div>
            </section>

            <section className="kb-info">
                <div className="kb-wrap kb-info-in">
                    <div>
                        <h2>الطلب والتواصل</h2>
                        <ul className="kb-links">
                            <li><a href={restaurant.whatsapp} target="_blank" rel="noreferrer">واتساب الطلبات <small dir="ltr">+966 53 991 1335</small></a></li>
                            <li><a href={`tel:${restaurant.phoneE164}`}>اتصال <small>{restaurant.phoneDisplay}</small></a></li>
                            <li><a href={restaurant.maps} target="_blank" rel="noreferrer">موقع المطعم في الرياض <small>Google Maps</small></a></li>
                        </ul>
                    </div>
                    <div>
                        <h2>حسابات المطعم</h2>
                        <ul className="kb-links">
                            <li><a href={restaurant.x} target="_blank" rel="noreferrer">X <small>@KabsaAlearid</small></a></li>
                            <li><a href={restaurant.snapchat} target="_blank" rel="noreferrer">سناب شات <small>كبسة العارض</small></a></li>
                            <li><a href={restaurant.menuPdf} target="_blank" rel="noreferrer">منيو المطعم PDF <small>منيو 2026</small></a></li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="kb-pitch">
                <div className="kb-wrap">
                    <div className="kb-pitch-card">
                        <h2>المنيو الرقمي</h2>
                        <div className="kb-pitch-cols">
                            <div>
                                <h3>شو يقدم</h3>
                                <ul className="kb-pitch-points">
                                    <li>يفتح من أي جوال بمجرد مسح رمز QR على الطاولة، بدون تطبيق وتحميل.</li>
                                    <li>السعر يتحدث من مكان واحد، بدون إعادة طباعة المنيو كل مرة.</li>
                                    <li>الزبون يجهز طلبه ويرسله على واتساب المطعم جاهز، بدون مكالمات.</li>
                                </ul>
                            </div>
                            <div>
                                <h3>جاهز للتفعيل</h3>
                                <ul className="kb-pitch-todo">
                                    <li>تأكيد الأسعار الحالية قبل النشر.</li>
                                    <li>صور الأطباق من المطعم بدل الصور الحالية.</li>
                                    <li>أوقات العمل والعنوان التفصيلي ورسوم التوصيل.</li>
                                    <li>رقم الواتساب الرسمي للطلبات ورمز QR للطاولات.</li>
                                </ul>
                            </div>
                        </div>
                        <p className="kb-pitch-note">هذا القسم جزء من العرض ويُنزع قبل تسليم المنيو للمطعم.</p>
                    </div>
                </div>
            </section>

            <footer className="kb-footer">
                <div className="kb-wrap">
                    <p>نموذج عرض غير رسمي، مبني على منيو كبسة العارض 2026. ليس موقع المطعم الرسمي، ولا يرسل طلبات ولا يستقبل دفع.</p>
                    <p className="kb-footer-small">الأسعار بالريال السعودي كما وردت في المنيو. أوقات العمل والتوصيل غير مذكورة في المنيو، وتُضاف عند التشغيل.</p>
                </div>
            </footer>
        </div>
    );
}
