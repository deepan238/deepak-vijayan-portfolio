# Portfolio Website

Plain HTML, CSS and JavaScript. No build step, no frameworks.
**To run it: unzip and open `index.html` in a browser.**

## Add your content
1. **Images** - replace the placeholder files in `assets/images/` with your own, keeping the exact filenames.
   - `Hero_Abstract.jpg` 1920x1080, `Profile_Photo.jpg` 4:5 portrait, `*_Thumb.jpg` 4:3
   - `*_01/02/03.jpg` are the square showcase images; `*_Gallery_01-03.jpg` are the captioned strip on each project page
   - `Proposal_Project_1_01.jpg` ... `_3_04.jpg` fill the three gallery pages (any aspect ratio; proportions are kept)
   - If a file is missing, a labelled block appears instead and the layout holds.
2. **Text** - search each HTML file for `REPLACE` comments and `[BRACKETED]` text. Everything is plain HTML.
3. **Resume** - overwrite `assets/documents/Resume_ATS.pdf` (currently a blank placeholder).
4. **Name/logo** - replace "Your Name" in the header (`.logo`) and footer of every page.
5. **Colours and font** - edit the variables at the top of `css/style.css`.

## Contact form
No backend is included. In `scripts/main.js`, set `CONFIG.email` to your address: the form then opens the visitor's email app with the message filled in (nothing is sent until they send it). Or set `CONFIG.formEndpoint` to a form service URL (Formspree, Netlify, etc.). Until one is set, the form says setup is needed. Also update the email link in the Contact section of `index.html`.

## Structure
- `index.html` - home (hero, about, projects, resume, contact)
- `projects/*.html` - six project pages (identical template; edit each)
- `projects/galleries/` - three Proposal Design galleries and `_gallery-template.html` to copy for more
- `css/` - `style.css` (base), `projects.css`, `responsive.css`
- `scripts/` - `main.js` (form, fallbacks), `navigation.js`, `animations.js`

## Notes
- Font: Manrope loads from Google Fonts when online and falls back to system fonts offline. To self-host, put font files in `assets/fonts/` and add `@font-face` rules.
- Carousel later: see the note at the top of `css/projects.css`.
- Motion is disabled for visitors who prefer reduced motion.
