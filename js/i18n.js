/**
 * i18n.js — Gestion bilingue FR / EN
 * Stratégie : attributs data-i18n sur les éléments HTML
 *   data-i18n="clé"           → met à jour textContent
 *   data-i18n-attr="attr:clé" → met à jour un attribut (alt, placeholder, aria-label…)
 *   data-i18n-html="clé"      → met à jour innerHTML (pour contenu riche)
 */

const translations = {
  fr: {
    /* --- Navigation ------------------------------------------- */
    "nav.home":       "Accueil",
    "nav.products":   "Nos Peluches",
    "nav.product-lion": "Lion Maxou",
    "nav.contact":    "Contact & Commande",
    "nav.lang-fr":    "FR",
    "nav.lang-en":    "EN",
    "nav.lang-fr.aria": "Passer en français",
    "nav.lang-en.aria": "Switch to English",
    "nav.logo.aria":  "Peluches Douces — retour à l'accueil",

    /* --- Skip link -------------------------------------------- */
    "skip.link": "Aller au contenu principal",

    /* --- Page d'accueil --------------------------------------- */
    "home.title":       "Peluches Douces — Accueil",
    "home.meta.desc":   "Découvrez notre collection de peluches artisanales. Livraison rapide, qualité premium.",

    "hero.badge":       "Coup de cœur",
    "carousel.region.label": "Produits phares",
    "carousel.prev":    "Diapositive précédente",
    "carousel.next":    "Diapositive suivante",
    "carousel.live":    "Carrousel : diapositive",
    "carousel.slide.of": "sur",

    "slide.1.name":   "Lion Maxou",
    "slide.1.desc":   "Majestueux et tout doux, avec sa crinière en peluche longue beige dorée. Le compagnon idéal pour les petits aventuriers.",
    "slide.1.price":  "24,99 €",
    "slide.1.img.alt": "Illustration d'un lion en peluche brun doré, assis, avec une grande crinière bouclée beige, yeux brodés noirs expressifs, nez rose en relief, corps doux et rebondi. Style illustration chaleureux pour enfant.",
    "slide.1.cta":    "Voir le Lion Maxou",

    "slide.2.name":   "Perroquet Coco",
    "slide.2.desc":   "Coloré comme un arc-en-ciel, ses plumes en tissu brillant multicolore vont enchanter toute la famille.",
    "slide.2.price":  "19,99 €",
    "slide.2.img.alt": "Illustration d'un perroquet en peluche aux couleurs vives : plumes rouges, bleues et jaunes, ailes déployées, bec jaune crochu en relief brodé, yeux ronds brillants, perché sur une branche stylisée. Style illustration joyeuse.",
    "slide.2.cta":    "Voir le Perroquet Coco",

    "slide.3.name":   "Lapin Filou",
    "slide.3.desc":   "Ses grandes oreilles roses et son ventre ultra-doux en font le favori des tout-petits depuis plus de 10 ans.",
    "slide.3.price":  "17,99 €",
    "slide.3.img.alt": "Illustration d'un lapin en peluche blanc et rose, assis avec ses longues oreilles dressées, ventre rebondi rose pâle, petit nez triangulaire brodé rose, yeux noirs ronds brillants. Style doux et pastel pour bébé.",
    "slide.3.cta":    "Voir le Lapin Filou",

    "store.section.label": "Notre boutique",
    "store.heading":  "Visitez notre boutique",
    "store.p1":       "Située au cœur de Lyon, notre boutique physique vous accueille du mardi au samedi pour une expérience unique au milieu de centaines de peluches.",
    "store.p2":       "Nos conseillères sont disponibles pour vous aider à trouver le cadeau parfait pour chaque occasion.",
    "store.item.1":   "Mardi – Samedi : 10h – 19h",
    "store.item.2":   "12 rue de la Tendresse, 69001 Lyon",
    "store.item.3":   "Click & Collect disponible",
    "store.item.4":   "Emballage cadeau offert",
    "store.img.alt":  "Photographie d'une boutique de peluches lumineuse et accueillante : murs blancs ornés d'étagères en bois naturel garnies de peluches colorées de toutes tailles, sol en parquet clair, comptoir en bois avec un vase de fleurs, lumière naturelle provenant d'une vitrine donnant sur une rue piétonne. Ambiance chaleureuse et artisanale.",
    "store.cta":      "Nous contacter",

    /* --- Page produits ---------------------------------------- */
    "products.title":     "Nos Peluches — Catalogue",
    "products.h1":        "Notre catalogue",
    "products.subtitle":  "Découvrez toute notre collection de peluches fabriquées avec amour.",
    "products.grid.label": "Liste des produits",
    "product.cta":        "Voir le produit",

    "product.1.name":  "Lion Maxou",
    "product.1.desc":  "Crinière bouclée, regard expressif. Le roi incontesté des chambres d'enfants.",
    "product.1.price": "24,99 €",
    "product.1.img.alt": "Peluche lion brun doré assis, crinière beige bouclée volumineuse, yeux brodés noirs, nez rose en relief, taille 35 cm. Fond blanc épuré.",

    "product.2.name":  "Perroquet Coco",
    "product.2.desc":  "Plumes multicolores en tissu brillant, bec jaune brodé. Un oiseau plein de caractère.",
    "product.2.price": "19,99 €",
    "product.2.img.alt": "Peluche perroquet aux couleurs vives rouge, bleu et jaune, ailes légèrement déployées, bec jaune crochu brodé, 30 cm. Fond blanc.",

    "product.3.name":  "Lapin Filou",
    "product.3.desc":  "Grandes oreilles roses, ventre ultra-doux. Le chouchou des tout-petits depuis 10 ans.",
    "product.3.price": "17,99 €",
    "product.3.img.alt": "Peluche lapin blanc et rose, longues oreilles dressées, nez brodé rose, yeux noirs brillants, 28 cm. Fond blanc pastel.",

    "product.4.name":  "Ours Polaire Blizzard",
    "product.4.desc":  "Fourrure blanche immaculée, yeux brodés bleus glacés. Douceur arctique garantie.",
    "product.4.price": "22,99 €",
    "product.4.img.alt": "Peluche ours polaire blanc immaculé, fourrure douce et duveteuse, yeux brodés bleu glacier, nez noir en relief, assis, 40 cm. Fond blanc légèrement bleuté.",

    "product.5.name":  "Renard Roux Futé",
    "product.5.desc":  "Queue touffue blanc et roux, oreilles pointues, museau brodé finement.",
    "product.5.price": "21,99 €",
    "product.5.img.alt": "Peluche renard roux avec ventre blanc, queue volumineuse à pointe blanche, oreilles pointues doublées de blanc, museau brodé délicat, 32 cm. Fond beige naturel.",

    "product.6.name":  "Pingouin Pablo",
    "product.6.desc":  "Petit et rond, ventre blanc, dos noir, écharpe rouge brodée. L'ami de l'hiver.",
    "product.6.price": "16,99 €",
    "product.6.img.alt": "Peluche pingouin petit et rond, dos noir brillant, ventre blanc, bec et pattes orange brodés, écharpe rouge en tissu cousu, 22 cm. Fond blanc.",

    "product.7.name":  "Éléphant Babar",
    "product.7.desc":  "Grande trompe souple, oreilles larges, gris doux chiné. Un géant tout en tendresse.",
    "product.7.price": "26,99 €",
    "product.7.img.alt": "Peluche éléphant gris chiné, longue trompe souple et tombante, grandes oreilles arrondies, yeux brodés noirs, petite queue torsadée, 45 cm. Fond gris clair.",

    "product.8.name":  "Tigre Stripes",
    "product.8.desc":  "Rayures orangées fines brodées, queue annelée, regard vif. Un félin en peluche magnifique.",
    "product.8.price": "23,99 €",
    "product.8.img.alt": "Peluche tigre orange avec rayures noires brodées sur tout le corps, queue annelée, moustaches en fil blanc rigide, yeux verts brodés, 38 cm. Fond blanc.",

    /* --- Page produit (Lion) ---------------------------------- */
    "lion.title":       "Lion Maxou — Fiche produit",
    "lion.breadcrumb.home": "Accueil",
    "lion.breadcrumb.products": "Nos Peluches",
    "lion.breadcrumb.current":  "Lion Maxou",
    "lion.name":        "Lion Maxou",
    "lion.price":       "24,99 €",
    "lion.desc.p1":     "Rencontrez Maxou, le roi incontesté des chambres d'enfants ! Sa crinière en peluche longue beige dorée est un vrai invitation aux câlins. Fabriqué avec des matériaux certifiés CE, il est doux, résistant et lavable en machine.",
    "lion.desc.p2":     "Maxou est le compagnon idéal pour les enfants à partir de 12 mois. Ses yeux brodés (sans pièces détachables) garantissent une sécurité optimale pour les plus petits.",
    "lion.spec.label":  "Caractéristiques",
    "lion.spec.material.label": "Matière",
    "lion.spec.material.value": "100 % polyester recyclé, certifié OEKO-TEX®",
    "lion.spec.size.label": "Taille",
    "lion.spec.size.value": "35 cm (assis)",
    "lion.spec.age.label":  "Âge recommandé",
    "lion.spec.age.value":  "12 mois et plus",
    "lion.spec.washing.label": "Entretien",
    "lion.spec.washing.value": "Lavable en machine à 30°C",
    "lion.spec.norm.label": "Normes",
    "lion.spec.norm.value": "CE, EN 71",
    "lion.qty.label":   "Quantité",
    "lion.qty.hint":    "Saisissez un nombre entre 1 et 10",
    "lion.cta.order":   "Commander",
    "lion.cta.contact": "Poser une question",
    "lion.img.main.alt": "Peluche lion Maxou : lion brun doré assis d'environ 35 cm, crinière volumineuse en longues mèches beige doré, yeux brodés noirs expressifs en amande, nez rose en relief cousu, corps rebondi et doux. Vue de face sur fond blanc épuré.",
    "lion.thumb.1.alt": "Vue de face du Lion Maxou — crinière et corps entier",
    "lion.thumb.2.alt": "Vue de profil du Lion Maxou — détail de la queue et des pattes",
    "lion.thumb.3.alt": "Vue en gros plan du visage du Lion Maxou — détail des broderies",
    "lion.reviews.heading": "Avis clients",

    "review.1.author": "Marie T.",
    "review.1.text":   "Mon fils de 2 ans adore son lion ! La qualité est vraiment au rendez-vous, la peluche est ultra-douce et les finitions sont parfaites.",

    "review.2.author": "Paul & Nadia",
    "review.2.text":   "Commandé pour l'anniversaire de notre nièce. Emballage cadeau soigné, livraison rapide. Maxou est parti direct dans les bras de la petite !",

    "review.3.author": "Lucie B.",
    "review.3.text":   "Très belle peluche, conforme à la description. Je recommande vivement cette boutique.",

    /* --- Formulaire contact ----------------------------------- */
    "contact.title":    "Contact & Commande",
    "contact.h1":       "Nous contacter",
    "contact.subtitle": "Passez une commande ou posez-nous vos questions.",
    "contact.info.h2":  "Coordonnées",
    "contact.info.p":   "Notre équipe répond dans un délai de 24 h du lundi au vendredi. Pour les commandes urgentes, appelez-nous directement.",
    "contact.addr":     "12 rue de la Tendresse, 69001 Lyon",
    "contact.tel":      "+33 4 72 00 00 00",
    "contact.email":    "contact@peluchesdouces.fr",
    "contact.hours":    "Mar – Sam : 10h – 19h",

    "form.legend":        "Votre demande",
    "form.name.label":    "Nom complet",
    "form.name.ph":       "Ex : Marie Dupont",
    "form.email.label":   "Adresse e-mail",
    "form.email.ph":      "Ex : marie@email.com",
    "form.product.label": "Produit souhaité",
    "form.product.ph":    "— Choisissez un produit —",
    "form.qty.label":     "Quantité",
    "form.qty.hint":      "Entre 1 et 20",
    "form.message.label": "Message",
    "form.message.ph":    "Votre message, précisions sur la commande…",
    "form.message.hint":  "500 caractères maximum",
    "form.submit":        "Envoyer ma demande",
    "form.required.note": "Les champs marqués d'un * sont obligatoires.",

    "form.err.name.required":  "Veuillez saisir votre nom.",
    "form.err.email.required": "Veuillez saisir votre adresse e-mail.",
    "form.err.email.invalid":  "Veuillez saisir une adresse e-mail valide.",
    "form.err.product.required": "Veuillez choisir un produit.",
    "form.err.message.required": "Veuillez saisir un message.",

    "form.success.msg": "✓ Votre demande a bien été envoyée ! Nous vous répondrons sous 24 h.",
    "form.error.msg":   "Une erreur est survenue. Veuillez réessayer.",

    /* --- Footer ----------------------------------------------- */
    "footer.col1.heading": "Peluches Douces",
    "footer.col1.text":    "Des peluches artisanales fabriquées avec amour depuis 2010, pour les petits et les grands.",
    "footer.col2.heading": "Navigation",
    "footer.col3.heading": "Informations",
    "footer.legal":        "Mentions légales",
    "footer.privacy":      "Confidentialité",
    "footer.cgv":          "CGV",
    "footer.copyright":    "© 2026 Peluches Douces. Tous droits réservés.",
  },

  en: {
    /* --- Navigation ------------------------------------------- */
    "nav.home":       "Home",
    "nav.products":   "Our Plush Toys",
    "nav.product-lion": "Maxou the Lion",
    "nav.contact":    "Contact & Order",
    "nav.lang-fr":    "FR",
    "nav.lang-en":    "EN",
    "nav.lang-fr.aria": "Passer en français",
    "nav.lang-en.aria": "Switch to English",
    "nav.logo.aria":  "Peluches Douces — back to home",

    /* --- Skip link -------------------------------------------- */
    "skip.link": "Skip to main content",

    /* --- Homepage --------------------------------------------- */
    "home.title":       "Peluches Douces — Home",
    "home.meta.desc":   "Discover our collection of handcrafted plush toys. Fast delivery, premium quality.",

    "hero.badge":       "Fan favourite",
    "carousel.region.label": "Featured products",
    "carousel.prev":    "Previous slide",
    "carousel.next":    "Next slide",
    "carousel.live":    "Carousel: slide",
    "carousel.slide.of": "of",

    "slide.1.name":   "Maxou the Lion",
    "slide.1.desc":   "Majestic and incredibly soft, with a long golden beige plush mane. The perfect companion for little adventurers.",
    "slide.1.price":  "€24.99",
    "slide.1.img.alt": "Illustration of a golden brown plush lion, seated, with a large curly beige mane, expressive black embroidered eyes, raised pink nose, soft and plump body. Warm, child-friendly illustration style.",
    "slide.1.cta":    "View Maxou the Lion",

    "slide.2.name":   "Coco the Parrot",
    "slide.2.desc":   "Rainbow-coloured with shiny multicoloured fabric feathers — a delight for the whole family.",
    "slide.2.price":  "€19.99",
    "slide.2.img.alt": "Illustration of a plush parrot in vivid colours: red, blue and yellow feathers, outstretched wings, embroidered yellow hooked beak, round shiny eyes, perched on a stylised branch. Cheerful illustration style.",
    "slide.2.cta":    "View Coco the Parrot",

    "slide.3.name":   "Filou the Rabbit",
    "slide.3.desc":   "Big pink ears and an ultra-soft tummy make this the favourite of toddlers for over 10 years.",
    "slide.3.price":  "€17.99",
    "slide.3.img.alt": "Illustration of a white and pink plush rabbit, seated with tall upright ears, plump pale pink tummy, small embroidered triangular pink nose, round shiny black eyes. Soft pastel style for babies.",
    "slide.3.cta":    "View Filou the Rabbit",

    "store.section.label": "Our store",
    "store.heading":  "Visit our shop",
    "store.p1":       "Located in the heart of Lyon, our physical shop welcomes you Tuesday to Saturday for a unique experience surrounded by hundreds of plush toys.",
    "store.p2":       "Our sales assistants are on hand to help you find the perfect gift for any occasion.",
    "store.item.1":   "Tuesday – Saturday: 10am – 7pm",
    "store.item.2":   "12 rue de la Tendresse, 69001 Lyon",
    "store.item.3":   "Click & Collect available",
    "store.item.4":   "Free gift wrapping",
    "store.img.alt":  "Photograph of a bright and welcoming plush toy shop: white walls adorned with natural wood shelves filled with colourful plush toys of all sizes, light parquet floor, wooden counter with a vase of flowers, natural light from a window facing a pedestrian street. Warm, artisanal atmosphere.",
    "store.cta":      "Contact us",

    /* --- Products page ---------------------------------------- */
    "products.title":     "Our Plush Toys — Catalogue",
    "products.h1":        "Our catalogue",
    "products.subtitle":  "Discover our full collection of lovingly crafted plush toys.",
    "products.grid.label": "Product list",
    "product.cta":        "View product",

    "product.1.name":  "Maxou the Lion",
    "product.1.desc":  "Curly mane, expressive eyes. The undisputed king of children's bedrooms.",
    "product.1.price": "€24.99",
    "product.1.img.alt": "Seated golden brown plush lion, voluminous curly beige mane, black embroidered eyes, raised pink nose, 35 cm. Clean white background.",

    "product.2.name":  "Coco the Parrot",
    "product.2.desc":  "Multicolour shiny fabric feathers, embroidered yellow beak. A bird full of character.",
    "product.2.price": "€19.99",
    "product.2.img.alt": "Plush parrot in vivid red, blue and yellow, slightly outstretched wings, embroidered hooked yellow beak, 30 cm. White background.",

    "product.3.name":  "Filou the Rabbit",
    "product.3.desc":  "Big pink ears, ultra-soft tummy. Toddlers' favourite for 10 years.",
    "product.3.price": "€17.99",
    "product.3.img.alt": "White and pink plush rabbit, tall upright ears, embroidered pink nose, shiny black eyes, 28 cm. Pastel white background.",

    "product.4.name":  "Blizzard the Polar Bear",
    "product.4.desc":  "Pristine white fur, ice-blue embroidered eyes. Arctic softness guaranteed.",
    "product.4.price": "€22.99",
    "product.4.img.alt": "Pristine white plush polar bear, soft fluffy fur, ice-blue embroidered eyes, black raised nose, seated, 40 cm. Lightly blue-tinted white background.",

    "product.5.name":  "Futé the Red Fox",
    "product.5.desc":  "Bushy white-and-red tail, pointed ears, finely embroidered muzzle.",
    "product.5.price": "€21.99",
    "product.5.img.alt": "Red plush fox with white belly, voluminous tail with white tip, white-lined pointed ears, delicate embroidered muzzle, 32 cm. Natural beige background.",

    "product.6.name":  "Pablo the Penguin",
    "product.6.desc":  "Small and round, white belly, black back, embroidered red scarf. Winter's best friend.",
    "product.6.price": "€16.99",
    "product.6.img.alt": "Small round plush penguin, shiny black back, white belly, embroidered orange beak and feet, sewn red fabric scarf, 22 cm. White background.",

    "product.7.name":  "Babar the Elephant",
    "product.7.desc":  "Long flexible trunk, wide ears, soft grey. A gentle giant.",
    "product.7.price": "€26.99",
    "product.7.img.alt": "Heathered grey plush elephant, long soft hanging trunk, large rounded ears, black embroidered eyes, small twisted tail, 45 cm. Light grey background.",

    "product.8.name":  "Stripes the Tiger",
    "product.8.desc":  "Finely embroidered orange stripes, ringed tail, bright eyes. A magnificent plush feline.",
    "product.8.price": "€23.99",
    "product.8.img.alt": "Orange plush tiger with black embroidered stripes across the body, ringed tail, stiff white thread whiskers, green embroidered eyes, 38 cm. White background.",

    /* --- Product page (Lion) ---------------------------------- */
    "lion.title":       "Maxou the Lion — Product page",
    "lion.breadcrumb.home": "Home",
    "lion.breadcrumb.products": "Our Plush Toys",
    "lion.breadcrumb.current":  "Maxou the Lion",
    "lion.name":        "Maxou the Lion",
    "lion.price":       "€24.99",
    "lion.desc.p1":     "Meet Maxou, the undisputed king of children's bedrooms! His long golden beige plush mane is a true invitation to cuddles. Made with CE-certified materials, he is soft, durable and machine-washable.",
    "lion.desc.p2":     "Maxou is the ideal companion for children from 12 months. His embroidered eyes (no loose parts) ensure maximum safety for the youngest.",
    "lion.spec.label":  "Specifications",
    "lion.spec.material.label": "Material",
    "lion.spec.material.value": "100% recycled polyester, OEKO-TEX® certified",
    "lion.spec.size.label": "Size",
    "lion.spec.size.value": "35 cm (seated)",
    "lion.spec.age.label":  "Recommended age",
    "lion.spec.age.value":  "12 months and up",
    "lion.spec.washing.label": "Care",
    "lion.spec.washing.value": "Machine washable at 30°C",
    "lion.spec.norm.label": "Standards",
    "lion.spec.norm.value": "CE, EN 71",
    "lion.qty.label":   "Quantity",
    "lion.qty.hint":    "Enter a number between 1 and 10",
    "lion.cta.order":   "Order now",
    "lion.cta.contact": "Ask a question",
    "lion.img.main.alt": "Maxou the Lion plush toy: golden brown lion seated, approx. 35 cm, voluminous mane of long golden beige tufts, expressive almond-shaped black embroidered eyes, raised sewn pink nose, plump soft body. Front view on a clean white background.",
    "lion.thumb.1.alt": "Front view of Maxou the Lion — mane and full body",
    "lion.thumb.2.alt": "Side view of Maxou the Lion — tail and paws detail",
    "lion.thumb.3.alt": "Close-up of Maxou the Lion's face — embroidery detail",
    "lion.reviews.heading": "Customer reviews",

    "review.1.author": "Marie T.",
    "review.1.text":   "My 2-year-old son loves his lion! The quality is really excellent, the plush is incredibly soft and the stitching is perfect.",

    "review.2.author": "Paul & Nadia",
    "review.2.text":   "Ordered for our niece's birthday. Careful gift wrapping, fast delivery. Maxou went straight into the little one's arms!",

    "review.3.author": "Lucie B.",
    "review.3.text":   "Very beautiful plush toy, exactly as described. Highly recommend this shop.",

    /* --- Contact form ----------------------------------------- */
    "contact.title":    "Contact & Order",
    "contact.h1":       "Contact us",
    "contact.subtitle": "Place an order or send us your questions.",
    "contact.info.h2":  "Contact details",
    "contact.info.p":   "Our team responds within 24 h Monday to Friday. For urgent orders, please call us directly.",
    "contact.addr":     "12 rue de la Tendresse, 69001 Lyon",
    "contact.tel":      "+33 4 72 00 00 00",
    "contact.email":    "contact@peluchesdouces.fr",
    "contact.hours":    "Tue – Sat: 10am – 7pm",

    "form.legend":        "Your request",
    "form.name.label":    "Full name",
    "form.name.ph":       "E.g. Jane Smith",
    "form.email.label":   "Email address",
    "form.email.ph":      "E.g. jane@email.com",
    "form.product.label": "Desired product",
    "form.product.ph":    "— Choose a product —",
    "form.qty.label":     "Quantity",
    "form.qty.hint":      "Between 1 and 20",
    "form.message.label": "Message",
    "form.message.ph":    "Your message, order details…",
    "form.message.hint":  "500 characters maximum",
    "form.submit":        "Send my request",
    "form.required.note": "Fields marked with * are required.",

    "form.err.name.required":  "Please enter your name.",
    "form.err.email.required": "Please enter your email address.",
    "form.err.email.invalid":  "Please enter a valid email address.",
    "form.err.product.required": "Please choose a product.",
    "form.err.message.required": "Please enter a message.",

    "form.success.msg": "✓ Your request has been sent! We'll reply within 24 h.",
    "form.error.msg":   "An error occurred. Please try again.",

    /* --- Footer ----------------------------------------------- */
    "footer.col1.heading": "Peluches Douces",
    "footer.col1.text":    "Handcrafted plush toys made with love since 2010, for children of all ages.",
    "footer.col2.heading": "Navigation",
    "footer.col3.heading": "Information",
    "footer.legal":        "Legal notice",
    "footer.privacy":      "Privacy policy",
    "footer.cgv":          "Terms & Conditions",
    "footer.copyright":    "© 2026 Peluches Douces. All rights reserved.",
  }
};

