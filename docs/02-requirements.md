# Requirements Document

## Modules (12)
Home and Professional Identity (`index.html`), About Me (`index.html`), Career Pathway (`index.html`), Skills and Competencies (`skills.html`), Education and Learning (`skills.html`), Project Gallery (`projects.html`), Project Case Studies (`projects.html`), Career Roadmap (`roadmap.html`), Resume and Professional Profiles (`contact.html`), Learning Journal (`journal.html`), Contact (`contact.html`), Navigation and Site Utilities (all pages, `404.html`).

## Functional requirements
| ID | Requirement | Where it is met |
|---|---|---|
| FR-01 | Show identity and pathway | Home hero |
| FR-02 | Personal background | About section |
| FR-03 | Explain career choice | Career Pathway section |
| FR-04 | Organise skills, current vs learning | Skills page |
| FR-05 | Link skills to evidence | Evidence column on Skills page |
| FR-06 | Education and learning | Education section |
| FR-07 | At least three projects | Project gallery |
| FR-08 | Filter projects, with reset | Filter buttons |
| FR-09 | Cards open case studies | "Read case study" |
| FR-10 | Roadmap with status | Roadmap page |
| FR-11 | Resume download | `assets/files/Tayyba-Shahzad-CV.pdf` |
| FR-12 | Profile links | Resume and Contact page |
| FR-13 | Three journal entries | Journal page |
| FR-14 | Validate contact input | `js/main.js` |
| FR-15 | Truthful contact outcome | Demo form says nothing is sent |
| FR-16 | Responsive navigation | Menu, keyboard and pointer |
| FR-17 | Empty, error, success states | Filter empty message, form errors |
| FR-18 | Public URL | Vercel deployment |

## Non-functional requirements
| ID | Standard | My approach |
|---|---|---|
| NFR-01 | Works at 360, 768, 1280 px | CSS grid, media query at 760 px |
| NFR-02 | Easy to find key info | Persistent menu, hero buttons |
| NFR-03 | Visual consistency | CSS variables, shared components |
| NFR-04 | Accessibility | Semantic HTML, labels, focus outline, skip link, alt text |
| NFR-05 | Performance | No frameworks, small images, record Lighthouse |
| NFR-06 | Two browsers | Edge and Chrome (record versions) |
| NFR-07 | Reliability | Test every link, download, filter and form |
| NFR-08 | Maintainability | Data in `js/data.js`, README |
| NFR-09 | Security | No secrets, external links use `rel="noopener noreferrer"` |
| NFR-10 | Privacy | No address or documents; store passwords not published |
| NFR-11 | Content integrity | Honest levels, credited projects |
| NFR-12 | Extendability | Add content only in `js/data.js` |
| NFR-13 | Deployment quality | HTTPS on Vercel, no placeholders left |
