# FORM ATHLETICS — Custom Performance Teamwear

A responsive, editorial-grade sportswear and custom teamwear web application built with **React**, **Vite**, **React Router**, and **CSS3** for **Creo Elements LLP**'s frontend development assignment.

> **Disclaimer:** FORM ATHLETICS is a fictional custom sportswear brand created for portfolio and assignment demonstration. Contact information, studio details, and social profiles shown in the UI are clearly labelled placeholders. The Custom Order Enquiry form performs full client-side validation and generates a structured brief preview without transmitting data to a live server.

---

## Features

- **Editorial Home Experience (`/`)**
  - Full-width matchday hero with directional scrim, condensed display typography (`Barlow Condensed`), and high-contrast CTAs
  - Asymmetric brand introduction, core featured collection (`Performance Football Jersey`, `Basketball Pro Jersey`, `Training Track Pants`, `Club Essential Cap`)
  - Custom Teamwear editorial lookbook (`#custom-teamwear`) with interactive garment tier tabs (`Matchday Kits`, `Training & Trackwear`, `Sideline & Kit Bags`), technical fabric specs, and a 5-zone personalisation matrix
  - Architectural 3-step ordering process (`01`–`03`) and 4-pillar craft standards section
- **Filterable Shop Collection (`/shop`)**
  - Live category filtering across `All`, `Football`, `Basketball`, `Cricket`, `Training`, and `Accessories`
  - Synced URL query parameters (`/shop?category=Football`) so footer category links open pre-filtered
  - Interactive product detail modal built on the native `<dialog>` element (`showModal()`, light-dismiss, `Esc` support, and scroll containment)
  - All prices formatted cleanly in Indian Rupees (`₹` INR)
- **About Page (`/about`)**
  - Brand philosophy, custom sportswear workflow, and technical textile/sublimation quality standards
- **Custom Order Enquiry (`/contact`)**
  - Comprehensive 9-field team enquiry form with accessible client-side validation
  - Deferred validation feedback (shown after field interaction or submit attempt), polite live-region error summary, and focus movement to the first invalid control
  - Pre-fills product interest when launched from a product detail modal (`/contact?product=...`)
  - Structured confirmation preview upon valid submission
- **Responsive Design & Accessibility**
  - Tested across Mobile (`375px`), Tablet (`768px`), Laptop (`1280px`), and Wide Desktop (`1600px+`)
  - Native `<dialog>` mobile navigation drawer with keyboard `Escape` support and focus return

---

## Technology Stack

- **React 19** (JavaScript)
- **Vite 6**
- **React Router DOM 7**
- **Lucide React** (UI icons)
- **HTML5 & Vanilla CSS3** (CSS Custom Properties, Grid, Flexbox, native `<dialog>`, `:user-invalid`)
- **Google Fonts** (`Barlow Condensed` & `DM Sans`)

---

## Project Structure

```text
form-athletics/
├── public/
│   └── images/               # Curated local sportswear & matchday photography
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductModal.jsx
│   │   └── SectionHeading.jsx
│   ├── data/
│   │   ├── navigation.js
│   │   └── products.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   └── Shop.jsx
│   ├── styles/
│   │   ├── about.css
│   │   ├── contact.css
│   │   ├── footer.css
│   │   ├── global.css
│   │   ├── home.css
│   │   ├── modal.css
│   │   ├── navbar.css
│   │   └── shop.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Installation & Running Locally

1. **Clone the repository**
   ```bash
   git clone <your-github-repo-url>
   cd form-athletics
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL printed in the terminal (usually `http://localhost:5173`).

4. **Create a production build**
   ```bash
   npm run build
   npm run preview
   ```

---

## Connecting a Real Backend / Email Service (Optional)

The enquiry form in `src/pages/Contact.jsx` is currently a validated frontend demonstration. To send real emails or persist submissions:

1. **Formspree / Web3Forms (Fastest static option):**
   Inside `handleSubmit` in `src/pages/Contact.jsx`, send a `POST` request with `fetch`:
   ```js
   const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
     body: JSON.stringify(formData),
   });
   ```
2. **EmailJS:**
   Install `@emailjs/browser` and call `emailjs.send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY)` inside `handleSubmit`.
3. **Custom REST API:**
   Post `formData` to your Node/Express or serverless `/api/custom-order` endpoint and display loading/error states before showing `submittedBrief`.

---

## Screenshots

> Add screenshots of your live deployment here before submitting:
> - `Home — Desktop Hero & Featured Kits`
> - `Shop — Category Filtering & Product Modal`
> - `Contact — Custom Order Enquiry & Validation`
> - `Mobile Navigation & Responsive Layout (375px)`

---

## Deployment

### Deploy to Vercel (Recommended)
1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Vite**, Build command: `npm run build`, Output directory: `dist`.
4. Add a `vercel.json` SPA rewrite if needed for direct route refreshes:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

### Deploy to Netlify
1. Connect the GitHub repository in Netlify.
2. Set Build command to `npm run build` and Publish directory to `dist`.
3. Add a `public/_redirects` file containing `/* /index.html 200` so React Router routes work on refresh.
