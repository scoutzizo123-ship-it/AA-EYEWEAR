import { useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import {
  ArrowRight, Bot, Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp,
  Grid2X2, Heart, Instagram, Menu, MessageCircle, Minus, Moon, PackageCheck, Plus, Search,
  Send, ShoppingBag, Sparkles, Sun, Truck, UserRound, X,
} from "lucide-react";
import { categories, defaultSettings, type Language, type Product, type StoreSettings } from "@shared/catalog";
import { trpc } from "@/lib/trpc";
import { cartCount, cartSubtotal, createWhatsAppMessage, deliveryFor, formatMad, loadCart, persistCart, whatsappUrl, type CartLine } from "@/lib/store";
import { useTheme } from "@/contexts/ThemeContext";

const copy = {
  en: {
    home: "Home", shop: "Shop", new: "New arrivals", collections: "Collections", about: "About", contact: "Contact", cart: "Cart",
    discover: "Discover your style", modern: "Modern eyewear. Timeless confidence.", shopCollection: "Shop collection", discoverMore: "Discover more",
    featured: "The edit", featuredDesc: "Selected frames for the season ahead.", allFrames: "View all frames", newest: "Just in", best: "Most wanted",
    storyEyebrow: "Our point of view", story: "A sharper point of view.", storyBody: "AA EYEWEAR is a modern eyewear label for people who treat every detail as part of the look. Carefully selected frames, considered prices, and confidence that stays with you.", readStory: "Read our story",
    benefitsTitle: "Made to move with you", benefit1: "Fast delivery", benefit1Body: "Morocco-wide delivery with clear fees at checkout.", benefit2: "Cash on delivery", benefit2Body: "Order with confidence and pay when it arrives.", benefit3: "Need a second opinion?", benefit3Body: "Message us on WhatsApp for frame advice.",
    shopTitle: "Find your frame", shopSub: "A considered collection of modern sunglasses, selected in Morocco.", search: "Search frames", filter: "Filter", sort: "Sort", newestSort: "Newest", priceLow: "Price: low to high", priceHigh: "Price: high to low", featuredSort: "Featured",
    add: "Add to cart", buyWhatsApp: "Buy via WhatsApp", details: "View details", inStock: "In stock", lowStock: "Only {n} left", soldOut: "Sold out", color: "Colors", category: "Category",
    cartTitle: "Your cart", emptyCart: "Your cart is waiting for a good pair.", continue: "Continue shopping", subtotal: "Subtotal", delivery: "Delivery", total: "Total", checkout: "Checkout", free: "Free",
    checkoutTitle: "Checkout", deliveryDetails: "Delivery details", fullName: "Full name", phone: "Phone number", city: "City", address: "Full address", notes: "Additional delivery instructions", placeOrder: "Place order", cod: "Cash on delivery", orderSent: "Your order is ready", orderSentBody: "Send your order to AA EYEWEAR on WhatsApp to confirm delivery.", openWhatsApp: "Open WhatsApp", backToShop: "Back to shop", required: "Please complete the required fields.",
    aboutTitle: "See the style. Own the moment.", contactTitle: "Let’s talk frames.", contactBody: "Questions about fit, delivery, or a style you saw on Instagram? We’re one message away.", whatsapp: "WhatsApp us", follow: "Follow on Instagram", newsletter: "The frame edit, in your inbox.", newsletterBody: "Occasional drops, new arrivals and styling notes. No noise.", email: "Your email address", join: "Join the list", instagramTitle: "Seen on the street", instagramBody: "Follow @aa__lens for the latest frames and everyday inspiration.",
    faq: "Frequently asked questions", deliveryInfo: "Delivery information", returnPolicy: "Return policy", editPlaceholder: "Edit this placeholder before launch.", menu: "Menu", close: "Close",
  },
  fr: {
    home: "Accueil", shop: "Boutique", new: "Nouveautés", collections: "Collections", about: "À propos", contact: "Contact", cart: "Panier",
    discover: "Trouvez votre style", modern: "Lunettes modernes. Confiance intemporelle.", shopCollection: "Voir la collection", discoverMore: "Découvrir",
    featured: "La sélection", featuredDesc: "Des montures choisies pour la saison.", allFrames: "Voir toutes les montures", newest: "Nouveautés", best: "Les plus aimées",
    storyEyebrow: "Notre vision", story: "Un style plus affirmé.", storyBody: "AA EYEWEAR est une marque de lunettes moderne pour celles et ceux qui considèrent chaque détail comme une partie du look. Des montures choisies, des prix justes et une confiance qui vous accompagne.", readStory: "Notre histoire",
    benefitsTitle: "Pensées pour bouger avec vous", benefit1: "Livraison rapide", benefit1Body: "Livraison partout au Maroc avec des frais clairs.", benefit2: "Paiement à la livraison", benefit2Body: "Commandez sereinement et payez à l’arrivée.", benefit3: "Besoin d’un avis ?", benefit3Body: "Écrivez-nous sur WhatsApp pour un conseil.",
    shopTitle: "Trouvez votre monture", shopSub: "Une collection de lunettes modernes, sélectionnée au Maroc.", search: "Rechercher", filter: "Filtrer", sort: "Trier", newestSort: "Nouveautés", priceLow: "Prix croissant", priceHigh: "Prix décroissant", featuredSort: "Sélection",
    add: "Ajouter au panier", buyWhatsApp: "Acheter via WhatsApp", details: "Voir les détails", inStock: "En stock", lowStock: "Plus que {n}", soldOut: "Épuisé", color: "Couleurs", category: "Catégorie",
    cartTitle: "Votre panier", emptyCart: "Votre panier attend sa prochaine monture.", continue: "Continuer mes achats", subtotal: "Sous-total", delivery: "Livraison", total: "Total", checkout: "Commander", free: "Offerte",
    checkoutTitle: "Commande", deliveryDetails: "Informations de livraison", fullName: "Nom complet", phone: "Téléphone", city: "Ville", address: "Adresse complète", notes: "Instructions de livraison", placeOrder: "Valider la commande", cod: "Paiement à la livraison", orderSent: "Votre commande est prête", orderSentBody: "Envoyez votre commande à AA EYEWEAR sur WhatsApp pour confirmer la livraison.", openWhatsApp: "Ouvrir WhatsApp", backToShop: "Retour à la boutique", required: "Veuillez compléter les champs obligatoires.",
    aboutTitle: "Voyez le style. Vivez le moment.", contactTitle: "Parlons montures.", contactBody: "Une question sur la forme, la livraison ou un style vu sur Instagram ? Écrivez-nous.", whatsapp: "Écrire sur WhatsApp", follow: "Suivre sur Instagram", newsletter: "La sélection dans votre boîte.", newsletterBody: "Nouveautés, drops et conseils de style. Rien de plus.", email: "Votre adresse email", join: "S’inscrire", instagramTitle: "Dans la rue", instagramBody: "Suivez @aa__lens pour les nouvelles montures.",
    faq: "Questions fréquentes", deliveryInfo: "Livraison", returnPolicy: "Retours", editPlaceholder: "Modifiez ce placeholder avant le lancement.", menu: "Menu", close: "Fermer",
  },
  ar: {
    home: "الرئيسية", shop: "المتجر", new: "وصل حديثاً", collections: "المجموعات", about: "من نحن", contact: "تواصل معنا", cart: "السلة",
    discover: "اكتشف أسلوبك", modern: "نظارات عصرية. ثقة خالدة.", shopCollection: "تسوق المجموعة", discoverMore: "اكتشف المزيد",
    featured: "اختياراتنا", featuredDesc: "إطارات مختارة للموسم الجديد.", allFrames: "عرض كل الإطارات", newest: "وصل حديثاً", best: "الأكثر طلباً",
    storyEyebrow: "رؤيتنا", story: "أسلوب أكثر حضوراً.", storyBody: "AA EYEWEAR علامة عصرية للنظارات لكل من يرى أن كل تفصيل جزء من الإطلالة. إطارات مختارة، أسعار مناسبة، وثقة ترافقك دائماً.", readStory: "قصتنا",
    benefitsTitle: "مصممة لترافقك", benefit1: "توصيل سريع", benefit1Body: "توصيل في جميع أنحاء المغرب برسوم واضحة.", benefit2: "الدفع عند الاستلام", benefit2Body: "اطلب بثقة وادفع عند الوصول.", benefit3: "تحتاج رأياً؟", benefit3Body: "راسلنا على واتساب لمساعدة اختيار الإطار.",
    shopTitle: "اعثر على إطارك", shopSub: "مجموعة مختارة من النظارات العصرية في المغرب.", search: "ابحث عن إطار", filter: "تصفية", sort: "ترتيب", newestSort: "الأحدث", priceLow: "السعر: من الأقل", priceHigh: "السعر: من الأعلى", featuredSort: "مختارة",
    add: "أضف إلى السلة", buyWhatsApp: "اشتر عبر واتساب", details: "التفاصيل", inStock: "متوفر", lowStock: "بقي {n} فقط", soldOut: "نفد", color: "الألوان", category: "الفئة",
    cartTitle: "سلتك", emptyCart: "سلتك تنتظر الإطار المناسب.", continue: "مواصلة التسوق", subtotal: "المجموع الفرعي", delivery: "التوصيل", total: "الإجمالي", checkout: "إتمام الطلب", free: "مجاني",
    checkoutTitle: "إتمام الطلب", deliveryDetails: "تفاصيل التوصيل", fullName: "الاسم الكامل", phone: "رقم الهاتف", city: "المدينة", address: "العنوان الكامل", notes: "تعليمات إضافية للتوصيل", placeOrder: "تأكيد الطلب", cod: "الدفع عند الاستلام", orderSent: "طلبك جاهز", orderSentBody: "أرسل طلبك إلى AA EYEWEAR عبر واتساب لتأكيد التوصيل.", openWhatsApp: "فتح واتساب", backToShop: "العودة للمتجر", required: "يرجى إكمال الحقول المطلوبة.",
    aboutTitle: "رأِ الأسلوب. عش اللحظة.", contactTitle: "لنتحدث عن الإطارات.", contactBody: "لديك سؤال عن المقاس أو التوصيل أو موديل رأيته على إنستغرام؟ نحن هنا.", whatsapp: "راسلنا على واتساب", follow: "تابعنا على إنستغرام", newsletter: "اختياراتنا في بريدك.", newsletterBody: "وصل حديثاً، إصدارات ونصائح أسلوب. بدون ضجيج.", email: "بريدك الإلكتروني", join: "انضم للقائمة", instagramTitle: "في الشارع", instagramBody: "تابع @aa__lens لأحدث الإطارات والإلهام اليومي.",
    faq: "الأسئلة الشائعة", deliveryInfo: "معلومات التوصيل", returnPolicy: "سياسة الإرجاع", editPlaceholder: "عدّل هذا النص قبل الإطلاق.", menu: "القائمة", close: "إغلاق",
  },
} as const;

type Copy = { [K in keyof typeof copy.en]: string };

function Logo({ compact = false }: { compact?: boolean }) {
  return <div className={compact ? "logo logo--compact" : "logo"} aria-label="AA EYEWEAR"><span className="logo-mark">A<span>A</span></span>{!compact && <span className="logo-wordmark">AA EYEWEAR</span>}</div>;
}

function LanguageSwitch({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  return <div className="language-switch" aria-label="Language selector">
    {(["en", "fr", "ar"] as Language[]).map(item => <button key={item} className={language === item ? "is-active" : ""} onClick={() => setLanguage(item)}>{item.toUpperCase()}</button>)}
  </div>;
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  if (!toggleTheme) return null;
  const isDark = theme === "dark";
  return <button className="theme-toggle" onClick={toggleTheme} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={isDark}>{isDark ? <Sun size={16} /> : <Moon size={16} />}<span>{isDark ? "Light" : "Dark"}</span></button>;
}

function ProductCard({ product, copy: t, onAdd, onView, onWhatsApp }: { product: Product; copy: Copy; onAdd: (product: Product) => void; onView: (product: Product) => void; onWhatsApp: (product: Product) => void }) {
  return <article className="product-card">
    <button className="product-image-wrap" onClick={() => onView(product)} aria-label={`${t.details}: ${product.name}`}>
      <img src={product.images[0]} alt={`${product.name} sunglasses — ${product.category}`} className="product-image" />
      <span className="product-badge">{product.newArrival ? "NEW" : product.bestSeller ? "BEST" : "AA"}</span>
      <span className="product-quick">{t.details} <ArrowRight size={14} /></span>
    </button>
    <div className="product-meta">
      <div><p className="eyebrow">{product.category}</p><h3>{product.name}</h3></div>
      <strong>{formatMad(product.price)}</strong>
    </div>
    <div className="product-colors"><span>{t.color}</span>{product.colors.map(color => <span className="color-chip" key={color}>{color}</span>)}</div>
    <div className="product-actions"><button className="button button--dark button--small" onClick={() => onAdd(product)} disabled={!product.available || product.stock < 1}>{product.stock < 1 ? t.soldOut : t.add}</button><button className="icon-link" onClick={() => onWhatsApp(product)} aria-label={`${t.buyWhatsApp}: ${product.name}`}><Send size={15} /></button></div>
  </article>;
}

function Header({ t, language, setLanguage, count, setCartOpen, scrolled }: { t: Copy; language: Language; setLanguage: (language: Language) => void; count: number; setCartOpen: (open: boolean) => void; scrolled: boolean }) {
  const [, navigate] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const closeMenu = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeMenu);
    return () => window.removeEventListener("keydown", closeMenu);
  }, []);
  const go = (path: string) => { navigate(path); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
    <div className="announcement"><span>FREE DELIVERY OVER 700 DH</span><span className="announcement-dot">•</span><span>MADE FOR MOROCCO</span></div>
    <div className="nav-shell container">
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? t.close : t.menu}>{menuOpen ? <X /> : <Menu />}</button>
      <button className="brand-button" onClick={() => go("/")}><Logo /></button>
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"}>
        <button onClick={() => go("/")}>{t.home}</button><button onClick={() => go("/shop")}>{t.shop}</button><button onClick={() => go("/shop?filter=new")}>{t.new}</button><button onClick={() => go("/shop?filter=collection")}>{t.collections}</button><button onClick={() => go("/about")}>{t.about}</button><button onClick={() => go("/contact")}>{t.contact}</button>
      </nav>
      <div className="nav-actions"><LanguageSwitch language={language} setLanguage={setLanguage} /><ThemeToggle /><button className="cart-button" onClick={() => setCartOpen(true)} aria-label={t.cart}><ShoppingBag size={18} /><span>{count}</span></button></div>
    </div>
  </header>;
}

