/*
 * Drooly Macaroni — Central Content Configuration
 * -------------------------------------------------
 * All business content lives here so it is easy to update.
 * Edit the values below; the UI reads from SITE_DATA.
 *
 * RULES (per brief):
 *   - Only Bakedmac and Lasagna are products. No other dish exists in the
 *     lineup and must never appear here or anywhere on the site.
 *   - Do not invent prices, hours, delivery areas, addresses, email, etc.
 *   - Facebook link is the real one found on the existing site.
 */

const SITE_DATA = {
  // ----- Business basics -----
  brand: {
    name: "Drooly Macaroni",
    tagline: "The best-tasting baked mac & lasagna in Alfonso, Cavite.",
    signature: "Keep drooling!",
    location: "Alfonso, Cavite, Philippines",
  },

  // ----- Contact / ordering -----
  contact: {
    // Real phone number from the existing website.
    phoneDisplay: "09914627015",
    phoneTel: "09914627015", // used in tel: links
    // Real Facebook Messenger link from the existing site.
    facebookUrl: "https://m.me/droolymacaroni",
    facebookLabel: "Message Us on Facebook",
    // Canonical home URL placeholder (set after you deploy).
    canonicalUrl: "https://droolymacaroni.com/",
  },

  // ----- Hero -----
  hero: {
    eyebrow: "Homemade • Family-made • Alfonso, Cavite",
    title: "The Best-Tasting Baked Mac & Lasagna in Alfonso.",
    subtitle:
      "Made with love, packed with cheesy goodness, and created to make every bite worth drooling over.",
    primaryCta: { label: "Order Now", href: "https://m.me/droolymacaroni" },
    secondaryCta: { label: "Explore Our Products", href: "#products" },
    image: "images/main-image-v2.jpg",
    // Optimized social-share card (absolute URL: scrapers need it)
    ogImage: "https://droolymacaroni.com/images/opt/hero-og.jpg",
    imageAlt: "Drooly Macaroni baked macaroni and cheese in a foil tray, golden and bubbly.",
    badges: [
      "Family recipe",
      "Made with love",
      "Cheesy & comforting",
    ],
  },

  // ----- Products (ONLY Bakedmac and Lasagna) -----
  products: {
    sectionTitle: "Made to Make You Drool",
    sectionSubtitle:
      "Two signature dishes, made the way our family loves them — creamy, cheesy, and impossible to resist.",
    items: [
      {
        name: "Bakedmac",
        description: "Creamy, cheesy baked macaroni.",
        image: "images/bakemac-tray-new.png",
        imageAlt: "Drooly Macaroni baked mac — creamy cheesy pasta with golden top, baked in a foil tray.",
        cta: { label: "Order Bakedmac", href: "#contact" },
      },
      {
        name: "Lasagna",
        description: "Rich, comforting layered lasagna.",
        image: "images/lasagna-tray-new.png",
        imageAlt: "Drooly Macaroni lasagna — layered pasta with red sauce and melted cheese, in a foil tray.",
        cta: { label: "Order Lasagna", href: "#contact" },
      },
    ],
  },

  // ----- Pricing (per order size, with image filename suffix) -----
  pricing: {
    title: "Order & Pricing",
    subtitle: "Two signature dishes, two convenient sizes — choose what fits your table.",
    items: [
      {
        product: "Bakedmac",
        size: "Tub",
        image: "images/bakemac-tub-new.png",
        imageAlt: "Baked macaroni and cheese in a clear takeout tub, creamy golden on top with herb flecks.",
        price: "₱140",
      },
      {
        product: "Bakedmac",
        size: "Tray",
        image: "images/bakemac-tray-new.png",
        imageAlt: "Baked macaroni and cheese in a foil tray, golden bubbly cheese with herb garnish.",
        price: "₱800",
      },
      {
        product: "Lasagna",
        size: "Tub",
        image: "images/lasagna-tub-new.png",
        imageAlt: "Lasagna in a clear takeout tub with pasta layers, mushrooms and red pepper.",
        price: "₱160",
      },
      {
        product: "Lasagna",
        size: "Tray",
        image: "images/lasagna-tray-new.png",
        imageAlt: "Lasagna in a foil tray — layered pasta with red sauce and melted cheese.",
        price: "₱1200",
      },
    ],
  },

  // ----- Why Drooly? -----
  why: {
    title: "Why Drooly Macaroni?",
    subtitle: "Small family business, big comforting flavors.",
    items: [
      {
        icon: "heart",
        title: "Family-made",
        text: "Born in our home kitchen from a craving for warm, comforting baked mac & cheese.",
      },
      {
        icon: "flame",
        title: "Made with passion",
        text: "Every tray is whipped up with care — the same way Mom first made it.",
      },
      {
        icon: "users",
        title: "Perfect for gatherings",
        text: "The talk of our neighborhood and a hit at local events and family celebrations.",
      },
      {
        icon: "star",
        title: "Loved locally",
        text: "Word of mouth spread like wildfire across Alfonso, Cavite.",
      },
    ],
  },

  // ----- About Us -----
  about: {
    title: "From Our Family Kitchen to Yours.",
    image: "images/about-us.png",
    imageAlt: "Drooly Macaroni mascot — from original sketch to artistic interpretation by Kien Perea.",
    paragraphs: [
      "It all started with a simple craving for something warm and comforting. With a dash of inspiration and a sprinkle of creativity, my mom whipped up her signature baked macaroni and cheese — a dish that soon became the cornerstone of our family gatherings and the talk of our neighborhood.",
      "Word of mouth spread like wildfire as friends and neighbors couldn't resist the creamy, cheesy goodness that came out of our kitchen. Soon, requests for trays poured in, and before we knew it, we found ourselves unofficially catering local events and gatherings.",
      "Driven by the overwhelming response and a shared passion for sharing our food with others, my mom and I took a leap of faith and brought our beloved baked macaroni and cheese to the wider community.",
      "What started as a labor of love in our humble kitchen has blossomed into Drooly Macaroni — a testament to the power of family, passion, and the simple joy of sharing delicious food with others.",
    ],
  },

  // ----- Partners -----
  reseller: {
    title: "Want to be a partner?",
    subtitle: "We want you to be part of our progress as we build our little business!",
    body: "Partnering is open to both shop owners and individuals. For inquiries, message our Facebook page — we'd be delighted to give you our partner price on our droolicious product!",
    primaryCta: { label: "Become a Partner", href: "https://m.me/droolymacaroni" },
    secondaryCta: { label: "Message Us on Facebook", href: "https://m.me/droolymacaroni" },
  },

  // ----- Contact / Order -----
  contactSection: {
    title: "Ready to Make Your Next Meal Drool-Worthy?",
    subtitle: "Call or message us to order.",
    primaryCta: { label: "Order Now", href: "https://m.me/droolymacaroni" },
  },

  // ----- Footer -----
  footer: {
    blurb:
      "Premium comfort food, made with love in Alfonso, Cavite. Creamy baked mac & lasagna worth drooling over.",
  },

  // ----- Testimonials (sourced from the Drooly Macaroni testimonials page) -----
  testimonials: {
    title: "Loved by Our Customers",
    intro:
      "Real words from real customers across Alfonso and beyond. We are incredibly grateful for your kind feedback — it fuels our passion and keeps us drooling. Thank you for being a valued part of our journey.",
    items: [
      { name: "Lara Maria",            image: "images/testi/1.png" },
      { name: "Anna Viela Alano Vidallon-Amparo", image: "images/testi/2.png" },
      { name: "Aarol Jaelo",           image: "images/testi/3.png" },
      { name: "Customer 4",  image: "images/testi/4.png" },
      { name: "Customer 5",  image: "images/testi/5.png" },
      { name: "Customer 6",  image: "images/testi/6.png" },
      { name: "Customer 7",  image: "images/testi/7.png" },
      { name: "Customer 8",  image: "images/testi/8.png" },
      { name: "Customer 9",  image: "images/testi/9.png" },
      { name: "Customer 10", image: "images/testi/10.png" },
      { name: "Customer 11", image: "images/testi/11.png" },
      { name: "Customer 12", image: "images/testi/12.png" },
      { name: "Customer 13", image: "images/testi/13.png" },
      { name: "Customer 14", image: "images/testi/14.png" },
      { name: "Customer 15", image: "images/testi/15.png" },
      { name: "Customer 16", image: "images/testi/16.png" },
      { name: "Customer 17", image: "images/testi/17.png" },
      { name: "Customer 18", image: "images/testi/18.png" },
      { name: "Customer 19", image: "images/testi/19.png" },
      { name: "Kien Perea",             image: "images/testi/20.png" },
      { name: "Customer 21", image: "images/testi/21.png" },
      { name: "Customer 22", image: "images/testi/22.png" },
      { name: "Customer 23", image: "images/testi/23.png" },
      { name: "Customer 24", image: "images/testi/24.png" },
      { name: "Customer 25", image: "images/testi/25.png" },
      { name: "Customer 26", image: "images/testi/26.png" },
      { name: "Customer 27", image: "images/testi/27.png" },
      { name: "Customer 28", image: "images/testi/28.png" },
      { name: "Customer 29", image: "images/testi/29.png" },
      { name: "Customer 30", image: "images/testi/30.png" },
      { name: "Customer 31", image: "images/testi/31.png" },
      { name: "Customer 32", image: "images/testi/32.png" },
      { name: "Customer 33", image: "images/testi/33.png" },
      { name: "Customer 34", image: "images/testi/34.png" },
      { name: "Customer 35", image: "images/testi/35.png" },
      { name: "Customer 36", image: "images/testi/36.png" },
      { name: "Customer 37", image: "images/testi/37.png" },
      { name: "Customer 38", image: "images/testi/38.png" },
      { name: "Customer 39", image: "images/testi/39.png" },
      { name: "Customer 40", image: "images/testi/40.png" },
      { name: "Customer 41", image: "images/testi/41.png" },
      { name: "Customer 42", image: "images/testi/42.png" },
      { name: "Customer 43", image: "images/testi/43.png" },
      { name: "Arah Nicole Masungsong", image: "images/testi/44.png" }
    ],
  },

  // ----- Navigation (cross-page links) -----
  nav: [
    { label: "About Us", href: "index.html#about" },
    { label: "Our Products", href: "index.html#products" },
    { label: "Pricing", href: "pricing.html" },
    { label: "FAQ", href: "pricing.html#faq" },
    { label: "Testimonials", href: "testimonials.html" },
    { label: "Contact", href: "index.html#contact" },
  ],
  orderNavLabel: "Order Now",
  orderNavHref: "https://m.me/droolymacaroni",
};

