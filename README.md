# WM Development — demo site

Pitch demo for **WM Development** (Walid Mahfouz Development, Instagram `w.m.development`), a residential developer.
Their current project is **Hosrayel 1107**: sea view apartments in Hosrayel (Jbeil district), starting from $99,000.

Built on the Omega Developers engine (same pages and features), with WM's own design: navy and brushed gold from
their logo, stone paper, Cormorant Garamond headlines. Static site (HTML, CSS, JS, no build step). Deploy the folder
as it is on Vercel.

## Pages (hash routes)
- `#home` — hero with the Hosrayel 1107 render (day and dusk switch) and the starting price, finder, facts,
  three close looks, what we do, projects, short answers, price-list request form
- `#projects` — project rows, saved filter, schematic map of the Jbeil coast with Hosrayel pinned
- `#hosrayel-1107` and three more project pages, each with a gallery and lightbox
- `#plan` — payment planner: the visitor sets a price, a down payment (10 to 50%) and the months (12 to 48),
  sees the split, and sends it on WhatsApp
- `#about`, `#contact`, `#saved`

Arabic (right to left) switch in the header. Every form opens WhatsApp (+961 79 417 800) with the request filled in.

## Edit content
- `assets/js/data.js` — projects, facts, pictures, phone number
- `assets/js/i18n.js` — Arabic text (keys are the exact English text)
- `assets/media/wm/` — pictures (`name.webp` 1280px and `name-sm.webp` 640px)
- `assets/fonts/` — the fonts, served from the site (nothing loads from Google)

## What is real and what is a placeholder
Real, from their Instagram page: the name and logo, Hosrayel 1107, "sea view apartments in Hosrayel starting from
$99,000", their line "your new home with a panoramic sea view", the WhatsApp number 79 417 800, and the pictures.
Village facts (220 m above the sea, 44 km north of Beirut) are from Wikipedia's page on Hosrayel.

To confirm or replace with WM Development:
- **Pictures**: cropped from the small tiles of their Instagram grid and enlarged with an upscaling model, so fine
  detail is soft or redrawn. Replace with the original renders.
- **Logo**: redrawn as an SVG from their profile picture. Use their own file when they send it.
- **The three other projects** (Modern residence, Terracotta residences, Hillside homes): buildings shown on their
  page. The names are descriptions, not their names, and the locations are unknown.
- **Payment terms**: none are published, so the planner only does the visitor's own arithmetic and says so.
- **Unit sizes, bedrooms, floors, delivery date, exact plot**: not on the site because they are not published.
  The map pin is the village centre, not the plot.
- **Arabic company name**: written "وليد محفوظ للتطوير". Confirm how they write it.
- The page is marked `noindex` and the footer says it is a demo. Remove both at launch.