function Hero({ t, onShop }: { t: Copy; onShop: () => void }) {
  return <section className="hero container">
    <div className="hero-copy"><p className="eyebrow eyebrow--light"><span>01</span> AA EYEWEAR / MOROCCO</p><h1>{t.discover}</h1><p className="hero-subtitle">{t.modern}</p><div className="hero-actions"><button className="button button--light" onClick={onShop}>{t.shopCollection} <ArrowRight size={17} /></button><button className="text-button text-button--light" onClick={() => document.getElementById("story")?.scrollIntoView({ behavior: "smooth" })}>{t.discoverMore}</button></div></div>
    <div className="hero-image"><img src="/manus-storage/async-images/sj43TWwUqAkVu0P48JPmUu/image-1.webp" alt="AA EYEWEAR model wearing black sunglasses" /><div className="hero-caption"><span>AA / 001</span><span>SEE THE STYLE.</span></div></div>
    <div className="hero-side-note">EST. 2024<br />MARRAKECH · MAROC</div>
  </section>;
}

function Benefits({ t }: { t: Copy }) {
  const items = [[Truck, t.benefit1, t.benefit1Body], [PackageCheck, t.benefit2, t.benefit2Body], [CircleHelp, t.benefit3, t.benefit3Body]] as const;
  return <section className="benefits container"><p className="section-kicker">02 / THE AA STANDARD</p><h2>{t.benefitsTitle}</h2><div className="benefit-grid">{items.map(([Icon, title, body]) => <div className="benefit" key={title}><Icon size={21} strokeWidth={1.5} /><div><h3>{title}</h3><p>{body}</p></div></div>)}</div></section>;
}

