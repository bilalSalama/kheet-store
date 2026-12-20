/* English copy for the catalogue. Written for an English-speaking shopper,
   not translated line by line from the Arabic. */

export const shopEn = {
  tagline: 'Simple clothes, made to last',
  about:
    'An Egyptian label making simple clothes from good fabric at a fair price. Every cut is made in small runs, so nothing ends up in a clearance bin.',
  delivery: 'Ships across Egypt',
  returns: 'Returns within 14 days',
  payCod: 'Cash on delivery',
  payTransfer: 'InstaPay or bank transfer',
}

export const categoriesEn = {
  tees: 'T-shirts',
  hoodies: 'Hoodies',
  shirts: 'Shirts',
  pants: 'Trousers',
  accessories: 'Accessories',
}

export const productsEn = {
  'tee-black': {
    name: 'Organic cotton tee — Black',
    summary: '180 gsm organic cotton, regular fit, ribbed collar that keeps its shape.',
    description:
      'An everyday tee in 100% organic cotton at 180 gsm: heavy enough not to go see-through, breathable enough to wear all year. Regular fit, not slim. The ribbed collar is bound and stitched so it still sits flat after a wash.',
    features: ['100% organic cotton', '180 gsm', 'Bound ribbed collar', 'Made in Cairo'],
    specs: { Material: '100% organic cotton', Weight: '180 gsm', Fit: 'Regular', Care: 'Wash at 30° — no bleach' },
  },
  'tee-cream': {
    name: 'Organic cotton tee — Cream',
    summary: 'The same tee in a warm cream, not a stark white.',
    description:
      'The same everyday tee in a warm cream rather than a bright white. It works with black trousers, denim and beige, and the organic cotton breathes in summer and layers under a jacket in winter.',
    features: ['100% organic cotton', 'Warm cream, not white', 'Sizes S to XXL', 'Made in Cairo'],
    specs: { Material: '100% organic cotton', Weight: '180 gsm', Fit: 'Regular', Care: 'Wash at 30°' },
  },
  'tee-sage': {
    name: 'Organic cotton tee — Sage',
    summary: 'A quiet sage green, plant-dyed on Egyptian cotton.',
    description:
      'The sage version of our everyday tee. The dye is plant-based, so it softens slightly with washing — wash cold and dry out of direct sun if you want the colour to hold.',
    features: ['Plant-based dye', '100% organic cotton', 'Regular fit', 'Made in Cairo'],
    specs: { Material: '100% organic cotton', Dye: 'Plant-based', Fit: 'Regular', Care: 'Cold wash' },
  },
  'hoodie-charcoal': {
    name: 'Heavyweight cotton hoodie — Charcoal',
    summary: '400 gsm cotton, double-layer hood, deep kangaroo pocket.',
    description:
      'A heavy hoodie in 400 gsm cotton — the weight that keeps its shape and does not sag after the first wash. The hood is lined in two layers, the pocket is wide enough for a phone and a hand, and the cuffs and hem are ribbed.',
    features: ['400 gsm cotton', 'Lined hood', 'Deep kangaroo pocket', 'Ribbed cuffs and hem'],
    specs: { Material: '100% cotton — 400 gsm', Fit: 'Regular', Hood: 'Double layer', Care: 'Wash at 30°, inside out' },
  },
  'hoodie-oat': {
    name: 'Heavyweight cotton hoodie — Oat',
    summary: 'The same heavy hoodie in a light oat.',
    description:
      'The same heavy hoodie in a light oat. The lighter colour sits well with dark trousers; wash it inside out so the sun does not fade it.',
    features: ['400 gsm cotton', 'Light oat colour', 'Lined hood', 'Relaxed fit'],
    specs: { Material: '100% cotton — 400 gsm', Fit: 'Relaxed', Colour: 'Oat', Care: 'Wash inside out' },
  },
  'shirt-white': {
    name: 'Linen shirt — White',
    summary: 'Natural linen, shell buttons, a little room through the body.',
    description:
      'A 100% linen shirt that breathes in summer and holds warmth in winter. It creases — that is part of how linen looks, so it does not need ironing every time. Natural shell buttons and a slightly roomy cut that works open over a tee.',
    features: ['100% natural linen', 'Shell buttons', 'Roomy cut', 'Wears open over a tee'],
    specs: { Material: '100% linen', Fit: 'Relaxed', Buttons: 'Natural shell', Care: 'Wash at 30°, warm iron' },
  },
  'shirt-sand': {
    name: 'Linen shirt — Sand',
    summary: 'Our linen shirt in sand, easier for everyday than white.',
    description:
      'The same linen shirt in sand. It goes with a white tee and black trousers, and takes repeated washing better than white does. Good for a relaxed office and for going out.',
    features: ['100% natural linen', 'Sand colour', 'Roomy cut', 'Shell buttons'],
    specs: { Material: '100% linen', Fit: 'Relaxed', Colour: 'Sand', Care: 'Wash at 30°' },
  },
  'pants-black': {
    name: 'Wide-leg trousers — Black',
    summary: 'Wide from waist to hem, elasticated waist with a drawcord.',
    description:
      'Wide-leg trousers that fall straight from waist to hem: easy to move in and still sharp with a tee or a shirt. The waist is elasticated with a hidden drawcord, and there are two side pockets and one at the back.',
    features: ['Wide leg', 'Elasticated waist with drawcord', 'Two side pockets and a back pocket', 'Cotton with a little stretch'],
    specs: { Material: '98% cotton, 2% elastane', Fit: 'Wide', Waist: 'Hidden elastic', Care: 'Wash at 30°' },
  },
  'pants-sand': {
    name: 'Wide-leg trousers — Sand',
    summary: 'The same wide-leg cut in sand.',
    description:
      'The wide-leg trousers in sand — light on the eye and easy in the heat. Pairs with a black tee or a white shirt, same wide cut and elasticated waist.',
    features: ['Wide leg', 'Sand colour', 'Hidden elastic waist', 'Cotton with a little stretch'],
    specs: { Material: '98% cotton, 2% elastane', Fit: 'Wide', Colour: 'Sand', Care: 'Wash at 30°' },
  },
  'shorts-ink': {
    name: 'Cotton shorts — Black',
    summary: 'Above the knee, heavy cotton, elasticated waist.',
    description:
      'Heavy cotton shorts cut to sit just above the knee — not short, not baggy. Elasticated waist with a drawcord, two pockets, and they work at home as well as out.',
    features: ['Heavy cotton', 'Above the knee', 'Elasticated waist with drawcord', 'Two side pockets'],
    specs: { Material: '100% cotton', Length: 'Above the knee', Waist: 'Elasticated', Care: 'Wash at 30°' },
  },
  'tote-canvas': {
    name: 'Canvas tote — Natural',
    summary: '16 oz canvas, fits a 14-inch laptop, lined inside.',
    description:
      'A 16 oz canvas tote, heavy enough to carry a 14-inch laptop and a couple of books without stretching out. Cotton-lined with an inner pocket for keys and a phone, and reinforced handles.',
    features: ['16 oz canvas', 'Cotton lining and inner pocket', 'Fits a 14-inch laptop', 'Reinforced handles'],
    specs: { Material: '16 oz canvas', Size: '38 × 42 cm', Lining: '100% cotton', Care: 'Hand wash' },
  },
  'cap-clay': {
    name: 'Cotton front cap — White',
    summary: 'Cotton front, mesh back, curved black brim.',
    description:
      'A cap with a cotton front and a mesh back, so air moves through it in summer. The brim is curved and short rather than a flat ball-cap brim, and the strap at the back adjusts from 55 to 60 cm.',
    features: ['100% cotton front', 'Mesh back', 'Curved brim', 'Adjustable strap'],
    specs: { Material: 'Cotton front, polyester mesh', Size: 'Adjustable 55–60 cm', Brim: 'Curved', Care: 'Hand wash' },
  },
}

export const colorsEn = {
  'أسود': 'Black',
  'كريمي': 'Cream',
  'زيتي': 'Sage',
  'فحمي': 'Charcoal',
  'شوفان': 'Oat',
  'أبيض': 'White',
  'رملي': 'Sand',
  'طيني': 'Clay',
  'روزي': 'Dusty rose',
  'طبيعي': 'Natural',
}
