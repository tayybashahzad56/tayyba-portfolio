# Tayyba Shahzad: Full-Stack Developer Portfolio
Static site (HTML, CSS, JavaScript). No build step.

## Run locally
```powershell
cd portfolio
python -m http.server 8000   # then open http://localhost:8000
```
## Deploy
Push to GitHub, import the repo in Vercel or Netlify (no build command, output dir `.`).

## Structure
- `index.html`, `skills.html`, `projects.html`, `roadmap.html`, `journal.html`, `contact.html`: the 12 modules spread over 6 pages. `404.html`: not-found page.
- `js/data.js`: edit projects, skills, roadmap, journal here (no HTML changes needed).
- `js/main.js`: rendering, filter, nav, validation. `css/style.css`: styles.
- `assets/files/`: resume PDF. `assets/img/`: screenshots.

## Before submitting (search for `TODO`)
Replace email, GitHub and LinkedIn links, fill the case studies, add screenshots, write 3 real journal entries, confirm course names and dates, and keep resume and site consistent.

## Credits and disclosure
Font: Inter (OFL).

## Documents
See the `docs/` folder (fillable PDFs): proposal, requirements, design plan, testing report, AI disclosure and reflection.

## Contact form
Set `FORM_ENDPOINT` in `js/data.js` to your Formspree form URL. While it is empty the form runs in honest demo mode.

## Deploy (Vercel)
Static site, no build step. Framework preset: Other. Output directory: `.`

## AI assistance disclosure
I used Claude (an AI assistant by Anthropic) during this project. It helped generate the starting structure, styling and JavaScript of this website and the documents in docs/, it drafted some text, and it helped me when I got stuck, for example with React Native setup, Git and GitHub errors and deployment. I read, tested and edited the result and I can explain it. See docs/05-ai-disclosure-and-reflection.pdf for the full statement.
