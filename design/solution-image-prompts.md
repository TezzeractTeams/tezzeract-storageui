# Image prompts for the solution pages

12 renders: one large hero per page, plus six smaller ones shared by the "How ToteDrive helps" rows.

## Style block (paste at the end of every prompt)

> Glossy translucent glass 3D render, deep royal blue (#00378A) to electric blue (#1A5AFF) to cyan
> (#00A9EE), pale ice-blue highlights (#B6E6FA), frosted inner layers, soft studio lighting with a
> rim light, slight three-quarter angle, single centred object group, generous padding, transparent
> background, no text, no letters, no logos, no floor, no cast shadow. Square, 2048 x 2048.

If your tool cannot make transparent backgrounds, ask for a flat #111111 background and remove it
afterwards. Attach one of your current renders as a style reference so the set matches.

## Heroes (one per page)

| Save as | Prompt |
|---|---|
| `hero-send-large-files.webp` | An oversized paper plane carrying a thick folder, with a few file sheets trailing behind it |
| `hero-file-archive.webp` | A neat stack of three archive boxes with the top lid slightly lifted and folder tabs showing |
| `hero-creative-studios.webp` | A cinema camera beside a film clapperboard and a floating stack of photo frames |
| `hero-small-business.webp` | One large shared folder in the middle with three small round user avatars orbiting it |
| `hero-freelancers.webp` | An open laptop with a coffee cup and a single folder floating above the screen |
| `hero-architecture.webp` | Rolled drawings, a hard hat and a simple building model grouped together |

## Row renders (shared)

| Save as | Used for | Prompt |
|---|---|---|
| `row-link.webp` | One link, Deliver by link, Handover by link | Two chunky interlocking chain links |
| `row-access.webp` | You stay in control, Access that keeps up | A padlock with a key turning in it |
| `row-delete.webp` | Delete after delivery, Trim, Clear out | A rounded bin with one file sheet dropping into it |
| `row-folders.webp` | Shared folders, A folder per client | Three layered folders fanned out |
| `row-devices.webp` | Synced devices, Work from anywhere | A laptop, a tablet and a phone standing together |
| `row-meter.webp` | Low rate for quiet files, A bill you can read | A round dial gauge with its needle near the low end |

## Where they go

Put the files in `public/images/solutions/`, then point each `image` in `src/lib/solutions.ts` at them.
