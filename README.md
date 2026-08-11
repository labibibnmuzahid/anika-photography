# Anika Photography

A warm, editorial portfolio site for **Anika Photography** — maternity, families, graduate
seniors, couples, portraits and campus events. Design language adapted from the
[Agentura](https://agentura.framer.website/) editorial template, rebuilt as a hand-coded,
fully self-hosted static site.

- **Fonts:** Playfair Display (display) + Karla (text)
- **Palette:** cream `#F7F3EE` · warm taupe `#B9A99A` · terracotta `#C1694F` · ink `#2E2A26`
- **No framework, no build step to deploy** — Netlify serves the HTML/CSS/JS/images as-is.

---

## Structure

```
index.html            Home (hero, statements, collections, testimonials, recent, CTA)
galleries.html        Galleries index (all collections)
about.html            About Anika
contact.html          Booking inquiry form (Netlify Forms)
maternity.html couples.html family.html seniors.html
campus-events.html portraits.html      Individual gallery pages (masonry + lightbox)
css/styles.css        Full design system
js/main.js            Nav, scroll-reveal, lightbox
images/<category>/    All photography (self-hosted, optimised)
build.js              Regenerates the HTML pages from templates + the images folders
netlify.toml          Netlify config
```

## Editing content

Two ways to edit:

1. **Directly** — the `.html` files are plain and readable; edit text in place.
2. **Via the generator** — edit copy, categories and settings in `build.js`, then run:

   ```bash
   node build.js
   ```

   This regenerates every page and automatically includes any images you add.

### Add photos to a gallery
1. Drop `.jpg` files into the matching `images/<category>/` folder.
2. Run `node build.js` (the new images appear in that gallery automatically).
3. Commit & push — the live site updates.

## ⚠️ Placeholders to replace (search for these)

In `build.js` (the `SITE` object) — then re-run `node build.js`:

| Field        | Current placeholder                     |
|--------------|-----------------------------------------|
| `email`      | `hello@anikaphotography.com`            |
| `instagram`  | `anika.photography`                     |
| `location`   | `Your City · Available for travel`      |
| `phone`      | *(empty — optional)*                    |
| `heroImg`    | a graduate portrait — swap for Anika's own portrait |
| `aboutImg`   | a senior portrait — swap for Anika's own portrait   |

The **testimonials** on the home page are sample copy — replace with real client words.

## Still needed (nice-to-have)
- **Anika's self-portrait** (the grainy B&W one) for the hero + About — ideal fit.
- **Bridal images** — there's currently no bridal gallery (the card routes to Contact).
- **More maternity frames** — only 2 are available so far.

## Deploy (Netlify)
Continuous deploy from GitHub: every push to `main` rebuilds the live site.
The contact form is wired as a **Netlify Form** (`name="contact"`) — submissions land in the
Netlify dashboard under **Forms** once deployed.

---
© Anika Photography. Photographs are the property of the photographer.
