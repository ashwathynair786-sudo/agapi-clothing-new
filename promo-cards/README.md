# The Celebration Edit: promo cards

Postcard-style cards in the homepage colours: dark green `#132519` and gold `#e1bc85`.

Finished cards are in `output/`:
- Women: 1080×1350 and 1080×1920 (Story)
- Men: 1080×1350 and 1080×1920 (Story)

## Changing the template
1. Open `template.html` and edit `CARDS`. Each card takes three photos, with the main (hero) photo first.
   - `fx` sets where the outfit sits across the photo, from 0 (left) to 1 (right). The template uses it to keep the outfit centred in its frame.
   - Photos are only ever trimmed at the sides. The top and bottom of a look are never cut.
2. To change the wording, edit the text in the `.top`, `.head`, `.code` and `.url` elements.
3. Run `node promo-cards/render.js` to re-render all four cards into `output/`.

## Option B: light background, three arches
`template-b.html` is a second design. It has a cream background with green and gold accents.
- **Photos:** Three looks sit in arched frames: a large centre arch, with two side arches overlapping its lower corners.
- **Fonts:** Cinzel for the headline and Tenor Sans for the small text.
- **Output:** Render with `node promo-cards/render.js template-b.html`. The cards are saved as `output/celebration-edit-b_*.png`.

## Option A in Marcellus
Option A also comes in a second font pairing: Marcellus for the headline and Tenor Sans for the small text.
- Render it with `node promo-cards/render.js template.html marcellus`.
- The cards are saved as `output/celebration-edit-marcellus_*.png`.

## Option A in Romana
Option A also comes in Romana, the brand font: Regular, Medium and Bold, supplied by the team.
- Render it with `node promo-cards/render.js template.html romana`.
- The cards are saved as `output/celebration-edit-romana_*.png`.