function Story({ t, go }: { t: Copy; go: (path: string) => void }) {
  return <section className="story container" id="story"><div className="story-image"><img src="/manus-storage/async-images/sj43TWwUqAkVu0P48JPmUu/image-4.webp" alt="Amber tortoiseshell sunglasses in a quiet editorial composition" /><span>03 / OUR POINT OF VIEW</span></div><div className="story-copy"><p className="eyebrow">{t.storyEyebrow}</p><h2>{t.story}</h2><p>{t.storyBody}</p><button className="text-button" onClick={() => go("/about")}>{t.readStory} <ArrowRight size={15} /></button></div></section>;
}

function InstagramBlock({ t, settings }: { t: Copy; settings: StoreSettings }) {
  return <section className="instagram-block"><div className="container instagram-head"><div><p className="eyebrow">05 / {t.instagramTitle.toUpperCase()}</p><h2>{t.instagramBody}</h2></div><a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="text-button">@aa__lens <ArrowRight size={15} /></a></div><div className="insta-grid"><img src="/manus-storage/async-images/sj43TWwUqAkVu0P48JPmUu/image-2.webp" alt="Black AA EYEWEAR sunglasses" /><img src="/manus-storage/async-images/sj43TWwUqAkVu0P48JPmUu/image-3.webp" alt="Silver AA EYEWEAR sunglasses" /><div className="insta-tile"><Instagram size={26} /><span>SEE THE<br />STYLE.</span></div><img src="/manus-storage/async-images/sj43TWwUqAkVu0P48JPmUu/image-5.webp" alt="Clear AA EYEWEAR sunglasses" /></div></section>;
}

