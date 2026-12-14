# VD Designs — Lab Task 2

**Student:** Panem Vijaya Durga  
**ID:** N230832  
**Startup:** VD Designs  
**Tagline:** *Designing Visions. Defining Brands.*

## Brand plan
VD Designs is an independent graphic design studio concept offering brand identity, event posters and campaigns, social media creatives, print and editorial design, photo/video editing, and digital/presentation design. Its intended customers include student organisations, event teams, creators and growing local businesses.

## Logo identity
The website uses the original VD Designs logo supplied by the student (`images/vd-designs-logo.png`). The existing monogram and wordmark are retained as the studio's visual signature.

## Colour palette
| Role | Colour | Hex |
|---|---|---|
| Primary background | Studio Black | `#08090B` |
| Secondary surface | Charcoal | `#101114` |
| Raised surface | Graphite | `#151619` |
| Primary accent | Champagne Gold | `#D9BD8C` |
| Deep accent | Antique Bronze | `#B8945D` |
| Main text | Warm Ivory | `#F3EEE5` |
| Muted text | Soft Ash | `#A8A39A` |

## Typography
- **Headings:** Manrope — confident, modern and clean.
- **Editorial emphasis:** Playfair Display — adds a refined, expressive contrast.
- **Body/UI:** DM Sans — readable and contemporary.

## Website structure
Header/navigation → Hero and tagline → Studio story → Services → Seven-project portfolio → Design process → Pricing packages → Enquiry form → Footer.

## Portfolio
The portfolio uses only the actual poster and logo images supplied by the student in this conversation. No stock mockups, AI-generated portfolio previews, or invented project artwork are used.

1. Hackathons — Teckzite Hackathons event poster.
2. Aura Clicks — photography and videography promotion.
3. Tarang — performing arts cultural meet poster.
4. Registration Campaign — Teckzite registration closing poster.
5. Mega Expo Brochure — Mega Expo 25 brochure artwork.
6. DevFest — DevFest event poster.
7. Core Team — E-Crush core team announcement.
8. Anniversary Week — E-Crush anniversary campaign.
9. Prompt & Paint — creative competition poster.
10. Shivaji Jayanti — commemorative poster.
11. Celebration of Joy — National Service Scheme event poster.
12. Food Stall Bidding — Teckzite event poster.

The original VD Designs logo supplied by the student is used in the header and footer as `images/vd-designs-logo.png`. A Valedictory poster was not present among the supplied artwork, so it is intentionally not shown as a portfolio project.

## Pricing
The website displays four indicative INR starting packages: Single Creative (₹499), Creative Pack (₹1,499), Brand Starter (₹2,999), and Custom Project (quote after discussion). These are proposed student-studio rates, not fixed quotations. Final pricing depends on scope, complexity, timeline and revisions.

## Technologies
HTML5, CSS3, beginner-level JavaScript, Google Fonts, Git and GitHub Pages.

## Folder structure
```text
N230832-VD-Designs/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── vd-designs-logo.png
│   ├── favicon.svg
│   └── (seven portfolio images)
└── README.md
```

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` using Live Server.
4. Google Fonts need an internet connection; all project images and code are local.

## Lab Task 2 checklist
- [x] Unique brand name, original supplied logo and consistent colour palette.
- [x] Single-page website with internal navigation and semantic sections.
- [x] Six services and twelve portfolio items.
- [x] Styled image cards, enquiry form and pricing table.
- [x] Responsive layout using CSS Grid, Flexbox and media queries.
- [x] CSS and JavaScript in separate files.
- [x] JavaScript click interaction, DOM text update and enquiry confirmation using `preventDefault()`.
- [ ] Create a public GitHub repository named `N230832-labtask2` (or faculty-approved format).
- [ ] Make at least six meaningful commits.
- [ ] Add desktop and mobile screenshots to this README.
- [ ] Publish with GitHub Pages from the `main` branch and add the live URL below.

### Screenshots
Add `screenshots/desktop.png` and `screenshots/mobile.png` after testing.

### Live website
Add your GitHub Pages URL here.

## Viva notes
- `index.html` contains the semantic sections, navigation, portfolio cards, pricing and labelled enquiry form.
- `css/style.css` contains the studio palette, typography, Flexbox/Grid layouts, hover states and responsive media queries.
- `js/script.js` uses `getElementById`, `addEventListener`, `textContent`, `preventDefault()` and simple functions/events.
- The enquiry form only displays a confirmation message. It does not send or store personal information.
