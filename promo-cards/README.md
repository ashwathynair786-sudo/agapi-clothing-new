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

## Option B: light background with arches
`template-b.html` is a second design: a cream background with green and gold accents, and two looks shown in arched frames.
- Render it with `node promo-cards/render.js template-b.html`.
- The cards are saved as `output/celebration-edit-b_*.png`.