function Newsletter({ t }: { t: Copy }) {
  return <section className="newsletter container"><div><p className="eyebrow">06 / STAY IN THE KNOW</p><h2>{t.newsletter}</h2><p>{t.newsletterBody}</p></div><form onSubmit={event => { event.preventDefault(); (event.currentTarget.elements.namedItem("email") as HTMLInputElement).value = ""; }}><label className="sr-only" htmlFor="newsletter-email">{t.email}</label><input id="newsletter-email" name="email" type="email" placeholder={t.email} required /><button className="button button--dark" type="submit">{t.join} <ArrowRight size={15} /></button></form></section>;
}

function Footer({ t, settings, go }: { t: Copy; settings: StoreSettings; go: (path: string) => void }) {
  return <footer className="footer"><div className="container footer-grid"><div><Logo /><p className="footer-slogan">SEE THE STYLE.<br />OWN THE MOMENT.</p></div><div><p className="footer-label">Explore</p><button onClick={() => go("/shop")}>{t.shop}</button><button onClick={() => go("/about")}>{t.about}</button><button onClick={() => go("/contact")}>{t.contact}</button></div><div><p className="footer-label">Connect</p><a href={whatsappUrl(settings.whatsappNumber, "Hello AA EYEWEAR")} target="_blank" rel="noreferrer">WhatsApp · +212 6 56 40 51 88</a><a href={settings.instagramUrl} target="_blank" rel="noreferrer">Instagram · @aa__lens</a><a href={`mailto:${settings.storeEmail}`}>{settings.storeEmail}</a></div><div><p className="footer-label">Need help?</p><p className="footer-note">Delivery across Morocco.<br />Based in Marrakech.<br />Cash on delivery available.</p><button className="text-button text-button--light" onClick={() => go("/contact")}>FAQs <ArrowRight size={14} /></button></div></div><div className="container footer-bottom"><span>© 2024 AA EYEWEAR / AZDINE AYOUBE</span><span>MARRAKECH · MOROCCO</span><span>MADE TO BE SEEN</span></div></footer>;
}

type ChatMessage = { from: "bot" | "user"; text: string };

function CustomerChat({ settings, products, language }: { settings: StoreSettings; products: Product[]; language: Language }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([{ from: "bot", text: language === "fr" ? "Bonjour. Je peux vous aider avec la livraison, les montures ou une commande." : language === "ar" ? "مرحباً. يمكنني مساعدتك في التوصيل أو الإطارات أو الطلب." : "Hi. I can help with delivery, frames, or an order." }]);

  const replyTo = (question: string) => {
    const value = question.toLowerCase();
    const featured = products.find(product => product.featured) ?? products[0];
    if (value.includes("delivery") || value.includes("livraison") || value.includes("توصيل") || value.includes("maroc") || value.includes("morocco")) {
      return language === "fr" ? `Livraison partout au Maroc : ${settings.deliveryFee} DH, offerte dès ${settings.freeDeliveryThreshold} DH.` : language === "ar" ? `التوصيل متاح في المغرب: ${settings.deliveryFee} درهم، ومجاني ابتداءً من ${settings.freeDeliveryThreshold} درهم.` : `We deliver across Morocco for ${settings.deliveryFee} DH, free over ${settings.freeDeliveryThreshold} DH.`;
    }
    if (value.includes("cash") || value.includes("payment") || value.includes("paiement") || value.includes("دفع")) {
      return language === "fr" ? "Le paiement à la livraison est disponible lorsque la zone le permet." : language === "ar" ? "الدفع عند الاستلام متاح حسب منطقة التوصيل." : "Cash on delivery is available where the delivery area supports it.";
    }
    if (value.includes("return") || value.includes("exchange") || value.includes("retour") || value.includes("إرجاع")) {
      return language === "fr" ? "Contactez-nous dans les 7 jours après réception. La monture doit rester inutilisée et dans son état d’origine." : language === "ar" ? "تواصل معنا خلال 7 أيام من الاستلام، ويجب أن يبقى الإطار غير مستعمل وفي حالته الأصلية." : "Contact us within 7 days of delivery. The frame must be unused and in its original condition.";
    }
    if (value.includes("frame") || value.includes("monture") || value.includes("style") || value.includes("إطار") || value.includes("sunglass")) {
      return featured ? `${featured.name} is a strong starting point at ${formatMad(featured.price)}. Tell me whether you prefer bold, slim, round or square and I’ll point you to a frame.` : "Tell me whether you prefer bold, slim, round or square and I’ll point you to a frame.";
    }
    return language === "fr" ? "Je peux vous renseigner sur la livraison, le paiement à la livraison, les retours ou les montures." : language === "ar" ? "يمكنني مساعدتك في التوصيل، الدفع عند الاستلام، الإرجاع أو اختيار الإطار." : "I can help with delivery, cash on delivery, returns, or choosing a frame.";
  };

  const send = (text = input) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages(previous => [...previous, { from: "user", text: clean }, { from: "bot", text: replyTo(clean) }]);
    setInput("");
  };

  return <div className="customer-chat"><button className="chatbot-launcher" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Chat with AA EYEWEAR">{open ? <X size={18} /> : <MessageCircle size={18} />}<span>{open ? "Close" : "Ask us"}</span></button>{open && <section className="chatbot-panel" role="dialog" aria-label="AA EYEWEAR customer concierge"><div className="chatbot-head"><div><p className="eyebrow eyebrow--light">AA CONCIERGE</p><h2>Need a hand?</h2></div><Bot size={22} /></div><div className="chatbot-messages">{messages.map((message, index) => <div className={message.from === "user" ? "chat-message is-user" : "chat-message"} key={`${message.from}-${index}`}>{message.text}</div>)}</div><div className="chat-quick-actions"><button onClick={() => send("How much is delivery?")}>Delivery</button><button onClick={() => send("Do you accept cash on delivery?")}>Payment</button><button onClick={() => send("Help me choose a frame")}>Frame advice</button></div><form className="chatbot-form" onSubmit={event => { event.preventDefault(); send(); }}><input value={input} onChange={event => setInput(event.target.value)} placeholder="Ask about your order…" aria-label="Chat message" /><button type="submit" aria-label="Send message"><Send size={15} /></button></form><a className="chatbot-whatsapp" href={whatsappUrl(settings.whatsappNumber, "Hello AA EYEWEAR — I have a question.")} target="_blank" rel="noreferrer">Continue on WhatsApp <ArrowRight size={14} /></a></section>}</div>;
}

