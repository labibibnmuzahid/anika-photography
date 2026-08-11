/* =========================================================================
   ANIKA PHOTOGRAPHY — static site generator
   Emits plain, editable HTML into the project root (Netlify serves as-is).
   Re-run with:  node build.js   (e.g. after adding images to /images)
   ========================================================================= */
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;

/* ----------------------------- SITE CONFIG ------------------------------ */
const SITE = {
  brand: 'Anika',
  brandFull: 'Anika Photography',
  // ↓↓↓ PLACEHOLDERS — replace with Anika's real details ↓↓↓
  email: 'hello@anikaphotography.com',
  phone: '',                       // optional, e.g. '+1 (000) 000-0000'
  instagram: 'anika.photography',
  location: 'Your City · Available for travel',
  bookingYear: '2026',
  heroImg: 'images/portraits/ayesha-cdn-01.jpg',   // swap to Anika's self-portrait when supplied
  aboutImg: 'images/seniors/senior-03.jpg',        // swap to Anika's self-portrait when supplied
};

/* Gallery categories (order = nav + galleries index). folder = /images/<folder> */
const CATS = [
  { slug:'maternity',      title:'Maternity',        folder:'maternity', tag:'Maternity',
    blurb:'The quiet weeks before everything changes — soft light, real anticipation.', cover:'maternity-01.jpg' },
  { slug:'couples',        title:'Couples',          folder:'couples',   tag:'Couples',
    blurb:'Two people, one golden hour, and not a stiff pose in sight.', cover:'couples-02.jpg' },
  { slug:'family',         title:'Families & Groups',folder:'family',    tag:'Family',
    blurb:'Everyone you love in a single frame — the years you will want back.', cover:'family-01.jpg' },
  { slug:'seniors',        title:'Graduate Seniors', folder:'seniors',   tag:'Seniors',
    blurb:'The last chapter of campus, made to look the way it felt.', cover:'senior-01.jpg' },
  { slug:'campus-events',  title:'Campus Events',    folder:'campus',    tag:'Events',
    blurb:'Ceremonies, dinners and the nights the whole department showed up.', cover:'campus-01.jpg' },
  { slug:'portraits',      title:'Portraits',        folder:'portraits', tag:'Portraits',
    blurb:'One face, given its full and undivided attention.', cover:'portrait-01.jpg' },
];

/* Bridal has no source images yet — shown as a "now booking" card that routes to contact. */
const BRIDAL = { title:'Bridals', blurb:'Now booking a limited number of bridal + wedding stories.', href:'contact.html' };

/* ------------------------------ HELPERS --------------------------------- */
const imgs = folder => fs.existsSync(path.join(ROOT,'images',folder))
  ? fs.readdirSync(path.join(ROOT,'images',folder)).filter(f=>/\.(jpe?g|png|webp)$/i.test(f)).sort()
  : [];
const catCount = c => imgs(c.folder).length;

const geo = (cls='geo') => `
<div class="${cls}" aria-hidden="true">
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid meet">
    <circle cx="300" cy="350" r="150"/><rect x="194" y="244" width="212" height="212" transform="rotate(45 300 350)"/>
    <circle cx="600" cy="350" r="210"/><rect x="451" y="201" width="298" height="298" transform="rotate(45 600 350)"/>
    <circle cx="900" cy="350" r="150"/><rect x="794" y="244" width="212" height="212" transform="rotate(45 900 350)"/>
    <path d="M120 350 L1080 350"/><path d="M600 60 L600 640"/>
  </svg>
</div>`;

const head = (title, desc) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%232E2A26'/%3E%3Ctext x='16' y='23' font-family='Georgia,serif' font-size='20' fill='%23C1694F' text-anchor='middle'%3EA%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Karla:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/styles.css">
</head>
<body>`;

const nav = (active, onDark=false) => {
  const links = [['index.html','Home'],['galleries.html','Galleries'],['about.html','About'],['contact.html','Contact']];
  return `
<header class="nav${onDark?' nav--on-dark':''}" id="nav">
  <a class="nav__brand" href="index.html">${SITE.brand}<small>Photography</small></a>
  <nav class="nav__links" id="navLinks">
    ${links.map(([h,l])=>`<a href="${h}"${active===h?' class="active"':''}>${l}</a>`).join('\n    ')}
    <a class="btn btn--accent nav__cta" href="contact.html">Book a Session</a>
  </nav>
  <button class="nav__toggle" id="navToggle" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
