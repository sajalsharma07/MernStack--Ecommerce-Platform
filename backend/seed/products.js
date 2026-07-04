// 50 seed products across 6 categories.
// Images use picsum.photos with a deterministic seed per product so each one is stable.
function img(seed) {
  return `https://picsum.photos/seed/${seed}/600/600`;
}

const products = [
  // ---------------- Electronics (9) ----------------
  { name: 'Aurora Wireless Earbuds', description: 'True wireless earbuds with active noise cancellation and 30-hour battery life.', category: 'Electronics', price: 66397, image: img('aurora-earbuds'), stock: 40, rating: 4.6, sku: 'ELE-001' },
  { name: 'Pulse Fitness Smartwatch', description: 'Track heart rate, sleep, and workouts with a 7-day battery and AMOLED display.', category: 'Electronics', price: 10709, image: img('pulse-watch'), stock: 25, rating: 4.4, sku: 'ELE-002' },
  { name: 'Beacon Portable Power Bank 20000mAh', description: 'Fast-charge two devices at once with USB-C PD and a rugged aluminum shell.', category: 'Electronics', price: 2859, image: img('beacon-powerbank'), stock: 60, rating: 4.5, sku: 'ELE-003' },
  { name: 'Lumen Smart LED Desk Lamp', description: 'Adjustable color temperature, touch dimming, and USB charging port built in.', category: 'Electronics', price: 3489, image: img('lumen-lamp'), stock: 35, rating: 4.3, sku: 'ELE-004' },
  { name: 'Cascade 4K Webcam', description: 'Crisp 4K video with auto-focus and a built-in privacy shutter for calls.', category: 'Electronics', price: 4979, image: img('cascade-webcam'), stock: 30, rating: 4.2, sku: 'ELE-005' },
  { name: 'Nomad Bluetooth Mechanical Keyboard', description: 'Hot-swappable switches, multi-device pairing, and a two-week battery life.', category: 'Electronics', price: 7389, image: img('nomad-keyboard'), stock: 20, rating: 4.7, sku: 'ELE-006' },
  { name: 'Drift Noise-Cancelling Headphones', description: 'Over-ear comfort with adaptive ANC and 40 hours of playback per charge.', category: 'Electronics', price: 12449, image: img('drift-headphones'), stock: 18, rating: 4.8, sku: 'ELE-007' },
  { name: 'Halo Smart Plug (2-Pack)', description: 'Control any outlet from your phone or with voice, no hub required.', category: 'Electronics', price: 1659, image: img('halo-plug'), stock: 75, rating: 4.1, sku: 'ELE-008' },
  { name: 'Vertex Portable Monitor 15.6"', description: 'Slim USB-C monitor that turns any laptop into a dual-screen setup.', category: 'Electronics', price: 14029, image: img('vertex-monitor'), stock: 12, rating: 4.5, sku: 'ELE-009' },

  // ---------------- Fashion (9) ----------------
  { name: 'Meridian Wool-Blend Overcoat', description: 'A tailored, mid-length coat in brushed wool blend built for cold commutes.', category: 'Fashion', price: 15689, image: img('meridian-coat'), stock: 15, rating: 4.6, sku: 'FAS-001' },
  { name: 'Fieldstone Selvedge Denim Jeans', description: 'Classic straight-fit jeans cut from heavyweight selvedge denim.', category: 'Fashion', price: 8129, image: img('fieldstone-jeans'), stock: 40, rating: 4.4, sku: 'FAS-002' },
  { name: 'Harbor Merino Crewneck Sweater', description: 'Lightweight merino wool sweater that layers well in any season.', category: 'Fashion', price: 5639, image: img('harbor-sweater'), stock: 32, rating: 4.5, sku: 'FAS-003' },
  { name: 'Ridgeline Canvas Chore Jacket', description: 'Durable cotton canvas workwear jacket with a soft flannel lining.', category: 'Fashion', price: 9299, image: img('ridgeline-jacket'), stock: 22, rating: 4.3, sku: 'FAS-004' },
  { name: 'Alder Leather Belt', description: 'Full-grain leather belt with a solid brass buckle, made to age well.', category: 'Fashion', price: 3739, image: img('alder-belt'), stock: 50, rating: 4.6, sku: 'FAS-005' },
  { name: 'Solstice Linen Shirt', description: 'Breathable relaxed-fit linen shirt for warm-weather everyday wear.', category: 'Fashion', price: 4479, image: img('solstice-shirt'), stock: 38, rating: 4.2, sku: 'FAS-006' },
  { name: 'Kestrel Trail Running Shoes', description: 'Lightweight trail shoes with grippy lugs and a breathable upper.', category: 'Fashion', price: 10289, image: img('kestrel-shoes'), stock: 28, rating: 4.7, sku: 'FAS-007' },
  { name: 'Birchwood Wool Beanie', description: 'Ribbed knit beanie in 100% merino wool, one size fits most.', category: 'Fashion', price: 1989, image: img('birchwood-beanie'), stock: 60, rating: 4.4, sku: 'FAS-008' },
  { name: 'Cordage Canvas Tote Bag', description: 'Heavy-duty canvas tote with leather straps, built for daily errands.', category: 'Fashion', price: 3149, image: img('cordage-tote'), stock: 45, rating: 4.3, sku: 'FAS-009' },

  // ---------------- Home & Kitchen (9) ----------------
  { name: 'Ember Cast Iron Dutch Oven 6qt', description: 'Enameled cast iron pot that goes from stovetop to oven with even heat.', category: 'Home & Kitchen', price: 7389, image: img('ember-dutchoven'), stock: 20, rating: 4.8, sku: 'HOM-001' },
  { name: 'Millstone Ceramic Pour-Over Set', description: 'Hand-glazed ceramic dripper and carafe for slow, clean-tasting coffee.', category: 'Home & Kitchen', price: 3649, image: img('millstone-pourover'), stock: 30, rating: 4.5, sku: 'HOM-002' },
  { name: 'Hearth Linen Throw Blanket', description: 'Stonewashed linen throw that softens with every wash, woven in-house.', category: 'Home & Kitchen', price: 5149, image: img('hearth-throw'), stock: 25, rating: 4.6, sku: 'HOM-003' },
  { name: 'Basin Stoneware Dinner Set (16pc)', description: 'A matte-glaze stoneware set for four, dishwasher and microwave safe.', category: 'Home & Kitchen', price: 7969, image: img('basin-dinnerset'), stock: 15, rating: 4.4, sku: 'HOM-004' },
  { name: 'Kindle Wick Soy Candle Trio', description: 'Three hand-poured soy candles in cedar, fig, and sea salt scents.', category: 'Home & Kitchen', price: 2989, image: img('kindle-candles'), stock: 55, rating: 4.3, sku: 'HOM-005' },
  { name: 'Foundry Carbon Steel Skillet', description: 'Pre-seasoned carbon steel pan that heats fast and sears beautifully.', category: 'Home & Kitchen', price: 4319, image: img('foundry-skillet'), stock: 33, rating: 4.7, sku: 'HOM-006' },
  { name: 'Loam Ceramic Planter Set (3pc)', description: 'Nesting planters with drainage trays in a soft matte finish.', category: 'Home & Kitchen', price: 3399, image: img('loam-planters'), stock: 40, rating: 4.2, sku: 'HOM-007' },
  { name: 'Drift Weighted Blanket 15lb', description: 'Glass-bead weighted blanket with a breathable cotton cover.', category: 'Home & Kitchen', price: 6559, image: img('drift-blanket'), stock: 18, rating: 4.6, sku: 'HOM-008' },
  { name: 'Sable Bamboo Cutting Board Set', description: 'Three-piece bamboo board set with juice grooves and easy-grip handles.', category: 'Home & Kitchen', price: 2739, image: img('sable-boards'), stock: 48, rating: 4.4, sku: 'HOM-009' },

  // ---------------- Sports & Outdoors (8) ----------------
  { name: 'Alpine Trekking Poles (Pair)', description: 'Adjustable carbon-fiber poles with cork grips for long-distance hikes.', category: 'Sports & Outdoors', price: 4809, image: img('alpine-poles'), stock: 26, rating: 4.5, sku: 'SPO-001' },
  { name: 'Basecamp 2-Person Tent', description: 'Freestanding backpacking tent with a full-coverage rainfly, 3.2kg packed.', category: 'Sports & Outdoors', price: 15689, image: img('basecamp-tent'), stock: 10, rating: 4.7, sku: 'SPO-002' },
  { name: 'Tidewater Insulated Water Bottle 32oz', description: 'Double-wall stainless steel bottle that keeps drinks cold for 24 hours.', category: 'Sports & Outdoors', price: 2409, image: img('tidewater-bottle'), stock: 70, rating: 4.6, sku: 'SPO-003' },
  { name: 'Summit Down Sleeping Bag', description: '650-fill down bag rated to 20 degrees F, packs down to the size of a melon.', category: 'Sports & Outdoors', price: 12039, image: img('summit-sleepingbag'), stock: 14, rating: 4.6, sku: 'SPO-004' },
  { name: 'Switchback Trail Running Backpack 10L', description: 'Vest-style hydration pack with room for a 2L reservoir and essentials.', category: 'Sports & Outdoors', price: 5979, image: img('switchback-pack'), stock: 22, rating: 4.4, sku: 'SPO-005' },
  { name: 'Anchor Yoga Mat 6mm', description: 'Non-slip natural rubber mat with alignment guides printed in.', category: 'Sports & Outdoors', price: 3979, image: img('anchor-yogamat'), stock: 40, rating: 4.5, sku: 'SPO-006' },
  { name: 'Gridiron Adjustable Dumbbell Set', description: 'Space-saving dumbbells that adjust from 5 to 50 lbs per hand.', category: 'Sports & Outdoors', price: 20669, image: img('gridiron-dumbbells'), stock: 8, rating: 4.7, sku: 'SPO-007' },
  { name: 'Compass Folding Camp Chair', description: 'Lightweight aluminum-frame chair that packs into its own carry bag.', category: 'Sports & Outdoors', price: 3239, image: img('compass-chair'), stock: 30, rating: 4.3, sku: 'SPO-008' },

  // ---------------- Beauty (8) ----------------
  { name: 'Clearwater Vitamin C Serum', description: 'Brightening serum with 15% vitamin C and ferulic acid, 30ml.', category: 'Beauty', price: 2659, image: img('clearwater-serum'), stock: 50, rating: 4.5, sku: 'BEA-001' },
  { name: 'Marrow Shea Body Butter', description: 'Rich whipped shea butter for dry skin, scented with vanilla and oat.', category: 'Beauty', price: 1829, image: img('marrow-bodybutter'), stock: 45, rating: 4.4, sku: 'BEA-002' },
  { name: 'Ossining Charcoal Face Bar', description: 'Detoxifying charcoal soap bar for oily and combination skin.', category: 'Beauty', price: 999, image: img('ossining-facebar'), stock: 80, rating: 4.2, sku: 'BEA-003' },
  { name: 'Willowbrook Argan Hair Oil', description: 'Lightweight finishing oil that tames frizz without weighing hair down.', category: 'Beauty', price: 2159, image: img('willowbrook-hairoil'), stock: 42, rating: 4.6, sku: 'BEA-004' },
  { name: 'Coastal Mineral Sunscreen SPF 50', description: 'Reef-safe, non-greasy mineral sunscreen for face and body.', category: 'Beauty', price: 1989, image: img('coastal-sunscreen'), stock: 60, rating: 4.5, sku: 'BEA-005' },
  { name: 'Thistle Rosewater Facial Mist', description: 'Hydrating toning mist made with pure rosewater and glycerin.', category: 'Beauty', price: 1489, image: img('thistle-mist'), stock: 55, rating: 4.3, sku: 'BEA-006' },
  { name: 'Amber Sandalwood Solid Perfume', description: 'Travel-friendly solid perfume in a warm sandalwood and amber blend.', category: 'Beauty', price: 2319, image: img('amber-perfume'), stock: 35, rating: 4.6, sku: 'BEA-007' },
  { name: 'Juniper Clay Face Mask', description: 'Purifying kaolin clay mask with juniper extract, 100g jar.', category: 'Beauty', price: 1659, image: img('juniper-claymask'), stock: 48, rating: 4.4, sku: 'BEA-008' },

  // ---------------- Books (7) ----------------
  { name: 'The Quiet Ledger', description: 'A slow-burn literary mystery novel set in a fading mill town.', category: 'Books', price: 1489, image: img('quiet-ledger'), stock: 40, rating: 4.5, sku: 'BOO-001' },
  { name: 'Field Notes: A Foraging Companion', description: 'Illustrated guide to identifying edible plants across four seasons.', category: 'Books', price: 1989, image: img('field-notes'), stock: 30, rating: 4.7, sku: 'BOO-002' },
  { name: 'Salt and Ash: Coastal Recipes', description: 'A cookbook of simple, ingredient-forward recipes from fishing villages.', category: 'Books', price: 2409, image: img('salt-ash'), stock: 25, rating: 4.6, sku: 'BOO-003' },
  { name: 'Undertow', description: 'A novel about three siblings who return to their childhood home after a decade apart.', category: 'Books', price: 1369, image: img('undertow-novel'), stock: 38, rating: 4.3, sku: 'BOO-004' },
  { name: 'The Slow Workshop', description: 'Essays on craft, patience, and working with your hands.', category: 'Books', price: 1579, image: img('slow-workshop'), stock: 22, rating: 4.4, sku: 'BOO-005' },
  { name: 'Atlas of Forgotten Trails', description: 'A cartographer\'s collection of decommissioned hiking routes from around the world.', category: 'Books', price: 2819, image: img('atlas-trails'), stock: 15, rating: 4.8, sku: 'BOO-006' },
  { name: 'Nightshade', description: 'A gothic novel of inheritance, greenhouses, and things left unsaid.', category: 'Books', price: 1489, image: img('nightshade-novel'), stock: 28, rating: 4.5, sku: 'BOO-007' }
];

module.exports = products;
