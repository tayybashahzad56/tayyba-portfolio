# Design Plan

## Sitemap
```
Home (index.html): Hero, Skills Deck, About, Career Pathway, Contact call-to-action
Skills (skills.html): Skills, Education
Projects (projects.html): Gallery with filters, Case studies
Roadmap (roadmap.html)
Journal (journal.html)
Resume and Contact (contact.html): Resume, Profiles, Contact form
404.html
```

## Wireframes
TODO: draw your own sketches on paper and add photos in `docs/wireframes/`. Starting layouts:
```
DESKTOP HOME                     MOBILE HOME
[ T.   Home Skills ... [Contact] ]   [ T.      [Menu] ]
[ Hello, I'm        [ photo   ]  ]   [ Hello, I'm    ]
[ TAYYBA SHAHZAD    [ frame   ]  ]   [ TAYYBA SHAHZAD]
[ intro text        [         ]  ]   [ intro, buttons ]
[ buttons ]                          [ photo          ]
[ ---- skills strip ----        ]    [ stats          ]
[ stats x4 ]                         [ deck (swipe)   ]
[ Skills deck: 6 tilted cards   ]    [ about ...      ]
```

## Colour palette
| Role | Colour | Hex |
|---|---|---|
| Background | Off-white | `#FAF8F4` |
| Text | Near black | `#111111` |
| Muted text | Grey | `#5F5F5A` |
| Accent | Orange (from my mascot) | `#F2A33A` |
| Surface | Soft beige | `#F1EEE6` |
| Border | Sand | `#E0DBD0` |

## Typography
Inter (Google Fonts), weights 400 to 700. Headings tight, bold; body 1.05rem with 1.65 line height. Fallback: system sans-serif.

## Responsive approach
Mobile-first layouts using CSS grid and flexbox. One breakpoint at 760 px: menu becomes a dropdown, two-column grids become one column, the skills deck scrolls sideways. Tested at 360, 768 and 1280 px.

## Motion and accessibility
Animations are decorative only and switch off with `prefers-reduced-motion`. Visible focus outline, skip link, labelled form fields, descriptive link text.
