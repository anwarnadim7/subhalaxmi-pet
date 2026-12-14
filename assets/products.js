/* Subhalaxmi Pet — structured catalogue data.
   SINGLE SOURCE OF TRUTH for the 14 product records confirmed on
   subhalaxmipet.com on 14 Dec 2026. The static pages are generated from
   this file by ../build.py; the browser uses the same data for catalogue
   search/filtering and the enquiry basket.

   REFINEMENT 14 Dec 2026: duplicate audit kept all 14 records — each has
   a distinct source URL and photograph and no published specification
   proves duplication (see ../refinement-report-14-dec-2026.md). Added:
   unique desc, search keywords, neckSizeMm (caps only, from the verified
   nominal size in the product name) and variants (Plastic Mug sizes
   only, the one verified variant set). No SKU codes are published by
   the company, so none are shown.
   FACT RULES: do not add products, capacities, dimensions, colours,
   materials, MOQs or applications here unless Subhalaxmi Pet confirms
   them. Unknown values stay "Available on request". The four category
   groups organise the confirmed records by product type; the current
   website's own category taxonomy only lists plastic mugs and household
   plastic items. See ../../verification-checklist-14-dec-2026.md. */
var CATEGORIES = [
  {
    id: 'pet-preforms',
    name: 'PET Preforms',
    tag: 'Preforms',
    img: '/assets/category-preforms.webp',
    alt: 'Clear and coloured PET preforms arranged on a table',
    blurb: 'PET preforms for bottle and jar manufacture, in various neck sizes as stated by the company.',
    points: ['Bottle and jar preforms', 'Various neck sizes', 'Requirement-led quotation']
  },
  {
    id: 'pet-bottles',
    name: 'PET Bottles',
    tag: 'Bottles',
    img: '/assets/category-bottles.webp',
    alt: 'Clear PET bottles of different sizes standing together',
    blurb: 'PET bottle supply for packaging buyers; capacities and neck finishes are confirmed against your requirement.',
    points: ['Bottle packaging', 'Capacity on request', 'Cap matching discussion']
  },
  {
    id: 'caps-closures',
    name: 'Caps & Closures',
    tag: 'Caps',
    img: '/assets/category-caps.webp',
    alt: 'Assorted coloured plastic jar caps',
    blurb: 'Jar caps, PCO caps, plain caps and handle caps in the nominal sizes listed in the catalogue.',
    points: ['28mm to 120mm listed sizes', 'Plain and handle options', 'Jar and bottle closures']
  },
  {
    id: 'household-plastic-items',
    name: 'Household Plastic Items',
    tag: 'Household',
    img: '/assets/category-household.webp',
    alt: 'Colourful plastic household jugs with lids',
    blurb: 'Everyday household plastic products from the current catalogue, including mugs and hangers.',
    points: ['Home-use products', 'Colour options on selected items', 'Bulk enquiry']
  }
];

