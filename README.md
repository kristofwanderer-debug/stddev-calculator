# StdDev Calc

A free, no-backend standard deviation calculator (mean, variance, standard
deviation, with step-by-step working), built as a static site.

## Why this site

Modeled on the "boring utility site" model: solve one search query instantly,
monetize with display ads, let it run passively. Standard deviation
calculators get real, evergreen search volume (students, teachers, data
analysts) and were flagged as a lower-competition niche than more saturated
utility categories.

## Structure

```
index.html              the calculator itself
css/style.css
js/calculator.js        all calculation logic, client-side only
faq.html
contact.html            form has no backend yet — see below
guides/
  index.html
  what-is-standard-deviation.html
  population-vs-sample.html
legal/
  privacy.html          placeholder — NOT reviewed by a lawyer
  terms.html            placeholder — NOT reviewed by a lawyer
```

No build step, no dependencies, no server required.

## To launch this for real

1. **Preview locally**: open `index.html` directly in a browser, or run
   `python3 -m http.server` in this folder and visit `localhost:8000`.

2. **Pick and register a domain.** Rules that matter for SEO and avoiding
   legal trouble: it should contain the core keyword ("standard deviation" /
   "stddev"), be available, and not resemble an existing brand's name.

3. **Host it for free.** Any of these work with zero cost:
   - GitHub Pages (`gh-pages` branch or `Settings → Pages`)
   - Netlify (drag-and-drop deploy, free tier)
   - Vercel (free tier, `vercel deploy`)
   Point your purchased domain at whichever you choose (each has docs for
   custom domains).

4. **Fix the contact form.** It currently submits nowhere. Either:
   - Point `action=` at a free form backend like Formspree or Netlify Forms, or
   - Replace the `<form>` with a simple `mailto:` link.

5. **Have a real privacy policy and terms page.** The ones here are
   placeholders with `[DATE]` and bracketed notes — use a generator
   (Termly, iubenda) or a lawyer before publishing live, especially before
   applying for AdSense, which checks for this.

6. **Apply for Google AdSense** (adsense.google.com):
   - Add your live domain
   - Get the AdSense snippet and paste it into the `<head>` of every page
     (or at minimum `index.html`)
   - Replace the `<div class="ad-slot">...</div>` placeholder in
     `index.html` with the real `<ins class="adsbygoogle">` unit AdSense
     gives you
   - Request review. If rejected, it's almost always due to thin content or
     missing trust pages — this site already ships with FAQ, guides, legal,
     and contact pages for that reason. Getting a little real traffic before
     reapplying also helps.

7. **Optional: affiliate layer.** If you later add tools adjacent to a
   problem people pay to solve (e.g. a grade/GPA calculator could link to
   tutoring services, a finance-volatility calculator could link to
   brokerage signups), add an affiliate link with disclosure in a relevant
   guide article. Must be disclosed per FTC guidelines — add that disclosure
   to `legal/terms.html` or inline on the article.

8. **Track what's working.** Add Google Search Console (verify the domain)
   to see what queries you're actually ranking for, and add Google Analytics
   or a privacy-friendly alternative (Plausible, Fathom) if you want traffic
   numbers beyond AdSense's own reporting.

## Extending this into a portfolio

The underlying model rewards having several small tools rather than betting
on one. If this works, the fastest next step is reusing this same structure
(calculator logic swapped out, same trust-page scaffolding) for an adjacent
low-competition calculator — reuse `css/style.css` and the page layout
as-is.
