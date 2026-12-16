# Visual rules

Look up exact values and component behavior in the CSS.

## Color and interaction

Start with the dark theme. Reserve light backgrounds for print, press pages and
occasional emails. On light pages, use paper for cards and rose-black for
headings. Avoid pure white and pure black.

| Element                                | Treatment                                                                                              |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Primary action                         | One pink button per screen. Give buttons soft rectangular corners. Reserve pills for badges and chips. |
| Links in prose                         | Pink with an underline. Pink and body grey have similar luminance.                                     |
| Selection                              | Invert pressed chips, checked boxes and the current navigation link to `--fg1`.                        |
| Errors                                 | Use `--danger` with text and an icon. Reserve that color for status.                                   |
| Supporting icons, structure and status | Use mint. Keep pink as the sole accent for actions, links and headline emphasis.                       |

Use native inputs inside labels for toggles, checkboxes and radio buttons. Keep
focus rings visible. Only links and buttons get hover styles, and both stay
still on hover. Use `--ease-spring` for presses and toggles and `.nt-reveal` for
entrances. Avoid parallax and looping animation.

Only navigation can stick to the screen. Leave out sticky calls to action, chat
bubbles and cookie banners.

## Artwork and type

- Use flat, two-color geometric artwork. Ask for real assets if you need them.
  Avoid stock photos, generated images and hand-drawn textures.
- The only gradient allowed is a single radial halo behind a hero lockup for
  lighting.
- Use Lucide SVG icons with rounded caps and a 1.75px stroke. Size them at 20px
  in navigation and buttons, 24px in features and 16px in inputs. Keep emoji and
  icon fonts out of the interface.
- Use existing logo artwork; never redraw it. Follow README for asset selection
  and regeneration. Reserve `--font-wordmark` for the lockup, never headings.
  Keep body type small. Set running text in `--font-body` and labels and buttons
  in `--font-accent`; both are JetBrains Mono, so never add a second monospace.
- Emphasize one word per headline with `<em>`; preserve the supplied drawn
  italic.

## Layout

- Give cards a full border. Avoid colored stripes down one side. Keep corner
  radii consistent within each component.
- Keep body copy in one column of at most about 68 characters (`.nt-measure`).
  Use two or three columns for card grids, one on mobile, never four. Leave
  generous space between blocks.
- Align the header, every section, and the footer to one container: `--page-max`
  wide with a `--gutter` each side.
- For long documents, wrap the Markdown output in `.nt-prose` from `prose.css`.
  Set density on the container with the body tokens on screen and about 9.5pt on
  paper.

## Markdown in documents

| To get              | Write                                                                                         |
| ------------------- | --------------------------------------------------------------------------------------------- |
| Pink title emphasis | One `*word*` in the H1. H2s and bullet markers are already pink. Leave H2s unstyled.          |
| Introduction        | A paragraph immediately after the H1.                                                         |
| Stat cards          | Two to six bullets, each starting with a bold figure followed by a backslash (`**figure**\`). |
| Attribution         | An italic last line inside a quote.                                                           |
| Caption             | An italic line below an image in its own paragraph.                                           |

## Locked surfaces

Never substitute a Google Fonts import, including in mocks. It sends a referrer
to a third party and violates a self-only CSP.

When a surface cannot load local fonts, choose the degradation explicitly.
Inline a supported face as a data URI when the surface warrants the bytes;
always inline the wordmark subset when using live wordmark text. Otherwise use
the fallback stacks from `vars.css` knowingly. Email clients and artifact hosts
may reject font loading even when a page works locally.

A self-only CSP requires assets served from the consumer's origin or embedded as
data, not a CDN.
