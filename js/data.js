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

  // ---- Products ---------------------------------------------------------
  // To add a calculator: copy one block { ... }, give it a new id,
  // put its photo in assets/calculators/ and update the details.
  // promoPrice: set to null if the product is not on promo.
  products: [
    {
      id: "fx991es-plus",
      name: "Casio fx-991ES PLUS",
      short: "fx-991ES PLUS",
      image: "assets/calculators/fx991es-plus.webp",
      price: 9500,
      promoPrice: 7500,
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
      price: 10000,
      promoPrice: 7500,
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
      price: 13500,
      promoPrice: 10500,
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
