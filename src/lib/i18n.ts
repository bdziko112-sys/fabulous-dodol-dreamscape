import type { ColorId } from "./products";

export type Lang = "fr" | "en" | "ar";
export const LANGS: { id: Lang; label: string }[] = [
  { id: "fr", label: "FR" },
  { id: "en", label: "EN" },
  { id: "ar", label: "ع" },
];

type ColorText = { name: string; desc: string };
export type FaqItem = { question: string; answer: string };
export type Dict = {
  category: string; productName: string; tagline: string; heroSub: string; shopNow: string;
  collection: string; shortDesc: string; longDesc: string; addToCart: string; added: string;
  orderWhatsapp: string; cart: string; yourCart: string; empty: string; subtotal: string; total: string;
  close: string; removeOne: string; addOne: string; qty: string; colors: string; colorOptions: string;
  packaging: string; packagingIntro: string; packItems: string[]; packNote: string; details: string;
  detailItems: string[]; customerInfo: string; optional: string; name: string; phone: string; city: string;
  address: string; checkoutNote: string; follow: string; followSub: string; footerTag: string; contact: string;
  rights: string; back: string; viewProduct: string; notFound: string; chatWhatsapp: string; addedToast: string;
  viewDescription: string; quickView: string; wishlistAdd: string; wishlistRemove: string; adding: string;
  menu: string; colorsAvailable: string; heroKicker: string; editorialTitle: string; editorialText: string;
  giftTitle: string; giftText: string; marquee: string[]; wishlistToast: string; description: string; discover: string;
  cardholdersLabel: string; bagsLabel: string; bagsIntro: string; faqNav: string; faqTitle: string; faqIntro: string;
  contactPageTitle: string; contactPageIntro: string; emailLabel: string; supportText: string; faqItems: FaqItem[];
  msg: { hello: string; order: string; color: string; qty: string; unit: string; total: string; customer: string;
    name: string; phone: string; city: string; address: string; thanks: string; product: string };
  colorsText: Record<ColorId, ColorText>;
};

