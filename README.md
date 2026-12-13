# Alpha Calcs: order page

A one-page website where customers pick calculators, see their total, and send the full order to Alpha Calcs on WhatsApp.
It's plain HTML/CSS/JavaScript, so it is **free to host on GitHub Pages** with no server and no monthly fee.

## Change prices, the promo date, or contact details

Open **`js/data.js`**. Everything you'll ever need to change is in that one file:

| What | Where in `js/data.js` |
|---|---|
| WhatsApp number | `whatsapp: "2349019126471"` (use 234 + your number without the first 0) |
| Number shown on the page | `whatsappDisplay` |
| Instagram | `instagram: "alpha_calcs"` |
| Promo end date | `promoEnd: "2026-12-31T23:59:59+01:00"` |
| A price | `price` (normal price) and `promoPrice` (promo price) on each product |

When the promo end date passes, the site **automatically** switches to normal prices and hides the countdown.
To run a new promo, set a new `promoEnd` date and new `promoPrice` values.

## Add a new calculator

1. Put its photo in `assets/calculators/` (a PNG or WebP with a plain background works best).
2. In `js/data.js`, copy one product block `{ ... },`, paste it inside `products: [ ... ]`, and change the `id`, `name`, `short`, `image`, prices and `features`.
3. Set `inStock: false` to show a product as out of stock.

## Update the live site

**Easiest (on your phone or computer, no coding):**
1. Open your `ALPHA-CALCS-PORTFOLIO` repository on github.com.
2. Open `js/data.js`, tap the ✏️ pencil icon, make your change, then tap **Commit changes**.
3. Wait 1–2 minutes and refresh your site.

To upload a new photo, open the `assets/calculators` folder on GitHub, then choose **Add file → Upload files**.

## Turn on free hosting (one time only)

Repository → **Settings → Pages** → under "Branch" choose **main** and **/ (root)** → **Save**.
Your live site: https://alpha-calcs.netlify.app (hosted free on Netlify, which updates automatically when you change files here).
