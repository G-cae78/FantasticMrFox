# Fabec Hydraulics & Supply Co. — Website

A marketing site for Fabec Hydraulics and Supply Company Limited, built with
Next.js (App Router), TypeScript, and Tailwind CSS.

## 1. Run it locally

You'll need [Node.js](https://nodejs.org) 18+ installed. Then, from this folder:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Edit any file in `app/`
or `components/` and the page will refresh automatically.

## 2. Things you need to fill in before launch

I filled in placeholders where I didn't have real details. Search the
project for `TODO` to find every one, but the key spots are:

| What | Where | Files |
|---|---|---|
| Phone number | `PHONE_DISPLAY` / `PHONE_TEL` | `components/Header.tsx`, `components/Footer.tsx`, `app/contact/page.tsx` |
| Email address | `EMAIL` | `components/Footer.tsx`, `app/contact/page.tsx` |
| Street address | Contact section | `app/contact/page.tsx` |
| Business hours | Contact section | `app/contact/page.tsx` |
| Contact form | `FORM_ENDPOINT` | `components/ContactForm.tsx` |

### Wiring up the contact form
The form submits to `POST /api/contact`, which sends an email using SMTP via
`nodemailer`. Add a `.env.local` file in the project root with:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_TO_EMAIL=where-you-want-leads@yourcompany.com
CONTACT_FROM_EMAIL=your-email@gmail.com
```

You can also copy the pre-filled template in `.env.local.example`.

Notes:
1. If using Gmail, use an App Password (not your normal account password).
2. Restart `npm run dev` after creating or changing `.env.local`.
3. If `CONTACT_TO_EMAIL` is omitted, mail defaults to `fabechydraulics@gmail.com`.

### Double-check the client names
The homepage and About page mention Schlumberger and Halliburton as
oilfield operators you supply. Make sure that's phrased the way your dad
is comfortable with publicly — companies are sometimes particular about
being named as a "client" on someone else's marketing site. Worth a quick
sanity check before this goes live.

## 3. Deploy it (Vercel)

1. Push this folder to a GitHub repo.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub.
3. Click **New Project**, select the repo, leave settings as default
   (Vercel auto-detects Next.js), and click **Deploy**.
4. You'll get a live URL immediately. Add a custom domain later under
   the project's **Settings → Domains** if you buy one.

Every time you push to the `main` branch, Vercel redeploys automatically.

## 4. Project structure

```
app/
  page.tsx           Home
  about/page.tsx      About
  services/page.tsx   Services
  contact/page.tsx    Contact
  layout.tsx          Shared layout, fonts, metadata
  globals.css         Global styles + animations
  icon.png            Favicon (generated from FabecLogo.png)
components/
  Header.tsx           Nav bar + mobile menu
  Footer.tsx           Footer
  PressureGauge.tsx    Hero SVG gauge graphic
  SpecPlate.tsx        Reusable "stamped plate" card
  ContactForm.tsx       Contact form (Formspree)
public/images/
  FabecLogo.png             Company logo
  FabecWork1.jpg            Technician at work
  FabecFittings1-8.jpg      Product photos
```

## 5. Design notes

The visual direction is pulled directly from your logo: a dark navy field,
a muted gold wordmark, and a brighter goldenrod accent (the stripes/
"Hydraulics" script). Body text pairs Playfair Display (serif, matching
the logo's brand mark) with Inter, and IBM Plex Mono for specs and
numbers. The signature elements are the pressure gauge badge in the hero
(swept in from a real gauge face) and the "stamped nameplate" card style
used for quick-reference stats — both nod to actual hydraulics equipment.

Real photos you provided are wired in throughout:
- `public/images/FabecLogo.png` — header, footer, and the site favicon
- `public/images/FabecWork1.jpg` — hero photo, and the "Hose Assembly" service
- `public/images/FabecFittings1.jpg` through `FabecFittings8.jpeg` — fittings
  imagery across the Services page and the homepage gallery
- `public/images/FabecCrimp1.jpeg` — hose assembly and crimping service
- `public/images/FabecGauge1.jpeg` and `FabecGauge2.jpeg` — pressure testing
  visuals
- `public/images/FabecCranes.JPG` — industry gallery tile for crane and
  lifting work

If you get more product or workshop photos later, drop them into
`public/images/` and swap the `src` paths in `app/page.tsx` or
`app/services/page.tsx`.

## 6. Adding more photos

The site currently uses 8 fittings photos + 1 work photo. If you get a
9th fittings photo (or more), just add it to `public/images/` and slot
it into the gallery grid on the homepage (`app/page.tsx`) or expand the
services rows in `app/services/page.tsx`.
# FantasticMrFox
