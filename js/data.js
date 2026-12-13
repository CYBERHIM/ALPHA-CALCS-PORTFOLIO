/* =====================================================================
   ALPHA CALCS — SITE SETTINGS
   This is the ONLY file you need to edit to change prices, the promo,
   your WhatsApp number or Instagram handle.
   After editing: save, then upload/push to GitHub (see README.md).
   ===================================================================== */

window.ALPHA = {
  // ---- Contact details ------------------------------------------------
  whatsapp: "2349019126471",          // international format, no + or spaces (0901 912 6471)
  whatsappDisplay: "0901 912 6471",   // how the number is shown on the page
  // Your wa.link (opens WhatsApp with your own automated greeting).
  // Used by every "Chat on WhatsApp" button and the floating WhatsApp button.
  // The order form still sends the full order details to the number above.
  whatsappLink: "https://wa.link/vhkju1",
  instagram: "alpha_calcs",           // without the @
  location: "Jaja Hall, UNILAG, Akoka, Lagos",
  cacNumber: "BN 9717835",
  registeredName: "Alpha Calcs Stationery Hub",

  // ---- Promo ------------------------------------------------------------
  // Date and time the promo ends (Lagos time). After this moment the site
  // automatically shows normal prices and hides the countdown.
  promoEnd: "2026-12-31T23:59:59+01:00",
  promoName: "Pre-Order Sales",

  // ---- Student Ambassador Program application form ----------------------
  ambassadorForm: "https://forms.gle/KmDiq2wuujTv9B7DA",

  // ---- Google reviews ---------------------------------------------------
  // Copied from your Google Business Profile. Add new ones the same way.
  googleRating: 4.9,
  googleReviewCount: 15,
  googleReviewsLink: "https://maps.google.com/?cid=1080508222839901071",
  reviews: [
    { name: "Oluwakanyinsola O.", when: "6 months ago", text: "Finding an authentic scientific calculator at a student-friendly price isn't easy, but Alpha Calcs delivered. Reliable, trustworthy, and professional. Would definitely buy again" },
    { name: "Anuoluwapo S.", when: "4 months ago", text: "Fair prices, smooth and swift delivery. Good customer service" },
    { name: "Shotubo I.", when: "6 months ago", text: "It's really reliable and the battery is really good" },
    { name: "Kazeem A.", when: "6 months ago", text: "The best and most affordable place to get your school stationery" },
    { name: "Zion A.", when: "6 months ago", text: "Reliable, trusted and always looking out for the customers" },
    { name: "Oyerinde A.", when: "6 months ago", text: "Awesome, best place to get your stuff" },
    { name: "Quadri G.", when: "6 months ago", text: "Best place to get your stationeries" }
  ],

  // ---- Gallery (photos in assets/gallery/) ---------------------------------
  gallery: [
    { src: "assets/gallery/student-campus.webp", alt: "UNILAG student using an Alpha Calcs calculator on campus" },
    { src: "assets/gallery/classwiz-in-class.webp", alt: "Casio ClassWiz with an Alpha Calcs case solving matrices in class" },
    { src: "assets/gallery/student-library.webp", alt: "Student studying with an Alpha Calcs calculator" },
    { src: "assets/gallery/fx991es-plus-2nd-case.webp", alt: "Casio fx-991ES PLUS 2nd Edition with Alpha Calcs branded case" },
    { src: "assets/gallery/boxes-and-case.webp", alt: "Boxed Casio ClassWiz and fx-991ES PLUS with Alpha Calcs labels" },
    { src: "assets/warranty-black.webp", alt: "Black calculator case with Alpha Calcs warranty card" },
    { src: "assets/warranty-white.webp", alt: "White calculator case with Alpha Calcs warranty card" },
    { src: "assets/flier.webp", alt: "Alpha Calcs Pre-Order Sales flier", top: true }
  ],

  // ---- Products ---------------------------------------------------------
  // To add a calculator: copy one block { ... }, give it a new id,
  // put its photo in assets/calculators/ and update the details.
  // price:      normal price, used when there is no promo (after promoEnd).
  // promoPrice: price during the promo. Set to null if not on promo.
  // wasPrice:   crossed-out "old" price shown during the promo (from the flier).
  products: [
    {
      id: "fx991es-plus",
      name: "Casio fx-991ES PLUS",
      short: "fx-991ES PLUS",
      image: "assets/calculators/fx991es-plus.webp",
      price: 7500,
      promoPrice: 7500,
      wasPrice: 9500,
      tag: "Best value",
      features: [
        "417 functions",
        "Natural textbook display",
        "Solves equations, integrals & matrices",
        "Two-way power: solar + battery"
      ],
      inStock: true
    },
    {
      id: "fx991es-plus-2nd",
      name: "Casio fx-991ES PLUS (2nd Edition)",
      short: "fx-991ES PLUS 2nd Ed.",
      image: "assets/calculators/fx991es-plus-2nd.webp",
      price: 8000,
      promoPrice: 7500,
      wasPrice: 10000,
      tag: "New edition",
      features: [
        "417 functions",
        "Updated 2nd-edition design",
        "Natural-V.P.A.M. textbook display",
        "Two-way power: solar + battery"
      ],
      inStock: true
    },
    {
      id: "fx991ex-classwiz",
      name: "Casio fx-991EX ClassWiz",
      short: "fx-991EX ClassWiz",
      image: "assets/calculators/fx991ex-classwiz.webp",
      price: 11000,
      promoPrice: 10500,
      wasPrice: 13500,
      tag: "Best for engineering",
      features: [
        "552 functions",
        "High-resolution display with icon menu",
        "Spreadsheet mode & QR code function",
        "Faster processing, solar + battery"
      ],
      inStock: true
    }
  ]
};
