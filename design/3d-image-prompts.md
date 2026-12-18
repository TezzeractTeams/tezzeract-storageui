# 3D renders: what the site uses, and what is still a stand-in

Only **6 renders exist** today. Every other page reuses them as stand-ins. This list is what to generate
to replace the stand-ins: **23 page heroes + 10 shared row renders = 33 images** (plus 3 optional).
It replaces the older `solution-image-prompts.md`, which only covered the first six solution pages.

## The 6 real renders (keep these)

| File | Shows | Used for (real) |
|---|---|---|
| `how-it-works/signup.webp` | Glass thumbs-up | "How it works" step 1 |
| `how-it-works/upload.webp` | Folder and files | "How it works" step 2 |
| `how-it-works/pay.webp` | Billing / pay-as-you-go | "How it works" step 3, Pricing and comparison pages |
| `security/shield.webp` | Shield with padlock | Security section |
| `contact/chat.webp` | Chat bubbles | Contact page |
| `contact/at.webp` | "@" symbol | Contact page |

They also appear as **stand-ins** on the solution, product, team and industry pages, on the Company and
Contact pages, and in the cost calculator. Those are the slots below.

## Style block (paste at the end of every prompt)

> Glossy translucent glass 3D render, deep royal blue (#00378A) to electric blue (#1A5AFF) to cyan
> (#00A9EE), pale ice-blue highlights (#B6E6FA), frosted inner layers, soft studio lighting with a
> rim light, slight three-quarter angle, single centred object group, generous padding, transparent
> background, no text, no letters, no logos, no floor, no cast shadow. Square, 2048 x 2048.

Tips: attach one of the 6 real renders as a style reference so the set matches. If your tool cannot make
transparent backgrounds, ask for a flat #111111 background and remove it afterwards. Export WebP with
transparency; 1024 x 1024 is enough on the site.

## A. Page heroes (23): one large render per page

Each hero is the big image under the page headline. On team and industry pages the same image is also
used on the "other teams / industries" panel, so one render covers both.

### Solutions (7), save in `public/images/solutions/`

| Save as | Page | Prompt |
|---|---|---|
| `hero-send-large-files.webp` | Send large files | An oversized paper plane carrying a thick folder, with a few file sheets trailing behind it |
| `hero-file-archive.webp` | File archive | A neat stack of three archive boxes with the top lid slightly lifted and folder tabs showing |
| `hero-creative-studios.webp` | Creative studios | A cinema camera beside a film clapperboard and a floating stack of photo frames |
| `hero-small-business.webp` | Small businesses | One large shared folder in the middle with three small round user avatars orbiting it |
| `hero-freelancers.webp` | Freelancers | An open laptop with a coffee cup and a single folder floating above the screen |
| `hero-architecture.webp` | Architecture & construction | Rolled drawings, a hard hat and a simple building model grouped together |
| `hero-enterprise.webp` | Enterprise | A tall glass tower of stacked storage blocks with a small key badge and a ring of linked user avatars around its base |

### Product (3), save in `public/images/product/`

| Save as | Page | Prompt |
|---|---|---|
| `hero-share-files.webp` | Share files | A folder handing a glowing file across to a second folder, with a small toggle switch between them |
| `hero-collaborate.webp` | Collaborate | Three round avatar badges of different sizes gathered around one shared document with floating comment bubbles |
| `hero-organize.webp` | Organize | A filing cabinet drawer pulled open with colour-tabbed folders and a magnifying glass resting on the front |

### Teams (8), save in `public/images/teams/`

| Save as | Page | Prompt |
|---|---|---|
| `marketing.webp` | Marketing | A megaphone with campaign cards, a play button and a small bar chart floating out of it |
| `creative.webp` | Creative | A drawing tablet with a stylus, overlapping artboard frames and a fan of colour swatches |
| `production.webp` | Production | A film clapperboard, a boom microphone and a stack of footage reels |
| `operations.webp` | Operations | A clipboard with a ticked checklist, a stack of documents and two interlocking gears |
| `sales.webp` | Sales | A presentation slide on a stand with a rising bar chart, and a paper plane leaving it |
| `technology.webp` | Technology | A microchip on a circuit tile, with floating cubes and a code-bracket symbol beside it |
| `it.webp` | Development / IT | A server rack with glowing drive bays, a wrench and a small shield on top |
| `hr.webp` | HR | Three people ID badges fanned out, with a heart and a small calendar page beside them |

### Industries (5), save in `public/images/industries/`

| Save as | Page | Prompt |
|---|---|---|
| `technology.webp` | Technology | A rocket lifting off from a laptop screen, with a cloud and small cubes behind it |
| `media.webp` | Media | A podcast microphone, studio headphones and a folded newspaper with a play button |
| `av-production.webp` | AV and events | A stage lighting truss with spotlights, a speaker stack and a rolling flight case |
| `professional-services.webp` | Professional services | A briefcase, a set of balance scales and a ring-bound ledger |
| `education.webp` | Education | A graduation cap resting on a stack of books, with a tablet leaning against them |

## B. Shared row renders (10), save in `public/images/rows/`

Smaller images that sit beside the three "How ToteDrive helps" rows on solution and product pages. The first
row of each page also appears on the "other solutions" panel. One render serves every row that shares a theme.

| Save as | Prompt | Used for |
|---|---|---|
| `row-link.webp` | Two chunky interlocking chain links | One link for the whole thing; Hand over in one link; Deliver from where the work lives |
| `row-access.webp` | A padlock with a key turning in it | You decide who gets in; Access you can keep track of; One sign-in, clear access |
| `row-bill.webp` | A rolled receipt with a small round dial gauge beside it, needle near the low end | Pay for the delivery, not for the year; A bill nobody has to decode; A bill that matches reality |
| `row-cold.webp` | A closed archive box with a small snowflake crystal resting on the lid | Quiet files, quiet rate; Closed jobs, kept cheaply; Old records cost less |
| `row-search.webp` | A large magnifying glass over a fan of file sheets, one sheet lifted out | Found in a minute, not a weekend; Search that narrows things down |
| `row-shrink.webp` | A rounded bin with one file sheet dropping in, and a few sheets already cleared away | It shrinks when you do; Invoice paid, folder cleared, smaller bill |
| `row-folders.webp` | Three layered folders fanned out | One folder per job; Files that belong to the business; A folder for every client |
| `row-devices.webp` | A laptop, a tablet and a phone standing together | Check a frame from anywhere; Your office is wherever you are; Office and site on the same drawings |
| `row-roles.webp` | Three avatar badges, each with a different small badge (eye, pencil, crown) | Viewer or editor, your choice; A role for each person |
| `row-shared-inbox.webp` | An open inbox tray with a folder sliding in from the side | Shared with me, all in one place; Take access back (as the opposite: a folder sliding out) |

If `row-shared-inbox` has to cover "Take access back" as well, generate a second one: a folder sliding
out of a tray with a small cross (`row-revoke.webp`). That makes 11.

## C. Optional: the three cost-calculator cards

The calculator's "Rarely / Sometimes / Often" cards currently use shield, folder and "@", which don't say
much about how often files are opened. Save in `public/images/calculator/`.

| Save as | Prompt |
|---|---|
| `rarely.webp` | A closed archive box with a snowflake crystal on top |
| `sometimes.webp` | A folder half open with a few file sheets fanned out |
| `often.webp` | A busy stack of files with a small lightning bolt above them |

## Where they go

Renders saved in `public/images/solutions`, `product`, `teams` or `industries` are shown 30% larger than
their box automatically (set in `FloatingImage.tsx`), so keep the same generous padding around the object.
Row renders in `public/images/rows` are not scaled.

Put the files in the folders above and tell me. I'll wire each page to its own hero, point the rows at the
shared renders, and check them in the browser. Pages still on stand-ins until then keep working.