function HomePage({ t, products, settings, add, view, whatsapp, go }: { t: Copy; products: Product[]; settings: StoreSettings; add: (p: Product) => void; view: (p: Product) => void; whatsapp: (p: Product) => void; go: (path: string) => void }) {
  const featured = products.filter(p => p.featured).slice(0, 4);
  return <><Hero t={t} onShop={() => go("/shop")} /><section className="featured container"><div className="section-heading"><div><p className="section-kicker">02 / {t.featured.toUpperCase()}</p><h2>{t.featured}</h2><p>{t.featuredDesc}</p></div><button className="text-button" onClick={() => go("/shop")}>{t.allFrames} <ArrowRight size={15} /></button></div><div className="product-grid">{featured.map(p => <ProductCard key={p.id} product={p} copy={t} onAdd={add} onView={view} onWhatsApp={whatsapp} />)}</div></section><Benefits t={t} /><Story t={t} go={go} /><InstagramBlock t={t} settings={settings} /><Newsletter t={t} /></>;
}

function ShopPage({ t, products, add, view, whatsapp }: { t: Copy; products: Product[]; add: (p: Product) => void; view: (p: Product) => void; whatsapp: (p: Product) => void }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All frames");
  const [sort, setSort] = useState("featured");
  const [mobileFilters, setMobileFilters] = useState(false);
  const filtered = useMemo(() => {
    const result = products.filter(p => {
      const matchesQuery = `${p.name} ${p.category} ${p.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "All frames" || p.category === category || p.tags.includes(category);
      return matchesQuery && matchesCategory;
    });
    return [...result].sort((a, b) => sort === "price-low" ? a.price - b.price : sort === "price-high" ? b.price - a.price : sort === "newest" ? Number(b.newArrival) - Number(a.newArrival) : Number(b.featured) - Number(a.featured));
  }, [products, query, category, sort]);
  return <section className="shop-page container"><div className="page-intro"><p className="eyebrow">02 / AA COLLECTIONS</p><h1>{t.shopTitle}</h1><p>{t.shopSub}</p></div><div className="shop-toolbar"><div className="search-box"><Search size={17} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search} /></div><button className="filter-trigger" onClick={() => setMobileFilters(!mobileFilters)}><Grid2X2 size={15} /> {t.filter}</button><label className="sort-select"><span>{t.sort}</span><select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">{t.featuredSort}</option><option value="newest">{t.newestSort}</option><option value="price-low">{t.priceLow}</option><option value="price-high">{t.priceHigh}</option></select><ChevronDown size={15} /></label></div><div className={mobileFilters ? "shop-content filters-open" : "shop-content"}><aside className="filter-panel"><p className="filter-title">{t.category}</p>{categories.map(item => <button className={category === item ? "filter-option is-active" : "filter-option"} key={item} onClick={() => { setCategory(item); setMobileFilters(false); }}>{item}<span>{item === "All frames" ? products.length : products.filter(p => p.category === item || p.tags.includes(item)).length}</span></button>)}<div className="filter-note"><Sparkles size={15} /><p>Every frame is selected for a modern wardrobe in motion.</p></div></aside><div className="shop-results"><div className="results-line"><span>{filtered.length} frames</span><span>{category}</span></div>{filtered.length ? <div className="product-grid">{filtered.map(p => <ProductCard key={p.id} product={p} copy={t} onAdd={add} onView={view} onWhatsApp={whatsapp} />)}</div> : <div className="empty-state"><Search size={24} /><h3>No frames found.</h3><p>Try a different search or category.</p></div>}</div></div></section>;
}

function ProductDetail({ product, t, add, whatsapp, go }: { product: Product; t: Copy; add: (p: Product) => void; whatsapp: (p: Product) => void; go: (path: string) => void }) {
  const [activeImage, setActiveImage] = useState(0);
  return <section className="detail-page container"><button className="back-link" onClick={() => go("/shop")}><ChevronLeft size={16} /> {t.shop}</button><div className="detail-layout"><div className="detail-gallery"><div className="detail-main-image"><img src={product.images[activeImage]} alt={`${product.name} sunglasses`} /></div><div className="detail-thumbs">{product.images.map((image, index) => <button className={activeImage === index ? "is-active" : ""} key={image} onClick={() => setActiveImage(index)}><img src={image} alt="" /></button>)}</div></div><div className="detail-copy"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><div className="detail-price">{formatMad(product.price)}</div><p className="detail-description">{product.description}</p><div className="detail-line"><span>{t.color}</span><strong>{product.colors.join(" · ")}</strong></div><div className="detail-line"><span>{t.category}</span><strong>{product.category}</strong></div><div className="stock-line"><span className="stock-dot" />{product.stock < 5 ? t.lowStock.replace("{n}", String(product.stock)) : t.inStock}</div><button className="button button--dark button--wide" onClick={() => add(product)} disabled={!product.available || product.stock < 1}>{t.add} <ShoppingBag size={16} /></button><button className="button button--outline button--wide" onClick={() => whatsapp(product)}>{t.buyWhatsApp} <Send size={16} /></button><p className="detail-trust"><Truck size={16} /> Delivery across Morocco · Cash on delivery available</p></div></div></section>;
}

function CartDrawer({ open, t, cart, settings, updateQuantity, remove, close, goCheckout, goShop }: { open: boolean; t: Copy; cart: CartLine[]; settings: StoreSettings; updateQuantity: (id: string, delta: number) => void; remove: (id: string) => void; close: () => void; goCheckout: () => void; goShop: () => void }) {
  const subtotal = cartSubtotal(cart); const delivery = deliveryFor(subtotal, settings);
  const progress = Math.min(100, Math.round((subtotal / settings.freeDeliveryThreshold) * 100));
  return <div className={open ? "drawer-backdrop is-open" : "drawer-backdrop"} onClick={close}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-label={t.cartTitle} onClick={e => e.stopPropagation()}><div className="drawer-head"><h2>{t.cartTitle}</h2><button className="close-button" onClick={close} aria-label={t.close}><X /></button></div>{cart.length ? <><div className="cart-lines">{cart.map(line => <div className="cart-line" key={line.product.id}><img src={line.product.images[0]} alt="" /><div className="cart-line-copy"><div><h3>{line.product.name}</h3><button className="remove-link" onClick={() => remove(line.product.id)}>Remove</button></div><strong>{formatMad(line.product.price * line.quantity)}</strong><div className="quantity-control"><button onClick={() => updateQuantity(line.product.id, -1)} aria-label="Decrease quantity"><Minus size={13} /></button><span>{line.quantity}</span><button onClick={() => updateQuantity(line.product.id, 1)} aria-label="Increase quantity"><Plus size={13} /></button></div></div></div>)}</div><div className="cart-summary"><div className="shipping-progress"><div><span>{subtotal >= settings.freeDeliveryThreshold ? "Free delivery unlocked" : `Add ${formatMad(settings.freeDeliveryThreshold - subtotal)} for free delivery`}</span><span>{progress}%</span></div><span className="shipping-progress-track"><span style={{ width: `${progress}%` }} /></span></div><div><span>{t.subtotal}</span><strong>{formatMad(subtotal)}</strong></div><div><span>{t.delivery}</span><strong>{delivery ? formatMad(delivery) : t.free}</strong></div><div className="cart-total"><span>{t.total}</span><strong>{formatMad(subtotal + delivery)}</strong></div><button className="button button--dark button--wide" onClick={goCheckout}>{t.checkout} <ArrowRight size={16} /></button><button className="continue-button" onClick={goShop}>{t.continue}</button></div></> : <div className="empty-cart"><ShoppingBag size={31} strokeWidth={1.3} /><h3>{t.emptyCart}</h3><button className="button button--outline" onClick={goShop}>{t.continue}</button></div>}</aside></div>;
}

function CheckoutPage({ t, cart, settings, onOrder, go, clearCart }: { t: Copy; cart: CartLine[]; settings: StoreSettings; onOrder: (id: string, customer: CustomerForm) => void; go: (path: string) => void; clearCart: () => void }) {
  const [form, setForm] = useState<CustomerForm>({ name: "", phone: "+212 ", city: "", address: "", instructions: "" });
  const [error, setError] = useState("");
  const subtotal = cartSubtotal(cart); const delivery = deliveryFor(subtotal, settings); const total = subtotal + delivery;
  if (!cart.length) return <section className="simple-page container"><p className="eyebrow">CHECKOUT</p><h1>{t.emptyCart}</h1><button className="button button--dark" onClick={() => go("/shop")}>{t.backToShop}</button></section>;
  const update = (field: keyof CustomerForm, value: string) => setForm(prev => ({ ...prev, [field]: value }));
  return <section className="checkout-page container"><button className="back-link" onClick={() => go("/shop")}><ChevronLeft size={16} /> {t.continue}</button><div className="checkout-layout"><div><p className="eyebrow">04 / {t.checkoutTitle.toUpperCase()}</p><h1>{t.deliveryDetails}</h1><form className="checkout-form" onSubmit={event => { event.preventDefault(); if (!form.name || !form.phone || !form.city || !form.address) { setError(t.required); return; } setError(""); const id = `AA-${Date.now().toString(36).toUpperCase()}`; onOrder(id, form); clearCart(); }}><label>{t.fullName}<input value={form.name} onChange={e => update("name", e.target.value)} placeholder="Azdine Ayoube" required /></label><label>{t.phone}<input value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="+212 6 56 40 51 88" inputMode="tel" required /></label><label>{t.city}<input value={form.city} onChange={e => update("city", e.target.value)} placeholder="Marrakech" required /></label><label>{t.address}<textarea value={form.address} onChange={e => update("address", e.target.value)} placeholder="Quartier, rue, numéro" rows={3} required /></label><label>{t.notes}<textarea value={form.instructions} onChange={e => update("instructions", e.target.value)} placeholder="Optional" rows={3} /></label>{error && <p className="form-error">{error}</p>}<button className="button button--dark button--wide" type="submit">{t.placeOrder} <ArrowRight size={16} /></button><p className="cod-note"><Check size={15} /> {t.cod}</p></form></div><aside className="checkout-summary"><p className="eyebrow">{t.cartTitle}</p>{cart.map(line => <div className="summary-line" key={line.product.id}><span>{line.product.name} × {line.quantity}</span><strong>{formatMad(line.product.price * line.quantity)}</strong></div>)}<div className="summary-rule" /><div className="summary-line"><span>{t.subtotal}</span><strong>{formatMad(subtotal)}</strong></div><div className="summary-line"><span>{t.delivery}</span><strong>{delivery ? formatMad(delivery) : t.free}</strong></div><div className="summary-line total"><span>{t.total}</span><strong>{formatMad(total)}</strong></div><p className="summary-footnote">Delivery across Morocco. Free over {formatMad(settings.freeDeliveryThreshold)}.</p></aside></div></section>;
}

type CustomerForm = { name: string; phone: string; city: string; address: string; instructions: string };

function AboutPage({ t, go }: { t: Copy; go: (path: string) => void }) {
  return <section className="about-page"><div className="about-hero container"><p className="eyebrow">03 / AA EYEWEAR</p><h1>{t.aboutTitle}</h1><p>{t.storyBody}</p></div><div className="about-band"><div className="container about-band-grid"><img src="/manus-storage/async-images/sj43TWwUqAkVu0P48JPmUu/image-1.webp" alt="AA EYEWEAR editorial portrait" /><div><p className="eyebrow eyebrow--light">THE AA STANDARD</p><h2>Style is personal.<br />Your frame should be too.</h2><p>We believe sunglasses are more than an accessory. They express personality, complete your look and make every moment more stylish.</p><button className="button button--light" onClick={() => go("/shop")}>{t.shopCollection} <ArrowRight size={16} /></button></div></div></div><div className="about-values container"><div><p className="eyebrow">01 / MISSION</p><h2>Carefully selected.<br />Easy to wear.</h2></div><p>Our mission is to bring carefully selected eyewear styles to customers who appreciate modern fashion and accessible prices. From Marrakech to wherever you are, AA EYEWEAR is made to move with you.</p></div></section>;
}

function ContactPage({ t, settings }: { t: Copy; settings: StoreSettings }) {
  return <section className="contact-page container"><div className="page-intro"><p className="eyebrow">06 / CONTACT</p><h1>{t.contactTitle}</h1><p>{t.contactBody}</p></div><div className="contact-grid"><div className="contact-card contact-card--dark"><Instagram size={22} /><p className="eyebrow eyebrow--light">INSTAGRAM</p><h2>@aa__lens</h2><p>{t.instagramBody}</p><a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="button button--light">{t.follow} <ArrowRight size={15} /></a></div><div className="contact-card"><Send size={22} /><p className="eyebrow">WHATSAPP</p><h2>+212 6 56 40 51 88</h2><p>WhatsApp orders and frame advice from Marrakech, Morocco.</p><a href={whatsappUrl(settings.whatsappNumber, "Hello AA EYEWEAR")} target="_blank" rel="noreferrer" className="button button--dark">{t.whatsapp} <ArrowRight size={15} /></a></div></div><div className="contact-lower"><div><h2>{t.faq}</h2><details open><summary>How does delivery work? <ChevronDown size={16} /></summary><p>We deliver across Morocco. The delivery fee is calculated at checkout and cash on delivery is available where supported.</p></details><details><summary>Can I ask about a frame? <ChevronDown size={16} /></summary><p>Yes. Message us on WhatsApp for a second opinion on shape, styling and availability.</p></details><details><summary>What is your return policy? <ChevronDown size={16} /></summary><p>Returns and exchanges are handled case by case. Contact us within 7 days of receiving your order and keep the frame unused and in its original condition.</p></details></div><form className="contact-form" onSubmit={event => { event.preventDefault(); (event.currentTarget.elements.namedItem("message") as HTMLTextAreaElement).value = ""; }}><h2>Send a message</h2><label>Name<input required placeholder="Your name" /></label><label>Email<input type="email" required placeholder="hello@email.com" /></label><label>Message<textarea name="message" required rows={5} placeholder="How can we help?" /></label><button className="button button--dark" type="submit">Send message <ArrowRight size={15} /></button></form></div></section>;
}

function OrderConfirmation({ t, id, message, settings, go }: { t: Copy; id: string; message: string; settings: StoreSettings; go: (path: string) => void }) {
  return <section className="confirmation container"><div className="confirmation-mark"><Check size={28} /></div><p className="eyebrow">ORDER {id}</p><h1>{t.orderSent}</h1><p>{t.orderSentBody}</p><a className="button button--dark" href={whatsappUrl(settings.whatsappNumber, message)} target="_blank" rel="noreferrer">{t.openWhatsApp} <Send size={16} /></a><button className="text-button" onClick={() => go("/shop")}>{t.backToShop} <ArrowRight size={15} /></button></section>;
}

function AdminOrders() {
  const { data: orders, isLoading } = trpc.admin.orders.useQuery(undefined, { retry: false });
  return <section className="admin-page container"><div className="page-intro"><p className="eyebrow">OWNER WORKSPACE / ORDERS</p><h1>Order overview</h1><p>Protected view for AA EYEWEAR order management. Use the status values in the database to move orders from Pending to Delivered.</p></div>{isLoading ? <div className="empty-state"><PackageCheck size={24} /><p>Loading orders…</p></div> : orders?.length ? <div className="admin-table">{orders.map(order => <article className="admin-order" key={order.id}><div><p className="eyebrow">{order.status}</p><h3>{order.id} · {order.customerName}</h3><p>{order.city} · {order.phone}</p></div><div><strong>{formatMad(order.total)}</strong><p>{new Date(order.createdAt).toLocaleDateString("en-MA")}</p></div></article>)}</div> : <div className="empty-state"><PackageCheck size={24} /><h3>No orders yet.</h3><p>Completed WhatsApp checkouts will appear here once the database is connected.</p></div>}</section>;
}

export default function Storefront() {
  const [location, navigate] = useLocation();
  const { data: catalog } = trpc.catalog.list.useQuery();
  const { data: serverSettings } = trpc.catalog.settings.useQuery();
  const products = catalog ?? [];
  const settings = serverSettings ?? defaultSettings;
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem("aa-language") as Language) || "en");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [confirmation, setConfirmation] = useState<{ id: string; message: string } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const createOrder = trpc.orders.create.useMutation();
  const t = copy[language];
  const count = cartCount(cart);
  const go = (path: string) => { setSelectedProduct(null); setConfirmation(null); navigate(path); window.scrollTo({ top: 0, behavior: "smooth" }); };

  useEffect(() => { if (products.length) setCart(loadCart(products)); }, [products.length]);
  useEffect(() => { if (cart.length || localStorage.getItem("aa-eyewear-cart")) persistCart(cart); }, [cart]);
  useEffect(() => { localStorage.setItem("aa-language", language); document.documentElement.lang = language; document.documentElement.dir = language === "ar" ? "rtl" : "ltr"; }, [language]);
  useEffect(() => { if (location.startsWith("/product/")) { const slug = location.split("/product/")[1]?.split("?")[0]; const product = products.find(item => item.slug === slug); if (product) setSelectedProduct(product); } }, [location, products]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen]);
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const add = (product: Product) => { setCart(previous => { const existing = previous.find(line => line.product.id === product.id); const next = existing ? previous.map(line => line.product.id === product.id ? { ...line, quantity: Math.min(line.quantity + 1, product.stock) } : line) : [...previous, { product, quantity: 1 }]; persistCart(next); return next; }); setNotice(`${product.name} added to cart`); setCartOpen(true); };
  const updateQuantity = (id: string, delta: number) => setCart(previous => { const next = previous.map(line => line.product.id === id ? { ...line, quantity: Math.max(0, Math.min(line.product.stock, line.quantity + delta)) } : line).filter(line => line.quantity > 0); persistCart(next); return next; });
  const remove = (id: string) => setCart(previous => { const next = previous.filter(line => line.product.id !== id); persistCart(next); return next; });
  const clearCart = () => { setCart([]); localStorage.removeItem("aa-eyewear-cart"); };
  const view = (product: Product) => { setSelectedProduct(product); navigate(`/product/${product.slug}`); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const whatsapp = (product: Product) => { const message = createWhatsAppMessage([{ product, quantity: 1 }], {}, settings); window.open(whatsappUrl(settings.whatsappNumber, message), "_blank", "noopener,noreferrer"); };
  const onOrder = (id: string, customer: CustomerForm) => { const message = createWhatsAppMessage(cart, customer, settings); createOrder.mutate({ customerName: customer.name, phone: customer.phone, city: customer.city, address: customer.address, instructions: customer.instructions, subtotal: cartSubtotal(cart), deliveryFee: deliveryFor(cartSubtotal(cart), settings), total: cartSubtotal(cart) + deliveryFor(cartSubtotal(cart), settings), items: cart.map(line => ({ id: line.product.id, name: line.product.name, quantity: line.quantity, price: line.product.price })) }); setConfirmation({ id, message }); navigate("/confirmation"); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const viewContent = confirmation ? <OrderConfirmation t={t} id={confirmation.id} message={confirmation.message} settings={settings} go={go} /> : selectedProduct ? <ProductDetail product={selectedProduct} t={t} add={add} whatsapp={whatsapp} go={go} /> : location === "/admin/orders" ? <AdminOrders /> : location === "/shop" || location.startsWith("/shop?") ? <ShopPage t={t} products={products} add={add} view={view} whatsapp={whatsapp} /> : location === "/about" ? <AboutPage t={t} go={go} /> : location === "/contact" ? <ContactPage t={t} settings={settings} /> : location === "/checkout" ? <CheckoutPage t={t} cart={cart} settings={settings} onOrder={onOrder} go={go} clearCart={clearCart} /> : <HomePage t={t} products={products} settings={settings} add={add} view={view} whatsapp={whatsapp} go={go} />;

  return <div className="storefront"><Header t={t} language={language} setLanguage={setLanguage} count={count} setCartOpen={setCartOpen} scrolled={scrolled} /><main className="page-transition" key={location}>{viewContent}</main><Footer t={t} settings={settings} go={go} /><CartDrawer open={cartOpen} t={t} cart={cart} settings={settings} updateQuantity={updateQuantity} remove={remove} close={() => setCartOpen(false)} goCheckout={() => { setCartOpen(false); go("/checkout"); }} goShop={() => { setCartOpen(false); go("/shop"); }} /><CustomerChat settings={settings} products={products} language={language} /><div className={notice ? "cart-toast is-visible" : "cart-toast"} role="status" aria-live="polite"><Check size={15} />{notice}<button onClick={() => setCartOpen(true)}>View cart</button></div><a className="floating-whatsapp" href={whatsappUrl(settings.whatsappNumber, "Hello AA EYEWEAR")} target="_blank" rel="noreferrer"><Send size={17} /><span>WhatsApp</span></a></div>;
}
