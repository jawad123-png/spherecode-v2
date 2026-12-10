# Image credits

## Stock photography

All photographs below are from Unsplash and used under the
[Unsplash License](https://unsplash.com/license), which permits free
commercial use without attribution. Attribution is given anyway, as courtesy
and so the source of every asset is traceable.

Photographs are used for industry context only. There are deliberately no
stock photographs of people presented as our staff, and no photograph
showing another company's branding — an earlier pick was swapped out for
exactly that reason.

| File | Subject | Photographer | Source |
| --- | --- | --- | --- |
| `public/images/ecommerce.jpg` | Cardboard parcels with blue tape | Rohit Choudhari | https://unsplash.com/photos/a-large-pile-of-brown-cardboard-boxes-with-blue-tape-qO2ztAz5g7A |
| `public/images/ecommerce-wide.jpg` | Open cardboard boxes | Luke Heibert | https://unsplash.com/photos/a-lot-of-brown-boxes-that-are-open-gthSas4oYC0 |
| `public/images/property.jpg` | Apartment building at dusk | Tobias Wilden | https://unsplash.com/photos/apartment-building-reflecting-pink-sky-4453DIQWtsQ |
| `public/images/property-wide.jpg` | Key in a door | Dima Solomin | https://unsplash.com/photos/a-close-up-of-a-key-on-a-door-LkoDqb5E3zg |

## Generated

| File | How it was made |
| --- | --- |
| `public/images/og.png` | Rendered from `scripts/og.html` — plain white, wordmark and one line. |
| `public/images/favicon-256.png` | Existing SphereCode mark, carried over unchanged. |

## Photographs still needed

These are placeholders in the markup, clearly marked, and must be replaced
with **real photographs of our own team and office**. Do not substitute stock
people here — the entire purpose of those blocks is to show that real staff
exist, and stock undoes it.

| Where | File to add |
| --- | --- |
| Home → "Who answers your customers" | `public/images/team-1.jpg` … `team-4.jpg` |
| About → "The team" | same four files |
| About → office | `public/images/office.jpg` |

## How the photographs are treated

The two hero images are not shown raw. `.hero-media` lays a deep brand-coloured
gradient underneath and blends the photograph over it on `mix-blend-mode:
luminosity`, so only its light and texture survive and the colour comes from the
palette. The warmth is art direction, not whatever the stock shot was lit like,
and it reads consistently whichever photo a page passes in. Swapping a photo
therefore needs no colour correction — just drop the file in `public/images/`
and change the `img` prop on `<Hero>`.

## Typefaces

| Family | Use | Licence |
| --- | --- | --- |
| Bricolage Grotesque | Display headings, wordmark, large figures | SIL Open Font License 1.1, via Google Fonts |
| Schibsted Grotesk | Body, UI, buttons, forms | SIL Open Font License 1.1, via Google Fonts |
| JetBrains Mono | Eyebrows, labels, the product panel | SIL Open Font License 1.1, via Google Fonts |