// Expose globally (no modules, so file:// works without a server).
window.SITE_DATA = SITE_DATA;

/* ---------------------------------------------------------------------
   Responsive image manifest  (GENERATED - do not hand-edit)
   ---------------------------------------------------------------------
   Every `image:` path above resolves to an entry here: optimized fallback
   file, WebP srcset, `sizes` hint and intrinsic width/height. main.js
   builds <picture> markup from it, so phones download small files and
   retina screens still get a sharp one.
   Regenerate with:  python scripts/optimize-images.py
   --------------------------------------------------------------------- */
window.IMAGE_MANIFEST = {
  "images/about-us.png": { fallback: "images/opt/about-us-1120.jpg", srcset: "images/opt/about-us-560.webp 560w, images/opt/about-us-1120.webp 1120w", sizes: "(min-width: 980px) 526px, (min-width: 760px) 46vw, 92vw", width: 1120, height: 792 },
  "images/bakemac-tray-new.png": { fallback: "images/opt/bakemac-tray-1200.jpg", srcset: "images/opt/bakemac-tray-400.webp 400w, images/opt/bakemac-tray-800.webp 800w, images/opt/bakemac-tray-1200.webp 1200w", sizes: "(min-width: 980px) 534px, (min-width: 760px) 47vw, 92vw", width: 1200, height: 1200 },
  "images/bakemac-tub-new.png": { fallback: "images/opt/bakemac-tub-1200.jpg", srcset: "images/opt/bakemac-tub-400.webp 400w, images/opt/bakemac-tub-800.webp 800w, images/opt/bakemac-tub-1200.webp 1200w", sizes: "(min-width: 980px) 534px, (min-width: 760px) 47vw, 92vw", width: 1200, height: 1200 },
  "images/lasagna-tray-new.png": { fallback: "images/opt/lasagna-tray-1200.jpg", srcset: "images/opt/lasagna-tray-400.webp 400w, images/opt/lasagna-tray-800.webp 800w, images/opt/lasagna-tray-1200.webp 1200w", sizes: "(min-width: 980px) 534px, (min-width: 760px) 47vw, 92vw", width: 1200, height: 1200 },
  "images/lasagna-tub-new.png": { fallback: "images/opt/lasagna-tub-1200.jpg", srcset: "images/opt/lasagna-tub-400.webp 400w, images/opt/lasagna-tub-800.webp 800w, images/opt/lasagna-tub-1200.webp 1200w", sizes: "(min-width: 980px) 534px, (min-width: 760px) 47vw, 92vw", width: 1200, height: 1200 },
  "images/main-image-v2.jpg": { fallback: "images/opt/hero-1600.jpg", srcset: "images/opt/hero-640.webp 640w, images/opt/hero-1080.webp 1080w, images/opt/hero-1600.webp 1600w", sizes: "(min-width: 980px) 500px, (min-width: 760px) 45vw, 92vw", width: 1600, height: 1600 },
  "images/main-logo.png": { fallback: "images/opt/logo-520.png", srcset: "images/opt/logo-260.webp 260w, images/opt/logo-390.webp 390w, images/opt/logo-520.webp 520w", sizes: "(min-width: 480px) 215px, 190px", width: 520, height: 368 },
  "images/testi/1.png": { fallback: "images/opt/testi/1-760.jpg", srcset: "images/opt/testi/1-380.webp 380w, images/opt/testi/1-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/10.png": { fallback: "images/opt/testi/10-760.jpg", srcset: "images/opt/testi/10-380.webp 380w, images/opt/testi/10-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/11.png": { fallback: "images/opt/testi/11-760.jpg", srcset: "images/opt/testi/11-380.webp 380w, images/opt/testi/11-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/12.png": { fallback: "images/opt/testi/12-760.jpg", srcset: "images/opt/testi/12-380.webp 380w, images/opt/testi/12-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/13.png": { fallback: "images/opt/testi/13-760.jpg", srcset: "images/opt/testi/13-380.webp 380w, images/opt/testi/13-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/14.png": { fallback: "images/opt/testi/14-760.jpg", srcset: "images/opt/testi/14-380.webp 380w, images/opt/testi/14-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/15.png": { fallback: "images/opt/testi/15-760.jpg", srcset: "images/opt/testi/15-380.webp 380w, images/opt/testi/15-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/16.png": { fallback: "images/opt/testi/16-760.jpg", srcset: "images/opt/testi/16-380.webp 380w, images/opt/testi/16-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/17.png": { fallback: "images/opt/testi/17-760.jpg", srcset: "images/opt/testi/17-380.webp 380w, images/opt/testi/17-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/18.png": { fallback: "images/opt/testi/18-760.jpg", srcset: "images/opt/testi/18-380.webp 380w, images/opt/testi/18-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/19.png": { fallback: "images/opt/testi/19-760.jpg", srcset: "images/opt/testi/19-380.webp 380w, images/opt/testi/19-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/2.png": { fallback: "images/opt/testi/2-760.jpg", srcset: "images/opt/testi/2-380.webp 380w, images/opt/testi/2-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/20.png": { fallback: "images/opt/testi/20-760.jpg", srcset: "images/opt/testi/20-380.webp 380w, images/opt/testi/20-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/21.png": { fallback: "images/opt/testi/21-760.jpg", srcset: "images/opt/testi/21-380.webp 380w, images/opt/testi/21-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/22.png": { fallback: "images/opt/testi/22-760.jpg", srcset: "images/opt/testi/22-380.webp 380w, images/opt/testi/22-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/23.png": { fallback: "images/opt/testi/23-760.jpg", srcset: "images/opt/testi/23-380.webp 380w, images/opt/testi/23-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/24.png": { fallback: "images/opt/testi/24-760.jpg", srcset: "images/opt/testi/24-380.webp 380w, images/opt/testi/24-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/25.png": { fallback: "images/opt/testi/25-760.jpg", srcset: "images/opt/testi/25-380.webp 380w, images/opt/testi/25-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/26.png": { fallback: "images/opt/testi/26-760.jpg", srcset: "images/opt/testi/26-380.webp 380w, images/opt/testi/26-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/27.png": { fallback: "images/opt/testi/27-760.jpg", srcset: "images/opt/testi/27-380.webp 380w, images/opt/testi/27-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/28.png": { fallback: "images/opt/testi/28-760.jpg", srcset: "images/opt/testi/28-380.webp 380w, images/opt/testi/28-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/29.png": { fallback: "images/opt/testi/29-760.jpg", srcset: "images/opt/testi/29-380.webp 380w, images/opt/testi/29-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/3.png": { fallback: "images/opt/testi/3-760.jpg", srcset: "images/opt/testi/3-380.webp 380w, images/opt/testi/3-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/30.png": { fallback: "images/opt/testi/30-760.jpg", srcset: "images/opt/testi/30-380.webp 380w, images/opt/testi/30-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/31.png": { fallback: "images/opt/testi/31-760.jpg", srcset: "images/opt/testi/31-380.webp 380w, images/opt/testi/31-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/32.png": { fallback: "images/opt/testi/32-760.jpg", srcset: "images/opt/testi/32-380.webp 380w, images/opt/testi/32-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/33.png": { fallback: "images/opt/testi/33-760.jpg", srcset: "images/opt/testi/33-380.webp 380w, images/opt/testi/33-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/34.png": { fallback: "images/opt/testi/34-760.jpg", srcset: "images/opt/testi/34-380.webp 380w, images/opt/testi/34-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/35.png": { fallback: "images/opt/testi/35-760.jpg", srcset: "images/opt/testi/35-380.webp 380w, images/opt/testi/35-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/36.png": { fallback: "images/opt/testi/36-760.jpg", srcset: "images/opt/testi/36-380.webp 380w, images/opt/testi/36-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/37.png": { fallback: "images/opt/testi/37-760.jpg", srcset: "images/opt/testi/37-380.webp 380w, images/opt/testi/37-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/38.png": { fallback: "images/opt/testi/38-760.jpg", srcset: "images/opt/testi/38-380.webp 380w, images/opt/testi/38-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/39.png": { fallback: "images/opt/testi/39-760.jpg", srcset: "images/opt/testi/39-380.webp 380w, images/opt/testi/39-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/4.png": { fallback: "images/opt/testi/4-760.jpg", srcset: "images/opt/testi/4-380.webp 380w, images/opt/testi/4-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/40.png": { fallback: "images/opt/testi/40-760.jpg", srcset: "images/opt/testi/40-380.webp 380w, images/opt/testi/40-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/41.png": { fallback: "images/opt/testi/41-760.jpg", srcset: "images/opt/testi/41-380.webp 380w, images/opt/testi/41-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/42.png": { fallback: "images/opt/testi/42-760.jpg", srcset: "images/opt/testi/42-380.webp 380w, images/opt/testi/42-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/43.png": { fallback: "images/opt/testi/43-760.jpg", srcset: "images/opt/testi/43-380.webp 380w, images/opt/testi/43-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/44.png": { fallback: "images/opt/testi/44-760.jpg", srcset: "images/opt/testi/44-380.webp 380w, images/opt/testi/44-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/5.png": { fallback: "images/opt/testi/5-760.jpg", srcset: "images/opt/testi/5-380.webp 380w, images/opt/testi/5-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/6.png": { fallback: "images/opt/testi/6-760.jpg", srcset: "images/opt/testi/6-380.webp 380w, images/opt/testi/6-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/7.png": { fallback: "images/opt/testi/7-760.jpg", srcset: "images/opt/testi/7-380.webp 380w, images/opt/testi/7-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/8.png": { fallback: "images/opt/testi/8-760.jpg", srcset: "images/opt/testi/8-380.webp 380w, images/opt/testi/8-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 },
  "images/testi/9.png": { fallback: "images/opt/testi/9-760.jpg", srcset: "images/opt/testi/9-380.webp 380w, images/opt/testi/9-760.webp 760w", sizes: "(min-width: 980px) 351px, (min-width: 760px) 47vw, 92vw", width: 760, height: 760 }
};