var PRODUCTS = [
  {
    slug: 'pet-preform', cat: 'pet-preforms', tag: 'PET preform', featured: true,
    name: 'PET Preform',
    img: '/assets/product-pet-preform.webp',
    alt: 'Rows of clear and coloured PET preforms on shelves',
    short: 'PET preform for bottle manufacture. Share the neck size and required specification for a quotation.',
    capacity: 'Available on request', material: 'PET', neck: 'Various neck sizes stated by the company; exact size on request',
    diameter: 'Available on request', colours: 'Available on request', cap: 'Confirm cap/neck match at enquiry',
    applications: ['PET bottle manufacture', 'Packaging production'],
    desc: 'The headline PET preform listing in the current catalogue. Subhalaxmi Pet states it manufactures PET preforms in various neck sizes for PET bottles, so this record is the starting point for bottle-preform enquiries: share the neck size, target bottle capacity and quantity, and the exact specification is confirmed before quotation.',
    keywords: 'bottle preform pet neck blow moulding', neckSizeMm: null,
    source: 'https://www.subhalaxmipet.com/products/pet-preform/1'
  },
  {
    slug: 'preform', cat: 'pet-preforms', tag: 'Preform', featured: false,
    name: 'Preform',
    img: '/assets/product-preform.webp',
    alt: 'Clear and coloured plastic preforms with caps and household items',
    short: 'Preform listing from the current catalogue. Confirm bottle or jar use, neck size and quantity for pricing.',
    capacity: 'Available on request', material: 'Available on request', neck: 'Available on request',
    diameter: 'Available on request', colours: 'Available on request', cap: 'Confirm cap/neck match at enquiry',
    applications: ['Bottle or jar manufacture — confirm at enquiry'],
    desc: 'A separate preform listing in the current catalogue, published without a bottle-or-jar designation. Because the listing does not state the intended container, buyers should confirm bottle or jar use, neck size and quantity at enquiry so the company can match the correct preform.',
    keywords: 'preform bottle jar neck', neckSizeMm: null,
    source: 'https://www.subhalaxmipet.com/products/preform/0'
  },
  {
    slug: 'pet-preform-jars', cat: 'pet-preforms', tag: 'Jar preform', featured: true,
    name: 'PET Preform Jars',
    img: '/assets/product-pet-preform-jars.webp',
    alt: 'Clear wide-mouth PET jar preforms on a dark surface',
    short: 'PET jar preforms supplied as per requirement. Share jar capacity, neck size and quantity.',
    capacity: 'As per requirement — confirm at enquiry', material: 'PET', neck: 'Available on request',
    diameter: 'Available on request', colours: 'Available on request', cap: 'Confirm jar cap match at enquiry',
    applications: ['PET jar manufacture', 'Kitchen and storage jar packaging'],
    desc: 'PET preforms for jar manufacture, listed as supplied “as per required”. Share the jar capacity, neck size and quantity required; the exact preform specification and a matching jar cap are confirmed against your requirement.',
    keywords: 'jar preform wide mouth pet jars', neckSizeMm: null,
    source: 'https://www.subhalaxmipet.com/products/pet-preform-jars/2'
  },
  {
    slug: 'preform-for-jar', cat: 'pet-preforms', tag: 'Jar preform', featured: true,
    name: 'Preform for Jar',
    img: '/assets/product-preform-for-jar.webp',
    alt: 'Two clear wide-mouth jar preforms on a glass surface',
    short: 'Preform used for making jars, as described on the current product page.',
    capacity: 'Available on request', material: 'Available on request', neck: 'Available on request',
    diameter: 'Available on request', colours: 'Available on request', cap: 'Confirm jar cap match at enquiry',
    applications: ['Jar manufacture'],
    desc: 'A preform the current product page describes as used for making jars. It is listed separately from the PET Preform Jars record, so confirm jar capacity, neck size and quantity at enquiry and the company will confirm which jar preform suits the container.',
    keywords: 'jar preform wide mouth container', neckSizeMm: null,
    source: 'https://www.subhalaxmipet.com/products/preform-for-jar/3'
  },
  {
    slug: 'pet-bottle', cat: 'pet-bottles', tag: 'PET bottle', featured: true,
    name: 'PET Bottle',
    img: '/assets/product-pet-bottle.webp',
    alt: 'Pink, green and yellow PET bottles standing together',
    short: 'PET bottle for packaging requirements. Confirm capacity, shape, neck size, colour and quantity.',
    capacity: 'Available on request', material: 'PET', neck: 'Available on request',
    diameter: 'Available on request', colours: 'Available on request', cap: 'Confirm cap match at enquiry',
    applications: ['Liquid packaging', 'Bottle filling and distribution'],
    desc: 'The PET bottle record in the current catalogue. No capacity, shape or neck size is published, so state the bottle capacity, shape, neck size, colour and quantity you need and availability is confirmed against the requirement.',
    keywords: 'pet bottle container liquid packaging', neckSizeMm: null,
    source: 'https://www.subhalaxmipet.com/products/pet-bottle/7'
  },
  {
    slug: 'plastic-jar-caps', cat: 'caps-closures', tag: 'Jar caps', featured: true,
    name: 'Plastic Jar Caps',
    img: '/assets/product-plastic-jar-caps.webp',
    alt: 'Pile of colourful plastic jar caps',
    short: 'Plastic caps for jars. Share the jar neck size and quantity so the correct cap can be matched.',
    capacity: 'For jars — confirm container size', material: 'Plastic', neck: 'Available on request',
    diameter: 'Available on request', colours: 'Available on request', cap: 'Jar closure',
    applications: ['Jar packaging', 'Kitchen and storage containers'],
    desc: 'General plastic jar caps from the current catalogue, published without a nominal size. Share your jar neck size and quantity so the correct cap can be matched; sized options are also listed separately at 83mm and 120mm.',
    keywords: 'jar caps lids closures wide mouth', neckSizeMm: null,
    source: 'https://www.subhalaxmipet.com/products/plastic-jar-caps/14'
  },
  {
    slug: '83mm-cap', cat: 'caps-closures', tag: '83mm cap', featured: false,
    name: '83mm Cap',
    img: '/assets/product-83mm-cap.webp',
    alt: 'White and yellow-green 83mm plastic caps',
    short: '83mm cap from the current catalogue. Confirm neck finish and container type before ordering.',
    capacity: 'Confirm container size', material: 'Available on request', neck: '83mm nominal size',
    diameter: '83mm nominal size', colours: 'Available on request', cap: 'Confirm container match at enquiry',
    applications: ['Container closure'],
    desc: 'An 83mm nominal-size cap from the current catalogue, listed without a specific container designation. Confirm the container type and neck finish before ordering so the fit can be verified.',
    keywords: '83mm cap closure lid container', neckSizeMm: 83,
    source: 'https://www.subhalaxmipet.com/products/83mm-cap/13'
  },
  {
    slug: '83mm-pet-jar-cap', cat: 'caps-closures', tag: 'Jar cap', featured: true,
    name: '83mm PET Jar Cap',
    img: '/assets/product-83mm-pet-jar-cap.webp',
    alt: 'Red, cream, green and yellow 83mm PET jar caps',
    short: '83mm cap listed for PET jars. Share the jar neck specification to confirm the match.',
    capacity: 'For PET jars — confirm jar size', material: 'Available on request', neck: '83mm nominal size',
    diameter: '83mm nominal size', colours: 'Available on request', cap: 'PET jar closure',
    applications: ['PET jar packaging', 'Kitchen and storage jars'],
    desc: 'An 83mm nominal-size cap listed specifically for PET jars, separate from the general 83mm Cap record. Share the jar neck specification to confirm the match before ordering.',
    keywords: '83mm pet jar cap lid wide mouth', neckSizeMm: 83,
    source: 'https://www.subhalaxmipet.com/products/83mm-pet-jar-cap/12'
  },
  {
    slug: '38mm-cap-handle', cat: 'caps-closures', tag: 'Cap & handle', featured: true,
    name: '38mm Cap & Handle',
    img: '/assets/product-38mm-cap-handle.webp',
    alt: 'Yellow-green 38mm bottle cap with carrying handle',
    short: '38mm cap and handle described by the company as a closure for a 5-litre bottle.',
    capacity: 'For 5-litre bottle closure', material: 'Available on request', neck: '38mm nominal size',
    diameter: '38mm nominal size', colours: 'Available on request', cap: 'Bottle closure with handle',
    applications: ['5-litre bottle packaging', 'Bulk liquid containers'],
    desc: 'A 38mm nominal-size cap with carrying handle, described by the company as a closure for a 5-litre bottle. Confirm the bottle neck finish and quantity at enquiry.',
    keywords: '38mm cap handle 5 litre bottle closure', neckSizeMm: 38,
    source: 'https://www.subhalaxmipet.com/products/38mm-cap-handle/11'
  },
  {
    slug: '120mm-plain-cap', cat: 'caps-closures', tag: 'Plain cap', featured: false,
    name: '120mm Plain Cap',
    img: '/assets/product-120mm-plain-cap.webp',
    alt: 'Red and orange 120mm plain plastic caps',
    short: '120mm plain cap described as available in different colours; colour list confirmed at enquiry.',
    capacity: 'Confirm container size', material: 'Available on request', neck: '120mm nominal size',
    diameter: '120mm nominal size', colours: 'Different colours stated; list on request', cap: 'Confirm container match at enquiry',
    applications: ['Wide-mouth container closure', 'Jar and container packaging'],
    desc: 'A 120mm nominal-size plain cap for wide-mouth containers, described as available in different colours. The colour list and compatible jar neck are confirmed at enquiry.',
    keywords: '120mm plain cap lid wide mouth jar', neckSizeMm: 120,
    source: 'https://www.subhalaxmipet.com/products/120mm-plain-cap/10'
  },
  {
    slug: '120mm-handle-cap', cat: 'caps-closures', tag: 'Handle cap', featured: true,
    name: '120mm Handle Cap',
    img: '/assets/product-120mm-handle-cap.webp',
    alt: 'Orange, yellow and red 120mm handle caps',
    short: '120mm handle cap for wide-mouth containers. Confirm neck finish, colour and quantity.',
    capacity: 'Confirm container size', material: 'Available on request', neck: '120mm nominal size',
    diameter: '120mm nominal size', colours: 'Available on request', cap: 'Wide-mouth container closure with handle',
    applications: ['Jar and container packaging', 'Carry-handle containers'],
    desc: 'A 120mm nominal-size cap with carrying handle for wide-mouth jars and containers. Confirm neck finish, colour and quantity before ordering.',
    keywords: '120mm handle cap lid wide mouth jar carry', neckSizeMm: 120,
    source: 'https://www.subhalaxmipet.com/products/120mm-handle-cap/9'
  },
  {
    slug: '28mm-pco-cap', cat: 'caps-closures', tag: 'PCO cap', featured: true,
    name: '28mm PCO Cap',
    img: '/assets/product-28mm-pco-cap.webp',
    alt: 'Blue, yellow and red 28mm PCO bottle caps',
    short: '28mm PCO cap for bottle closures. Confirm neck finish and colour requirement.',
    capacity: 'Confirm bottle size', material: 'Available on request', neck: '28mm PCO nominal size',
    diameter: '28mm nominal size', colours: 'Available on request', cap: 'Bottle closure',
    applications: ['Beverage and liquid bottle packaging'],
    desc: 'A 28mm PCO nominal-size bottle cap from the current catalogue. Confirm the bottle neck finish and colour requirement at enquiry so the closure match can be verified.',
    keywords: '28mm pco cap bottle closure beverage', neckSizeMm: 28,
    source: 'https://www.subhalaxmipet.com/products/28mm-pco-cap/8'
  },
  {
    slug: 'plastic-mug', cat: 'household-plastic-items', tag: 'Household', featured: true,
    name: 'Plastic Mug',
    img: '/assets/product-plastic-mug.webp',
    alt: 'Bright green plastic mug with handle',
    short: 'Plastic mug listed in 1,000 ml and 1,500 ml sizes, with different colours available.',
    capacity: '1,000 ml and 1,500 ml', material: 'Plastic — grade on request', neck: 'Not applicable',
    diameter: 'Available on request', colours: 'Different colours stated; list on request', cap: 'Not applicable',
    applications: ['Household use', 'Home-use plastic products'],
    desc: 'Household plastic mug listed in two verified sizes, 1,000 ml and 1,500 ml, with different colours available. Choose the size in the enquiry basket; the colour list and pack details are confirmed at enquiry.',
    keywords: 'plastic mug 1000ml 1500ml household jug', neckSizeMm: null,
    variantLabel: 'Size', variants: ['1,000 ml', '1,500 ml'],
    source: 'https://www.subhalaxmipet.com/products/plastic-mug/5'
  },
  {
    slug: 'hanger', cat: 'household-plastic-items', tag: 'Household', featured: false,
    name: 'Hanger',
    img: '/assets/product-hanger.webp',
    alt: 'Pink and yellow plastic clothes hangers',
    short: 'Household plastic hanger described by the company as virgin-grade plastic material.',
    capacity: 'Not applicable', material: 'Virgin-grade plastic, as stated by the company', neck: 'Not applicable',
    diameter: 'Available on request', colours: 'Available on request', cap: 'Not applicable',
    applications: ['Clothes hanging', 'Household use'],
    desc: 'Household clothes hanger described by the company as made from virgin-grade plastic material. Colours, dimensions and pack details are confirmed at enquiry.',
    keywords: 'plastic hanger clothes household', neckSizeMm: null,
    source: 'https://www.subhalaxmipet.com/products/hanger/6'
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CATEGORIES: CATEGORIES, PRODUCTS: PRODUCTS };
}
