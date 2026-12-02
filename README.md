# Malena Long | Pre-Med Coaching & MCAT Mentoring

A responsive, single-page website for **Malena Long's pre-med coaching and mentoring services**. Built with semantic HTML, CSS, and vanilla JavaScript — no frameworks, no build step.

## About

Malena Long is a current MD student offering affordable one-on-one coaching for students on the path to medical school. Highlights featured on the site:

- Accepted to two U.S. MD programs; interviewed at four
- 504 MCAT (84th percentile CARS)
- 3.975 undergraduate GPA in Biology

## Site Sections

| Section | Contents |
|---|---|
| **Home** | Hero with calls to action |
| **About** | Bio, headshot, and "Why Work With Me?" highlights |
| **Services** | Premed Mentoring, Application Coaching, Interview Preparation, MCAT Study Coaching |
| **Who I Can Help** | High school students through medical school applicants |
| **Pricing** | Individual sessions at $20–30/hour, virtual via Zoom or Google Meet |
| **FAQ** | Accordion of common questions |
| **Contact** | Session request form |

## Features

- Responsive, mobile-first layout with a collapsible mobile nav
- Sticky header with active-section highlighting while scrolling
- Smooth scrolling with sticky-header offset
- Scroll-triggered reveal animations
- Single-open FAQ accordion with accessible `aria-expanded` states
- Client-side form validation, with submissions delivered by email through [Web3Forms](https://web3forms.com/)

## Project Structure

```
preMedCoachingProd/
├── index.html              # Single-page site markup
├── css/
│   └── styles.css          # All styles (navy/teal palette, Inter font)
├── js/
│   ├── faqAccordion.js     # Pure logic: which FAQ item is open
│   ├── navHighlight.js     # Pure logic: which nav link is active
│   ├── formValidation.js   # Pure logic: contact form validation
│   └── script.js           # DOM wiring that uses the modules above
└── images/
    ├── malena-headshot.jpg
    └── medical-icon.png    # Favicon
```

The logic modules use a UMD-style wrapper, so they work as browser globals (`window.FaqAccordion`, etc.) and can also be `require`d in Node for unit testing.

## Running Locally

No build tools are required. Either open `index.html` directly in a browser, or serve the folder:

```bash
npx serve .
# or
python -m http.server 8000
```

## Contact Form

The form posts to `https://api.web3forms.com/submit` using the access key in a hidden field in `index.html`. Web3Forms access keys are meant to be public; submissions are emailed to the address registered with that key. To send submissions to a different inbox, generate a new key at web3forms.com and replace the `access_key` value.

## Deployment

The site is fully static and can be hosted on any static host, such as GitHub Pages, Netlify, or Vercel. For GitHub Pages: **Settings → Pages → Deploy from branch → `main` / root**.

## License

© Malena Long Pre-Med Coaching. All rights reserved.