</header>`;
};

const footer = () => `
<footer class="foot">
  <div class="wrap">
    <div class="foot__grid">
      <div>
        <div class="foot__brand">${SITE.brand}<span class="mark">.</span></div>
        <p style="max-width:34ch;margin-top:1rem;color:rgba(247,243,238,.7)">Warm, editorial photography for maternity, families, seniors, couples &amp; the moments in between.</p>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>
          <li><a href="galleries.html">Galleries</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="contact.html">Book a Session</a></li>
          ${CATS.slice(0,3).map(c=>`<li><a href="${c.slug}.html">${c.title}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div>
        <h4>Connect</h4>
        <ul>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li><a href="https://instagram.com/${SITE.instagram}" target="_blank" rel="noopener">Instagram &#8599;</a></li>
          <li><span style="color:rgba(247,243,238,.7)">${SITE.location}</span></li>
        </ul>
      </div>
    </div>
    <div class="foot__bottom">
      <span>© ${new Date().getFullYear()} ${SITE.brandFull}</span>
      <span>Booking ${SITE.bookingYear} sessions</span>
    </div>
  </div>
</footer>
<div class="lb" id="lightbox" aria-hidden="true">
  <button class="lb__close" id="lbClose" aria-label="Close">&times;</button>
  <button class="lb__nav prev" id="lbPrev" aria-label="Previous">&#8249;</button>
  <img id="lbImg" alt="">
  <button class="lb__nav next" id="lbNext" aria-label="Next">&#8250;</button>
  <div class="lb__count" id="lbCount"></div>
</div>
<script src="js/main.js"></script>
</body>
</html>`;

/* ------------------------------- PAGES ---------------------------------- */

function pageIndex(){
  const stmts = [
    { h:'Photographs that feel like the moment — <em>not</em> a pose.', tags:['Maternity','Family'], img:'images/maternity/maternity-01.jpg' },
    { h:'Made in natural light, finished with intention.', tags:['Seniors','Portraits'], img:'images/seniors/senior-01.jpg', rev:true },
    { h:'The picture you will still love in <em>twenty</em> years.', tags:['Weddings','Couples'], img:'images/couples/couples-01.jpg' },
  ];
  const recent = [
    ['01','Golden-hour Maternity','Maternity','maternity.html'],
    ['02','Lexi &amp; Peyton','Couple Session','couples.html'],
    ['03','Graduate Senior Portraits','Seniors','seniors.html'],
  ];
  return head(`${SITE.brandFull} — Warm, Editorial Portrait & Event Photography`,
    'Anika Photography — warm, editorial photography for maternity, families, graduate seniors, couples, portraits and campus events.')
  + nav('index.html', true)
  + `
<main>
  <section class="hero">
    <div class="hero__media"><img src="${SITE.heroImg}" alt="Anika Photography portrait"></div>
    <div class="corners">
      <div class="corner corner--tl"><span class="label">Maternity · Family · Bridal</span></div>
      <div class="corner corner--tr"><span class="label">Seniors · Couples · Campus</span></div>
      <div class="corner corner--bl"><span class="label">Every frame, a memory kept.</span></div>
      <div class="corner corner--br"><span class="label">Booking ${SITE.bookingYear} sessions</span></div>
    </div>
    <div class="hero__inner">
      <h1 class="hero__name">Anika</h1>
      <p class="hero__tag">Warm, editorial photography — for the people and moments you never want to forget.</p>
      <div class="hero__actions">
        <a class="btn btn--light" href="galleries.html">View Galleries <span class="arrow">&rarr;</span></a>
        <a class="btn btn--accent" href="contact.html">Book a Session</a>
      </div>
    </div>
    <div class="scroll-cue"><span>Scroll</span><span class="bar"></span></div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="reveal" style="max-width:70ch">
        <span class="label label--accent">Anika Photography</span>
        <p class="lede" style="margin-top:1.2rem;max-width:26ch">A photographer for life's real, unrepeatable moments — told in warm, timeless frames.</p>
      </div>
    </div>
  </section>

  ${stmts.map((s,i)=>`
  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="statement${s.rev?' statement--rev':''}">
        <div class="statement__lead reveal">
          <h2 class="display">${s.h}</h2>
          <div class="statement__tags">${s.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
        </div>
        <div class="statement__media reveal" data-d="1"><div class="frame"><img src="${s.img}" alt="${s.tags.join(' ')} photography"></div></div>
      </div>
    </div>
  </section>`).join('')}

  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="reveal" style="display:flex;justify-content:space-between;align-items:flex-end;gap:2rem;flex-wrap:wrap;margin-bottom:2.5rem">
        <div><span class="label">What I photograph</span><h2 class="display" style="font-size:clamp(2rem,5vw,4rem);margin-top:.6rem">Six ways to remember it.</h2></div>
        <a class="tlink" href="galleries.html">All galleries &rarr;</a>
      </div>
      <div class="cats">
        ${CATS.map((c,i)=>`
        <a class="cat reveal" data-d="${(i%3)}" href="${c.slug}.html">
          <img src="images/${c.folder}/${c.cover}" alt="${c.title}">
          <div class="cat__go">&rarr;</div>
          <div class="cat__meta">
            <div class="idx">0${i+1}</div>
            <h3>${c.title}</h3>
            <span class="count">${catCount(c)} frames &middot; View gallery</span>
          </div>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="reveal" style="margin-bottom:2rem"><span class="label label--accent">Kind words</span><h2 class="display" style="font-size:clamp(2rem,5vw,4rem);margin-top:.5rem">What clients say.</h2></div>
      <div class="quotes">
        <div class="quote reveal"><div class="stars">★★★★★</div><p>“She made us forget the camera was even there. The photos feel like the actual day — warm, easy, us.”</p><div class="who">Maternity client</div></div>
        <div class="quote reveal" data-d="1"><div class="stars">★★★★★</div><p>“My senior photos still get comments a year later. Nobody else captured light like this.”</p><div class="who">Graduate senior</div></div>
        <div class="quote reveal" data-d="2"><div class="stars">★★★★★</div><p>“Booked her for a campus event and got gallery-worthy frames of a room full of people. Unreal.”</p><div class="who">Event organiser</div></div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="reveal" style="margin-bottom:1rem"><span class="label">From the studio</span><h2 class="display" style="font-size:clamp(2rem,5vw,4rem);margin-top:.5rem">Recent sessions.</h2></div>
      <div class="rows reveal">
        ${recent.map(([n,t,m,h])=>`
        <a class="row" href="${h}"><span class="num">${n}</span><span class="rtitle">${t}</span><span class="rmeta">${m} &rarr;</span></a>`).join('')}
      </div>
    </div>
  </section>

  <section class="cta section">
    ${geo('cta__geo')}
    <div class="wrap" style="position:relative;z-index:2">
      <span class="label">Now booking ${SITE.bookingYear}</span>
      <h2 style="margin-top:1rem">Let's make something <em>worth keeping.</em></h2>
      <div class="cta__row">
        <p style="max-width:40ch;color:rgba(247,243,238,.78)">A limited number of sessions each season, so every story gets the attention it deserves. Tell me what you're planning.</p>
        <a class="btn btn--light" href="contact.html">Start your inquiry <span class="arrow">&rarr;</span></a>
      </div>
    </div>
  </section>
</main>`
  + footer();
}

function pageGalleries(){
  return head(`Galleries — ${SITE.brandFull}`, 'Browse photography galleries: maternity, couples, families, graduate seniors, campus events and portraits.')
  + nav('galleries.html')
  + `
<main>
  <section class="pagehead">
    ${geo()}
    <div class="corners">
      <div class="corner corner--tl"><span class="label">Selected work</span></div>
      <div class="corner corner--tr"><span class="label" style="text-align:right;display:block">A collection of moments</span></div>
      <div class="corner corner--bl"><span class="label">Image first, always</span></div>
      <div class="corner corner--br"><span class="label" style="text-align:right;display:block">${CATS.reduce((n,c)=>n+catCount(c),0)}+ frames</span></div>
    </div>
    <div>
      <h1 class="pagehead__title display">Galleries</h1>
      <p class="pagehead__sub">Every session, sorted by the story it tells. Tap any collection to step inside.</p>
    </div>
  </section>

  <section class="section" style="padding-top:0" id="collections">
    <div class="wrap">
      <div class="cats">
        ${CATS.map((c,i)=>`
        <a class="cat reveal" data-d="${(i%3)}" href="${c.slug}.html">
          <img src="images/${c.folder}/${c.cover}" alt="${c.title}">
          <div class="cat__go">&rarr;</div>
          <div class="cat__meta"><div class="idx">0${i+1}</div><h3>${c.title}</h3><span class="count">${catCount(c)} frames &middot; ${c.blurb.split('—')[0].trim()}</span></div>
        </a>`).join('')}
        <a class="cat reveal" data-d="0" href="${BRIDAL.href}" style="display:grid;place-items:center;background:var(--ink);text-align:center;padding:2rem">
          <div style="color:var(--cream)">
            <div class="idx" style="color:var(--taupe);font-size:.7rem;letter-spacing:.2em">07</div>
            <h3 style="font-family:var(--serif);font-weight:500;font-size:1.8rem;margin:.4rem 0">${BRIDAL.title}</h3>
            <p style="color:rgba(247,243,238,.72);font-size:.9rem;max-width:24ch;margin:0 auto 1.2rem">${BRIDAL.blurb}</p>
            <span class="btn btn--light" style="pointer-events:none">Inquire &rarr;</span>
          </div>
        </a>
      </div>
    </div>
  </section>
</main>`
  + footer();
}

function pageCategory(c){
  const files = imgs(c.folder);
  const shots = files.map((f,i)=>`
      <figure class="shot reveal" data-d="${i%3}"><img src="images/${c.folder}/${f}" alt="${c.title} photography ${i+1}" loading="lazy"></figure>`).join('');
  return head(`${c.title} — ${SITE.brandFull}`, `${c.title} photography by Anika. ${c.blurb}`)
  + nav('galleries.html')
  + `
<main>
  <section class="pagehead" style="min-height:52svh">
    ${geo()}
    <div class="corners">
      <div class="corner corner--tl"><span class="label">${c.tag}</span></div>
      <div class="corner corner--tr"><span class="label" style="text-align:right;display:block">${files.length} frames</span></div>
    </div>
    <div>
      <h1 class="pagehead__title display">${c.title}</h1>
      <p class="pagehead__sub">${c.blurb}</p>
    </div>
  </section>

  <section class="section" style="padding-top:0" id="gallery">
    <div class="wrap">
      ${files.length ? `<div class="gallery">${shots}\n      </div>` :
        `<p style="text-align:center;color:var(--taupe-deep)">This gallery is being curated. <a class="tlink" href="contact.html">Inquire about a session &rarr;</a></p>`}
    </div>
  </section>

  <section class="cta section">
    ${geo('cta__geo')}
    <div class="wrap" style="position:relative;z-index:2">
      <span class="label">Love these?</span>
      <h2 style="margin-top:1rem">Let's plan your <em>${c.title.toLowerCase()}</em> session.</h2>
      <div class="cta__row">
        <p style="max-width:40ch;color:rgba(247,243,238,.78)">Sessions book up by season — reach out and let's find your light.</p>
        <a class="btn btn--light" href="contact.html">Start your inquiry <span class="arrow">&rarr;</span></a>
      </div>
    </div>
  </section>
</main>`
  + footer();
}

function pageAbout(){
  return head(`About — ${SITE.brandFull}`, 'Meet Anika — a warm, editorial photographer for maternity, family, seniors, couples and campus life.')
  + nav('about.html')
  + `
<main>
  <section class="pagehead" style="min-height:46svh">
    ${geo()}
    <div><h1 class="pagehead__title display">About</h1><p class="pagehead__sub">Behind the camera.</p></div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="split">
        <div class="about__portrait reveal"><img src="${SITE.aboutImg}" alt="Anika, photographer"></div>
        <div class="reveal" data-d="1">
          <span class="label label--accent">Hello, I'm Anika</span>
          <p class="lede" style="margin:1.2rem 0">I make photographs that feel like the moment, not a performance of it.</p>
          <div class="prose">
            <p>I'm a portrait and event photographer working in warm, natural light. My work lives where editorial polish meets real feeling — the laugh between the posed shots, the hand on the bump, the walk across the stage.</p>
            <p>Over the years I've photographed maternity and family sessions, graduate seniors, couples, portraits and the campus events that bring whole communities together. However different those days look, the goal is the same: images you'll still reach for in twenty years.</p>
            <p>If that sounds like what you're after, I'd love to hear what you're planning.</p>
          </div>
          <a class="btn btn--solid" href="contact.html" style="margin-top:1.8rem">Book a session <span class="arrow">&rarr;</span></a>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="facts reveal">
        <div class="fact"><div class="n">6<em>+</em></div><div class="l">Session types</div></div>
        <div class="fact"><div class="n">${CATS.reduce((n,c)=>n+catCount(c),0)}<em>+</em></div><div class="l">Frames on show</div></div>
        <div class="fact"><div class="n">100<em>%</em></div><div class="l">Natural light</div></div>
        <div class="fact"><div class="n">${SITE.bookingYear}</div><div class="l">Now booking</div></div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="reveal" style="margin-bottom:1rem"><span class="label">How it works</span><h2 class="display" style="font-size:clamp(2rem,5vw,4rem);margin-top:.5rem">A simple, unhurried process.</h2></div>
      <div class="rows reveal">
        <div class="row"><span class="num">01</span><span class="rtitle">Inquire</span><span class="rmeta">Tell me the story</span></div>
        <div class="row"><span class="num">02</span><span class="rtitle">Plan &amp; prep</span><span class="rmeta">Location, light, styling</span></div>
        <div class="row"><span class="num">03</span><span class="rtitle">The session</span><span class="rmeta">Relaxed, guided, fun</span></div>
        <div class="row"><span class="num">04</span><span class="rtitle">Your gallery</span><span class="rmeta">Hand-edited, delivered</span></div>
      </div>
    </div>
  </section>

  <section class="cta section">
    ${geo('cta__geo')}
    <div class="wrap" style="position:relative;z-index:2">
      <span class="label">Now booking ${SITE.bookingYear}</span>
      <h2 style="margin-top:1rem">Let's make something <em>worth keeping.</em></h2>
      <div class="cta__row">
        <p style="max-width:40ch;color:rgba(247,243,238,.78)">Reach out with your dates and what you have in mind.</p>
        <a class="btn btn--light" href="contact.html">Start your inquiry <span class="arrow">&rarr;</span></a>
      </div>
    </div>
  </section>
</main>`
  + footer();
}

function pageContact(){
  const opts = [...CATS.map(c=>c.title), BRIDAL.title, 'Something else'];
  return head(`Contact — ${SITE.brandFull}`, 'Book a photography session with Anika — maternity, family, seniors, couples, portraits and events.')
  + nav('contact.html')
  + `
<main>
  <section class="pagehead" style="min-height:44svh">
    ${geo()}
    <div><h1 class="pagehead__title display">Let's talk</h1><p class="pagehead__sub">Tell me what you're planning — I read every message.</p></div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="split" style="align-items:start">
        <div class="reveal">
          <span class="label label--accent">Inquire</span>
          <h2 class="display" style="font-size:clamp(1.8rem,4vw,3rem);margin:.8rem 0 1.6rem">Book a session</h2>
          <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="#thanks" id="contactForm">
            <input type="hidden" name="form-name" value="contact">
            <p style="display:none"><label>Don't fill this out: <input name="bot-field"></label></p>
            <div class="field"><label for="name">Name</label><input id="name" name="name" required></div>
            <div class="field"><label for="email">Email</label><input id="email" type="email" name="email" required></div>
            <div class="field"><label for="type">Session type</label>
              <select id="type" name="session-type">${opts.map(o=>`<option>${o}</option>`).join('')}</select></div>
            <div class="field"><label for="date">Approx. date</label><input id="date" name="date" placeholder="e.g. Spring ${SITE.bookingYear}"></div>
            <div class="field"><label for="msg">Tell me about it</label><textarea id="msg" name="message" placeholder="Who's it for, the vibe you're after, any location ideas..."></textarea></div>
            <button class="btn btn--solid" type="submit" style="width:100%;justify-content:center">Send inquiry <span class="arrow">&rarr;</span></button>
            <p id="formNote" style="font-size:.8rem;color:var(--taupe-deep);margin-top:1rem">Form submissions arrive in your Netlify dashboard once deployed.</p>
          </form>
        </div>
        <div class="reveal" data-d="1">
          <ul class="contact-list">
            <li><div class="k">Email</div><a class="v tlink" href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li><div class="k">Instagram</div><a class="v tlink" href="https://instagram.com/${SITE.instagram}" target="_blank" rel="noopener">@${SITE.instagram}</a></li>
            ${SITE.phone?`<li><div class="k">Phone</div><a class="v tlink" href="tel:${SITE.phone.replace(/[^+\d]/g,'')}">${SITE.phone}</a></li>`:''}
            <li><div class="k">Based in</div><div class="v">${SITE.location}</div></li>
            <li><div class="k">Availability</div><div class="v">Booking ${SITE.bookingYear} sessions</div></li>
          </ul>
          <div style="margin-top:2.5rem;border-top:1px solid var(--line);padding-top:1.5rem">
            <span class="label">What to expect</span>
            <p class="prose" style="margin-top:1rem;color:var(--ink-soft)">I reply to inquiries within a couple of days with availability, packages and next steps. Sessions are relaxed and fully guided — no experience in front of the camera needed.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>`
  + footer();
}

/* ------------------------------- WRITE ---------------------------------- */
const out = {};
out['index.html']     = pageIndex();
out['galleries.html'] = pageGalleries();
out['about.html']     = pageAbout();
out['contact.html']   = pageContact();
CATS.forEach(c => { out[`${c.slug}.html`] = pageCategory(c); });

let total = 0;
for (const [file, html] of Object.entries(out)) {
  fs.writeFileSync(path.join(ROOT, file), html);
  total++;
  console.log(`  wrote ${file.padEnd(20)} ${(html.length/1024).toFixed(1)}KB`);
}
console.log(`\n✓ built ${total} pages · ${CATS.reduce((n,c)=>n+catCount(c),0)} images across ${CATS.length} galleries`);
