# Testing Report

Fill the **Result** column after you run each test yourself. Do not mark a test Pass unless you did it.

**Tester:** Tayyba Shahzad  |  **Date:** ______  |  **Deployed URL:** ______

## Environment
| Browser | Version | OS |
|---|---|---|
| Microsoft Edge | ____ | Windows |
| Google Chrome | ____ | Windows |

## Functional test cases
| ID | Test | Expected | Result | Notes |
|---|---|---|---|---|
| T01 | Open home page | Name and pathway visible | | |
| T02 | Click "View My Projects" | Opens projects page | | |
| T03 | Click "Download Resume" | Valid PDF downloads | | |
| T04 | Filter by each category | Only matching cards show | | |
| T05 | Select a category with no projects (if any) | "No projects match" message | | |
| T06 | Click Reset filter | All projects return | | |
| T07 | Click "Read case study" | Matching case study opens | | |
| T08 | Open every external link | Correct destination, new tab | | |
| T09 | Submit empty contact form | Field-level errors shown | | |
| T10 | Enter invalid email | Email error shown | | |
| T11 | Submit with errors | Entered text is kept | | |
| T12 | Submit valid form | Says it is a demo, email app opens, no false "sent" | | |
| T13 | Mobile menu open, close, Escape key | Works with mouse and keyboard | | |
| T14 | Active page highlight | Current page underlined | | |
| T15 | Back-to-top button | Appears after scrolling, works | | |
| T16 | Visit a missing page on Vercel | 404 page shows | | |

## Responsive checks
| Width | Horizontal scroll? | Layout OK? | Notes |
|---|---|---|---|
| 360 px | | | |
| 768 px | | | |
| 1280 px | | | |

## Accessibility checks
| Check | Result | Notes |
|---|---|---|
| Keyboard only: reach every control | | |
| Visible focus on every control | | |
| Every image has suitable alt text | | |
| Form fields have labels | | |
| Text contrast is sufficient | | |
| Reduced motion turns animations off | | |
| Lighthouse Accessibility score | | |

## Performance
Run Lighthouse in Chrome DevTools. Record: Performance ____, Accessibility ____, Best Practices ____, SEO ____. Explain any low score and what you changed.

## Remaining limitations
TODO: list problems you found and could not fix.