export const DICT: Record<Lang, Dict> = {
  fr: {
    category: "Porte-cartes", productName: "Chanel Classic Small Flap Wallet", tagline: "Le luxe discret, au quotidien.",
    heroSub: "Porte-cartes matelassés aux finitions dorées, livrés dans leur coffret.", shopNow: "Découvrir la collection",
    collection: "La collection", shortDesc: "Portefeuille compact matelassé avec rabat à pression.",
    longDesc: "Un porte-cartes compact matelassé, fermé par un rabat à pression orné de détails dorés. Pensé pour l'essentiel : cartes, billets pliés, élégance sans effort.",
    addToCart: "Ajouter au panier", added: "Ajouté", orderWhatsapp: "Commander via WhatsApp", cart: "Panier",
    yourCart: "Votre panier", empty: "Votre panier est vide. Ajoutez un produit pour commencer.", subtotal: "Sous-total",
    total: "Total", close: "Fermer", removeOne: "Retirer un", addOne: "Ajouter un", qty: "Quantité", colors: "Couleur",
    colorOptions: "Coloris disponibles", packaging: "Coffret & détails", packagingIntro: "Chaque porte-cartes est présenté avec :",
    packItems: ["Un dust bag de protection", "Une carte d'authenticité style Chanel", "Une boîte de présentation style Chanel"],
    packNote: "Accessoires d'inspiration Chanel, sans affiliation avec la marque.", details: "Détails",
    detailItems: ["Finition matelassée", "Rabat à pression", "Détails dorés", "Format compact"],
    customerInfo: "Vos informations", optional: "facultatif", name: "Nom complet", phone: "Téléphone", city: "Ville",
    address: "Adresse de livraison", checkoutNote: "WhatsApp s'ouvrira avec votre commande prête. Vous l'envoyez vous-même.",
    follow: "Suivez ORLEVAN", followSub: "Nouveautés, coulisses et inspirations sur nos réseaux.",
    footerTag: "Le luxe discret, au quotidien.", contact: "Contact", rights: "Tous droits réservés.", back: "← Retour",
    viewProduct: "Voir le produit", notFound: "Produit introuvable.", chatWhatsapp: "Discuter sur WhatsApp",
    addedToast: "Ajouté au panier",
viewDescription: "Voir la description", quickView: "Aperçu rapide", wishlistAdd: "Ajouter aux favoris", wishlistRemove: "Retirer des favoris",
    adding: "Ajout…", menu: "Menu", colorsAvailable: "5 coloris", heroKicker: "Maison Orlevan — Collection matelassée",
    editorialTitle: "L'art du détail", editorialText: "Un matelassé discret, un rabat à pression, des finitions dorées. Chaque pièce est pensée pour accompagner vos journées avec une élégance silencieuse.",
    giftTitle: "Prêt à offrir", giftText: "Chaque porte-cartes arrive dans sa boîte de présentation, avec dust bag et carte d'authenticité style Chanel.",
    marquee: ["Porte-cartes matelassés", "Commande via WhatsApp", "Coffret inclus", "Finitions dorées"], wishlistToast: "Ajouté à vos favoris",
    description: "Description", discover: "Découvrir",
    cardholdersLabel: "Porte-cartes", bagsLabel: "Sacs pour femme", bagsIntro: "Une sélection de silhouettes pensées pour accompagner chaque moment.",
    faqNav: "FAQ", faqTitle: "Questions fréquentes", faqIntro: "Tout ce qu'il faut savoir avant de choisir votre pièce ORLEVAN.",
    contactPageTitle: "Contactez ORLEVAN", contactPageIntro: "Notre équipe est à votre écoute pour vous accompagner dans votre choix.", emailLabel: "Email", supportText: "Pour toute question, écrivez-nous directement.",
    faqItems: [
      { question: "Comment passer une commande ?", answer: "À compléter par ORLEVAN." },
      { question: "Livrez-vous partout au Maroc ?", answer: "À compléter par ORLEVAN." },
      { question: "Comment commander via WhatsApp ?", answer: "Ajoutez vos articles au panier, puis ouvrez votre commande préparée dans WhatsApp pour l'envoyer à ORLEVAN." },
      { question: "Quels moyens de paiement sont disponibles ?", answer: "À compléter par ORLEVAN." },
      { question: "Quel est le délai de livraison ?", answer: "À compléter par ORLEVAN." },
      { question: "Puis-je échanger ou retourner un produit ?", answer: "À compléter par ORLEVAN." },
      { question: "Comment contacter ORLEVAN ?", answer: "Écrivez-nous à orlevanstore@gmail.com ou contactez-nous via WhatsApp." },
    ],
    msg: { hello: "Bonjour ORLEVAN, je souhaite passer commande :", order: "Commande", color: "Couleur", qty: "Quantité",
      unit: "Prix unitaire", total: "Total de la commande", customer: "Informations client", name: "Nom", phone: "Téléphone",
      city: "Ville", address: "Adresse", thanks: "Merci !", product: "Produit" },
    colorsText: {
      rose: { name: "Rose", desc: "Un rose poudré tout en douceur, rehaussé de détails dorés délicats." },
      beige: { name: "Beige", desc: "Un beige sophistiqué aux accents dorés raffinés." },
      noir: { name: "Noir", desc: "Un noir intemporel sublimé par d'élégants détails dorés." },
      camel: { name: "Camel", desc: "Un camel chaleureux, relevé de finitions dorées." },
      bordeaux: { name: "Bordeaux", desc: "Un bordeaux profond aux reflets riches et détails dorés." },
    },
  },
  en: {
    category: "Card holders", productName: "Chanel Classic Small Flap Wallet", tagline: "Understated luxury, every day.",
    heroSub: "Quilted card holders with gold-toned details, delivered in their gift box.", shopNow: "Explore the collection",
    collection: "The collection", shortDesc: "Compact quilted wallet with a snap flap.",
    longDesc: "A compact quilted card holder closed by a snap flap with gold-toned details. Made for the essentials: cards, folded notes, effortless elegance.",
    addToCart: "Add to cart", added: "Added", orderWhatsapp: "Order via WhatsApp", cart: "Cart", yourCart: "Your cart",
    empty: "Your cart is empty. Add a product to get started.", subtotal: "Subtotal", total: "Total", close: "Close",
    removeOne: "Remove one", addOne: "Add one", qty: "Quantity", colors: "Color", colorOptions: "Available colors",
    packaging: "Packaging & details", packagingIntro: "Each card holder comes presented with:",
    packItems: ["A protective dust bag", "A Chanel-style authenticity card", "A Chanel-style presentation box"],
    packNote: "Chanel-inspired accessories, not affiliated with the brand.", details: "Details",
    detailItems: ["Quilted finish", "Snap flap", "Gold-toned details", "Compact size"],
    customerInfo: "Your details", optional: "optional", name: "Full name", phone: "Phone", city: "City",
    address: "Delivery address", checkoutNote: "WhatsApp will open with your order ready. You send it yourself.",
    follow: "Follow ORLEVAN", followSub: "New arrivals, behind the scenes and inspiration on our socials.",
    footerTag: "Understated luxury, every day.", contact: "Contact", rights: "All rights reserved.", back: "← Back",
    viewProduct: "View product", notFound: "Product not found.", chatWhatsapp: "Chat on WhatsApp", addedToast: "Added to cart",
viewDescription: "View Description", quickView: "Quick view", wishlistAdd: "Add to wishlist", wishlistRemove: "Remove from wishlist",
    adding: "Adding…", menu: "Menu", colorsAvailable: "5 colors", heroKicker: "Maison Orlevan — The quilted collection",
    editorialTitle: "The art of detail", editorialText: "Quilted stitching, a snap flap, gold-toned finishes. Each piece is made to carry your days with quiet elegance.",
    giftTitle: "Ready to gift", giftText: "Every card holder arrives in its presentation box, with a dust bag and a Chanel-style authenticity card.",
    marquee: ["Quilted card holders", "Order via WhatsApp", "Gift box included", "Gold-toned finishes"], wishlistToast: "Added to your wishlist",
    description: "Description", discover: "Discover",
    cardholdersLabel: "Card holders", bagsLabel: "Women's Bags", bagsIntro: "A considered selection of silhouettes made for every occasion.",
    faqNav: "FAQ", faqTitle: "Frequently Asked Questions", faqIntro: "Everything you need to know before choosing your ORLEVAN piece.",
    contactPageTitle: "Contact ORLEVAN", contactPageIntro: "Our team is here to help you choose your next piece.", emailLabel: "Email", supportText: "For any question, write to us directly.",
    faqItems: [
      { question: "How can I place an order?", answer: "To be completed by ORLEVAN." },
      { question: "Do you offer delivery throughout Morocco?", answer: "To be completed by ORLEVAN." },
      { question: "How can I order through WhatsApp?", answer: "Add your pieces to the cart, then open the prepared order in WhatsApp and send it to ORLEVAN." },
      { question: "What payment methods are available?", answer: "To be completed by ORLEVAN." },
      { question: "How long does delivery take?", answer: "To be completed by ORLEVAN." },
      { question: "Can I exchange or return a product?", answer: "To be completed by ORLEVAN." },
      { question: "How can I contact ORLEVAN?", answer: "Write to orlevanstore@gmail.com or contact us via WhatsApp." },
    ],
    msg: { hello: "Hello ORLEVAN, I would like to place an order:", order: "Order", color: "Color", qty: "Quantity",
      unit: "Unit price", total: "Order total", customer: "Customer details", name: "Name", phone: "Phone", city: "City",
      address: "Address", thanks: "Thank you!", product: "Product" },
    colorsText: {
      rose: { name: "Pink", desc: "A soft powder pink finish with delicate gold-toned details." },
      beige: { name: "Beige", desc: "A sophisticated beige finish with refined gold-toned accents." },
      noir: { name: "Black", desc: "A timeless black finish complemented by elegant gold-toned details." },
      camel: { name: "Camel", desc: "A warm camel finish lifted by gold-toned hardware." },
      bordeaux: { name: "Burgundy", desc: "A deep burgundy finish with rich tones and gold-toned details." },
    },
  },
  ar: {
    category: "حافظات البطاقات", productName: "Chanel Classic Small Flap Wallet", tagline: "فخامة هادئة، كل يوم.",
    heroSub: "حافظات بطاقات مبطّنة بلمسات ذهبية، تُسلَّم في علبتها الأنيقة.", shopNow: "اكتشفي المجموعة",
    collection: "المجموعة", shortDesc: "محفظة صغيرة مبطّنة بغطاء بكبسة.",
    longDesc: "حافظة بطاقات صغيرة مبطّنة، تُغلق بغطاء بكبسة مزيّن بتفاصيل ذهبية. صُمّمت للأساسيات: البطاقات، الأوراق النقدية المطوية، وأناقة بلا عناء.",
    addToCart: "أضف إلى السلة", added: "تمت الإضافة", orderWhatsapp: "اطلب عبر واتساب", cart: "السلة", yourCart: "سلتك",
    empty: "سلتك فارغة. أضف منتجًا للبدء.", subtotal: "المجموع الفرعي", total: "المجموع", close: "إغلاق",
    removeOne: "إزالة واحد", addOne: "إضافة واحد", qty: "الكمية", colors: "اللون", colorOptions: "الألوان المتوفرة",
    packaging: "التغليف والتفاصيل", packagingIntro: "تُقدَّم كل حافظة مع:",
    packItems: ["كيس حماية من القماش", "بطاقة أصالة بأسلوب شانيل", "علبة تقديم بأسلوب شانيل"],
    packNote: "إكسسوارات مستوحاة من شانيل، دون أي انتماء للعلامة.", details: "التفاصيل",
    detailItems: ["خياطة مبطّنة", "غطاء بكبسة", "تفاصيل ذهبية", "حجم صغير"],
    customerInfo: "معلوماتك", optional: "اختياري", name: "الاسم الكامل", phone: "الهاتف", city: "المدينة",
    address: "عنوان التوصيل", checkoutNote: "سيفتح واتساب ورسالة طلبك جاهزة. أنت من يرسلها.",
    follow: "تابعوا ORLEVAN", followSub: "الجديد وكواليس العمل والإلهام على حساباتنا.",
    footerTag: "فخامة هادئة، كل يوم.", contact: "تواصل", rights: "جميع الحقوق محفوظة.", back: "→ رجوع",
    viewProduct: "عرض المنتج", notFound: "المنتج غير موجود.", chatWhatsapp: "تحدث معنا على واتساب", addedToast: "تمت الإضافة إلى السلة",
viewDescription: "عرض الوصف", quickView: "نظرة سريعة", wishlistAdd: "أضف إلى المفضلة", wishlistRemove: "إزالة من المفضلة",
    adding: "جارٍ الإضافة…", menu: "القائمة", colorsAvailable: "5 ألوان", heroKicker: "دار أورليفان — المجموعة المبطّنة",
    editorialTitle: "فنّ التفاصيل", editorialText: "خياطة مبطّنة، غطاء بكبسة، ولمسات ذهبية. كل قطعة صُمّمت لترافق أيامك بأناقة هادئة.",
    giftTitle: "جاهزة للإهداء", giftText: "تصل كل حافظة في علبة تقديمها، مع كيس حماية وبطاقة أصالة بأسلوب شانيل.",
    marquee: ["حافظات بطاقات مبطّنة", "اطلب عبر واتساب", "العلبة مرفقة", "لمسات ذهبية"], wishlistToast: "تمت الإضافة إلى المفضلة",
    description: "الوصف", discover: "اكتشف",
    cardholdersLabel: "حافظات البطاقات", bagsLabel: "حقائب نسائية", bagsIntro: "تشكيلة مختارة من التصاميم التي ترافق كل لحظة.",
    faqNav: "الأسئلة الشائعة", faqTitle: "الأسئلة الشائعة", faqIntro: "كل ما تحتاجين إلى معرفته قبل اختيار قطعة ORLEVAN.",
    contactPageTitle: "تواصلي مع ORLEVAN", contactPageIntro: "فريقنا هنا لمساعدتك في اختيار قطعتك القادمة.", emailLabel: "البريد الإلكتروني", supportText: "لأي سؤال، اكتبي إلينا مباشرة.",
    faqItems: [
      { question: "كيف يمكنني تقديم طلب؟", answer: "يُستكمل من طرف ORLEVAN." },
      { question: "هل توفرون التوصيل في جميع أنحاء المغرب؟", answer: "يُستكمل من طرف ORLEVAN." },
      { question: "كيف أطلب عبر واتساب؟", answer: "أضيفي القطع إلى السلة، ثم افتحي الطلب الجاهز في واتساب وأرسليه إلى ORLEVAN." },
      { question: "ما هي طرق الدفع المتاحة؟", answer: "يُستكمل من طرف ORLEVAN." },
      { question: "كم تستغرق مدة التوصيل؟", answer: "يُستكمل من طرف ORLEVAN." },
      { question: "هل يمكنني استبدال أو إرجاع المنتج؟", answer: "يُستكمل من طرف ORLEVAN." },
      { question: "كيف يمكنني التواصل مع ORLEVAN؟", answer: "اكتبي إلى orlevanstore@gmail.com أو تواصلي معنا عبر واتساب." },
    ],
    msg: { hello: "مرحبًا ORLEVAN، أود تقديم طلب:", order: "الطلب", color: "اللون", qty: "الكمية", unit: "سعر الوحدة",
      total: "مجموع الطلب", customer: "معلومات الزبون", name: "الاسم", phone: "الهاتف", city: "المدينة", address: "العنوان",
      thanks: "شكرًا!", product: "المنتج" },
    colorsText: {
      rose: { name: "وردي", desc: "لون وردي ناعم بلمسات ذهبية رقيقة." },
      beige: { name: "بيج", desc: "لون بيج راقٍ بلمسات ذهبية أنيقة." },
      noir: { name: "أسود", desc: "لون أسود خالد تكمّله تفاصيل ذهبية أنيقة." },
      camel: { name: "كاميل", desc: "لون كاميل دافئ بتشطيبات ذهبية." },
      bordeaux: { name: "عنابي", desc: "لون عنابي عميق بتفاصيل ذهبية فاخرة." },
    },
  },
};
export const MAD: Record<Lang, string> = { fr: "MAD", en: "MAD", ar: "درهم" };