/** Langue active */
let currentLang = localStorage.getItem('pd-lang') || 'fr';

/**
 * Retourne la traduction pour une clé dans la langue active.
 * @param {string} key
 * @param {string} [lang]
 * @returns {string}
 */
function t(key, lang) {
  const l = lang || currentLang;
  return (translations[l] && translations[l][key]) || translations['fr'][key] || key;
}

/**
 * Applique la langue à tout le document.
 * @param {string} lang - 'fr' | 'en'
 */
function applyLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('pd-lang', lang);

  // Met à jour l'attribut lang sur <html>
  document.documentElement.lang = lang;

  // Met à jour <title>
  const titleKey = document.documentElement.getAttribute('data-title-i18n');
  if (titleKey) document.title = t(titleKey, lang);

  // data-i18n → textContent
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key, lang);
    if (val !== undefined) el.textContent = val;
  });

  // data-i18n-html → innerHTML
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const val = t(key, lang);
    if (val !== undefined) el.innerHTML = val;
  });

  // data-i18n-attr="attrName:key[,attrName2:key2]"
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const pairs = el.getAttribute('data-i18n-attr').split(',');
    pairs.forEach(pair => {
      const [attr, key] = pair.trim().split(':');
      const val = t(key, lang);
      if (val !== undefined) el.setAttribute(attr, val);
    });
  });

  // Boutons de langue : aria-pressed
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
  });
}

// Exposition globale
window.i18n = { t, applyLanguage, currentLang: () => currentLang };
