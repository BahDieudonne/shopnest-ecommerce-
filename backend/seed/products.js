const { getImages } = require('./imagePools');

// Each product references its category by name (resolved to ObjectId in seed.js)
const products = [
  // ===================== SMARTPHONES =====================
  {
    categoryName: 'Smartphones', name: 'Nova X1 Pro 5G Smartphone', brand: 'Nova', sku: 'PHN-NX1P-256',
    description: 'The Nova X1 Pro delivers flagship performance with a stunning 6.7" AMOLED display, triple-lens camera system, and all-day battery life. Built for speed, photography, and everything in between.',
    features: ['6.7" 120Hz AMOLED display', 'Triple 50MP camera system', '5000mAh battery with 65W fast charging', '5G connectivity', 'In-display fingerprint sensor'],
    specifications: { Storage: '256GB', RAM: '12GB', Processor: 'Octa-core 3.2GHz', Battery: '5000mAh', OS: 'Android 15' },
    price: 799, oldPrice: 949, stock: 45, images: getImages('smartphones', 0, 3),
    isFeatured: true, isBestSeller: true, tags: ['5G', 'flagship', 'camera']
  },
  {
    categoryName: 'Smartphones', name: 'Orbit S Lite Smartphone', brand: 'Orbit', sku: 'PHN-ORS-128',
    description: 'Affordable and reliable, the Orbit S Lite covers all your daily needs — calls, browsing, social media, and photos — in a sleek, pocket-friendly design.',
    features: ['6.1" HD+ display', 'Dual camera setup', '4000mAh battery', 'Face unlock', 'Expandable storage'],
    specifications: { Storage: '128GB', RAM: '6GB', Processor: 'Octa-core 2.4GHz', Battery: '4000mAh', OS: 'Android 14' },
    price: 249, oldPrice: 299, stock: 80, images: getImages('smartphones', 1, 3),
    isNewArrival: true, tags: ['budget', 'everyday']
  },
  {
    categoryName: 'Smartphones', name: 'Zenith Ultra 5G', brand: 'Zenith', sku: 'PHN-ZNU-512',
    description: 'A true powerhouse for creators and professionals. The Zenith Ultra combines pro-grade optics with desktop-class performance in your pocket.',
    features: ['6.8" QHD+ LTPO display', 'Quad camera with periscope zoom', '5500mAh battery', 'Titanium frame', 'IP68 water resistance'],
    specifications: { Storage: '512GB', RAM: '16GB', Processor: 'Octa-core 3.4GHz', Battery: '5500mAh', OS: 'Android 15' },
    price: 1199, oldPrice: 1349, stock: 25, images: getImages('smartphones', 2, 3),
    isFeatured: true, isFlashSale: true, flashSaleEndsAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), tags: ['premium', 'camera', '5G']
  },
  {
    categoryName: 'Smartphones', name: 'Pulse Mini 5G', brand: 'Pulse', sku: 'PHN-PLM-128',
    description: 'Compact without compromise. The Pulse Mini packs 5G speed and a capable camera into a form factor that fits comfortably in one hand.',
    features: ['5.9" OLED display', 'Dual 48MP camera', '4200mAh battery', '5G connectivity', 'Compact one-hand design'],
    specifications: { Storage: '128GB', RAM: '8GB', Processor: 'Octa-core 2.8GHz', Battery: '4200mAh', OS: 'Android 14' },
    price: 549, oldPrice: 0, stock: 60, images: getImages('smartphones', 3, 2),
    isNewArrival: true, tags: ['compact', '5G']
  },

  // ===================== LAPTOPS =====================
  {
    categoryName: 'Laptops', name: 'AeroBook Pro 14', brand: 'AeroTech', sku: 'LAP-ABP14-1TB',
    description: 'A featherlight powerhouse for professionals on the move. The AeroBook Pro 14 pairs a stunning Retina-class display with all-day battery life and pro-grade performance.',
    features: ['14" Retina display', 'Up to 18 hours battery life', 'Backlit keyboard', 'Thunderbolt 4 ports', 'Aluminum unibody chassis'],
    specifications: { Processor: '12-core CPU', RAM: '16GB', Storage: '1TB SSD', Display: '14" 3024x1964', Weight: '1.6kg' },
    price: 1599, oldPrice: 1799, stock: 30, images: getImages('laptops', 0, 3),
    isFeatured: true, isBestSeller: true, tags: ['ultrabook', 'professional']
  },
  {
    categoryName: 'Laptops', name: 'Vector Gaming Laptop 16', brand: 'Vector', sku: 'LAP-VGL16-512',
    description: 'Built for competitive gaming and heavy creative workloads, the Vector 16 delivers desktop-class graphics performance with a 165Hz display for buttery-smooth visuals.',
    features: ['16" QHD 165Hz display', 'Dedicated RTX-class GPU', 'RGB backlit keyboard', 'Advanced cooling system', 'Wi-Fi 6E'],
    specifications: { Processor: '14-core CPU', RAM: '32GB', Storage: '1TB SSD', GPU: '8GB dedicated', Display: '16" 2560x1440' },
    price: 1899, oldPrice: 2199, stock: 18, images: getImages('laptops', 1, 3),
    isFeatured: true, tags: ['gaming', 'high-performance']
  },
  {
    categoryName: 'Laptops', name: 'EveryDay Notebook 15', brand: 'CoreLine', sku: 'LAP-EDN15-256',
    description: 'Reliable, affordable, and ready for daily tasks — browsing, documents, and video calls. The EveryDay Notebook keeps up with your routine without the premium price tag.',
    features: ['15.6" Full HD display', '10-hour battery life', 'Lightweight design', 'Fast SSD storage', 'HD webcam'],
    specifications: { Processor: 'Quad-core CPU', RAM: '8GB', Storage: '256GB SSD', Display: '15.6" 1920x1080', Weight: '1.8kg' },
    price: 549, oldPrice: 649, stock: 70, images: getImages('laptops', 2, 3),
    isNewArrival: true, tags: ['budget', 'everyday']
  },
  {
    categoryName: 'Laptops', name: 'Studio Creator 15 Laptop', brand: 'Studio', sku: 'LAP-STC15-1TB',
    description: 'Designed for designers, editors, and creators. The Studio Creator 15 delivers accurate color, ample power, and a display built for detail work.',
    features: ['15" color-accurate display', 'Dedicated graphics', 'SD card reader', 'Precision trackpad', 'Fingerprint login'],
    specifications: { Processor: '10-core CPU', RAM: '16GB', Storage: '1TB SSD', GPU: '6GB dedicated', Display: '15" 2880x1800' },
    price: 1749, oldPrice: 0, stock: 22, images: getImages('laptops', 3, 3),
    isBestSeller: true, tags: ['creative', 'design']
  },

  // ===================== TABLETS =====================
  {
    categoryName: 'Tablets', name: 'AirSlate 11 Tablet', brand: 'AirSlate', sku: 'TAB-AS11-256',
    description: 'A versatile tablet for work and play. The AirSlate 11 supports stylus input and keyboard accessories, turning it into a full productivity machine when you need it.',
    features: ['11" Liquid Retina display', 'Stylus support', 'All-day battery', 'Ultra-thin aluminum body', '5G option available'],
    specifications: { Storage: '256GB', RAM: '8GB', Display: '11" 2360x1640', Battery: '10 hours', Weight: '460g' },
    price: 699, oldPrice: 799, stock: 40, images: getImages('tablets', 0, 3),
    isFeatured: true, tags: ['productivity', 'stylus']
  },
  {
    categoryName: 'Tablets', name: 'FlexPad Mini 8', brand: 'FlexPad', sku: 'TAB-FPM8-128',
    description: 'Compact and travel-friendly, the FlexPad Mini fits easily into a bag for reading, streaming, and browsing on the go.',
    features: ['8.3" display', 'Lightweight compact body', 'Long battery life', 'Dual speakers', 'Fast charging'],
    specifications: { Storage: '128GB', RAM: '4GB', Display: '8.3" 2266x1488', Battery: '9 hours', Weight: '293g' },
    price: 399, oldPrice: 449, stock: 55, images: getImages('tablets', 1, 3),
    isNewArrival: true, tags: ['compact', 'travel']
  },
  {
    categoryName: 'Tablets', name: 'CanvasPad Pro 12.9', brand: 'Canvas', sku: 'TAB-CVP129-512',
    description: 'Built for artists and professionals. The CanvasPad Pro offers a large, responsive display with pressure-sensitive stylus support and desktop-class power.',
    features: ['12.9" mini-LED display', 'Pro stylus with tilt support', 'Desktop-class chip', 'Face unlock', 'Magnetic keyboard compatible'],
    specifications: { Storage: '512GB', RAM: '16GB', Display: '12.9" 2732x2048', Battery: '10 hours', Weight: '682g' },
    price: 1099, oldPrice: 1249, stock: 20, images: getImages('tablets', 2, 3),
    isFeatured: true, isBestSeller: true, tags: ['creative', 'pro']
  },
  {
    categoryName: 'Tablets', name: 'StreamTab 10 Family Tablet', brand: 'StreamTab', sku: 'TAB-ST10-64',
    description: 'An easy-to-use tablet for the whole family — streaming, kids apps, browsing, and video calls in one affordable package.',
    features: ['10.1" HD display', 'Parental controls', 'Long battery life', 'Kid-safe mode', 'Durable build'],
    specifications: { Storage: '64GB', RAM: '4GB', Display: '10.1" 1920x1200', Battery: '11 hours', Weight: '465g' },
    price: 229, oldPrice: 0, stock: 65, images: getImages('tablets', 3, 2),
    tags: ['family', 'budget']
  },

  // ===================== GAMING =====================
  {
    categoryName: 'Gaming', name: 'BattleSound Pro Gaming Headset', brand: 'BattleSound', sku: 'GAM-BSP-BLK',
    description: 'Immerse yourself in every match with 7.1 surround sound, a noise-cancelling mic, and plush ear cushions built for marathon sessions.',
    features: ['7.1 virtual surround sound', 'Noise-cancelling boom mic', 'Memory foam ear cushions', 'RGB lighting', 'Multi-platform compatible'],
    specifications: { Connection: 'USB / 3.5mm', 'Driver Size': '50mm', Weight: '320g', Cable: '2m braided', Compatibility: 'PC, PS5, Xbox, Switch' },
    price: 89, oldPrice: 119, stock: 60, images: getImages('gaming', 0, 3),
    isBestSeller: true, isFlashSale: true, flashSaleEndsAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), tags: ['headset', 'esports']
  },
  {
    categoryName: 'Gaming', name: 'StrikeForce Wireless Gaming Headset', brand: 'StrikeForce', sku: 'GAM-SFW-RED',
    description: 'Cut the cord without cutting quality. Low-latency wireless connection paired with rich bass and a crystal-clear detachable mic.',
    features: ['Low-latency 2.4GHz wireless', '20-hour battery life', 'Detachable mic', 'On-ear controls', 'Comfortable over-ear fit'],
    specifications: { Connection: '2.4GHz Wireless', 'Battery Life': '20 hours', 'Driver Size': '53mm', Weight: '295g', Range: '12m' },
    price: 129, oldPrice: 159, stock: 40, images: getImages('gaming', 1, 3),
    isNewArrival: true, tags: ['wireless', 'headset']
  },
  {
    categoryName: 'Gaming', name: 'ProGrip Wireless Gaming Mouse', brand: 'ProGrip', sku: 'GAM-PGW-BLK',
    description: 'Precision engineered for competitive play. Ultra-lightweight design, a high-accuracy optical sensor, and customizable RGB lighting.',
    features: ['Ultra-lightweight 63g body', '26,000 DPI optical sensor', 'Programmable buttons', 'RGB lighting', 'Up to 70-hour battery life'],
    specifications: { DPI: 'Up to 26,000', Weight: '63g', Connection: 'Wireless 2.4GHz / Bluetooth', Buttons: '6 programmable', Battery: '70 hours' },
    price: 79, oldPrice: 99, stock: 75, images: getImages('gaming', 2, 3),
    isFeatured: true, tags: ['mouse', 'esports']
  },
  {
    categoryName: 'Gaming', name: 'CoreBoard Mechanical Keyboard', brand: 'CoreBoard', sku: 'GAM-CBK-TKL',
    description: 'Tactile, responsive, and built to last. Hot-swappable mechanical switches and per-key RGB give you full control over your setup.',
    features: ['Hot-swappable mechanical switches', 'Per-key RGB lighting', 'Aluminum top plate', 'Detachable USB-C cable', 'TKL compact layout'],
    specifications: { 'Switch Type': 'Mechanical (hot-swap)', Layout: 'TKL (87 keys)', Connection: 'USB-C wired', Backlight: 'Per-key RGB', Weight: '780g' },
    price: 109, oldPrice: 0, stock: 50, images: getImages('gaming', 3, 3),
    isBestSeller: true, tags: ['keyboard', 'mechanical']
  },

  // ===================== MEN'S FASHION =====================
  {
    categoryName: "Men's Fashion", name: 'Classic Fit Oxford Dress Shirt', brand: 'Heritage & Co.', sku: 'MEN-OXF-WHT-M',
    description: 'A timeless wardrobe staple. This Oxford shirt is crafted from breathable cotton with a tailored fit that works equally well in the office or on weekends.',
    features: ['100% breathable cotton', 'Classic fit', 'Button-down collar', 'Machine washable', 'Wrinkle-resistant finish'],
    specifications: { Material: '100% Cotton', Fit: 'Classic', Care: 'Machine wash cold', 'Country of Origin': 'Imported' },
    price: 59, oldPrice: 79, stock: 90, images: getImages('mensFashion', 0, 3),
    variants: [{ name: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL'] }, { name: 'Color', options: ['White', 'Light Blue', 'Navy'] }],
    isBestSeller: true, tags: ['shirt', 'formal']
  },
  {
    categoryName: "Men's Fashion", name: 'Tailored Wool-Blend Suit Jacket', brand: 'Ashford & Marsh', sku: 'MEN-SUJ-NVY-40',
    description: 'Sharp tailoring meets everyday comfort. This wool-blend suit jacket holds its shape through long days while staying breathable and lightweight.',
    features: ['Wool-blend fabric', 'Tailored two-button fit', 'Interior pockets', 'Half-canvas construction', 'Dry clean only'],
    specifications: { Material: '70% Wool, 30% Polyester', Fit: 'Tailored', Care: 'Dry clean only', Lining: 'Full lining' },
    price: 249, oldPrice: 329, stock: 25, images: getImages('mensFashion', 1, 3),
    variants: [{ name: 'Size', options: ['38', '40', '42', '44', '46'] }],
    isFeatured: true, tags: ['suit', 'formal']
  },
  {
    categoryName: "Men's Fashion", name: 'Essential Crewneck T-Shirt 3-Pack', brand: 'Basewear', sku: 'MEN-TEE3-BLK-L',
    description: 'The everyday tee, done right. Soft combed cotton, a durable crew neckline, and a fit that layers well under anything.',
    features: ['Combed cotton fabric', '3-pack value bundle', 'Reinforced crew neckline', 'Pre-shrunk', 'Tagless for comfort'],
    specifications: { Material: '100% Combed Cotton', Fit: 'Regular', Pack: '3 shirts', Care: 'Machine washable' },
    price: 34, oldPrice: 45, stock: 120, images: getImages('mensFashion', 2, 2),
    variants: [{ name: 'Size', options: ['S', 'M', 'L', 'XL'] }, { name: 'Color', options: ['Black', 'White', 'Gray'] }],
    isNewArrival: true, tags: ['tshirt', 'basics']
  },
  {
    categoryName: "Men's Fashion", name: 'Slim Fit Stretch Denim Jeans', brand: 'Northline Denim', sku: 'MEN-JNS-IND-32',
    description: 'Modern slim fit with just the right amount of stretch for all-day comfort, in a versatile indigo wash that pairs with everything.',
    features: ['Stretch denim blend', 'Slim fit through leg', 'Five-pocket styling', 'Reinforced stitching', 'Fade-resistant dye'],
    specifications: { Material: '98% Cotton, 2% Elastane', Fit: 'Slim', Wash: 'Indigo', Rise: 'Mid-rise' },
    price: 69, oldPrice: 89, stock: 85, images: getImages('mensFashion', 3, 3),
    variants: [{ name: 'Waist', options: ['30', '32', '34', '36', '38'] }],
    tags: ['denim', 'casual']
  },

  // ===================== WOMEN'S FASHION =====================
  {
    categoryName: "Women's Fashion", name: 'Flowy Midi Wrap Dress', brand: 'Marlowe', sku: 'WMN-DRS-TRC-M',
    description: 'Effortlessly elegant, this wrap dress moves with you. Lightweight fabric, a flattering silhouette, and a self-tie waist make it a go-to for any occasion.',
    features: ['Lightweight flowy fabric', 'Self-tie waist', 'V-neckline', 'Midi length', 'Fully lined'],
    specifications: { Material: '100% Viscose', Fit: 'Regular', Length: 'Midi', Care: 'Hand wash cold' },
    price: 79, oldPrice: 99, stock: 55, images: getImages('womensFashion', 0, 3),
    variants: [{ name: 'Size', options: ['XS', 'S', 'M', 'L', 'XL'] }, { name: 'Color', options: ['Terracotta', 'Navy', 'Black'] }],
    isFeatured: true, isBestSeller: true, tags: ['dress', 'occasion']
  },
  {
    categoryName: "Women's Fashion", name: 'Ribbed Knit Cardigan', brand: 'Marlowe', sku: 'WMN-CRD-CRM-S',
    description: 'A soft, ribbed cardigan that layers beautifully over anything. Relaxed fit with button closures and a cozy, elevated feel.',
    features: ['Ribbed knit fabric', 'Relaxed fit', 'Button-front closure', 'Ribbed cuffs and hem', 'Soft-touch yarn blend'],
    specifications: { Material: '60% Cotton, 40% Acrylic', Fit: 'Relaxed', Care: 'Machine wash cold', Closure: 'Button-front' },
    price: 64, oldPrice: 0, stock: 60, images: getImages('womensFashion', 1, 3),
    variants: [{ name: 'Size', options: ['XS', 'S', 'M', 'L', 'XL'] }, { name: 'Color', options: ['Cream', 'Sage', 'Charcoal'] }],
    isNewArrival: true, tags: ['cardigan', 'knitwear']
  },
  {
    categoryName: "Women's Fashion", name: 'High-Rise Wide Leg Trousers', brand: 'Solene', sku: 'WMN-TRS-BLK-28',
    description: 'Tailored wide-leg trousers with a high rise that flatters every body type. Structured enough for the office, comfortable enough for everywhere else.',
    features: ['High-rise waist', 'Wide leg silhouette', 'Side zip closure', 'Structured yet stretchy fabric', 'Belt loops'],
    specifications: { Material: '68% Polyester, 28% Rayon, 4% Elastane', Fit: 'Wide leg', Rise: 'High', Care: 'Machine wash cold' },
    price: 74, oldPrice: 94, stock: 45, images: getImages('womensFashion', 2, 3),
    variants: [{ name: 'Waist', options: ['26', '28', '30', '32'] }],
    tags: ['trousers', 'workwear']
  },
  {
    categoryName: "Women's Fashion", name: 'Everyday Ribbed Tank Top 2-Pack', brand: 'Basewear', sku: 'WMN-TNK2-WHT-M',
    description: 'Soft, stretchy ribbed tanks built to layer under everything. A closet staple you will reach for daily.',
    features: ['Ribbed stretch fabric', '2-pack value bundle', 'Fitted silhouette', 'Scoop neckline', 'Tagless comfort'],
    specifications: { Material: '95% Cotton, 5% Spandex', Fit: 'Fitted', Pack: '2 tanks', Care: 'Machine washable' },
    price: 29, oldPrice: 0, stock: 100, images: getImages('womensFashion', 3, 2),
    variants: [{ name: 'Size', options: ['XS', 'S', 'M', 'L', 'XL'] }, { name: 'Color', options: ['White', 'Black'] }],
    tags: ['basics', 'layering']
  },

  // ===================== SHOES =====================
  {
    categoryName: 'Shoes', name: 'AirGlide Running Sneakers', brand: 'AirGlide', sku: 'SHO-AGR-WHT-10',
    description: 'Engineered for the long run. Responsive cushioning and a breathable knit upper keep your feet comfortable from the first mile to the last.',
    features: ['Responsive foam midsole', 'Breathable knit upper', 'Rubber outsole for traction', 'Reflective detailing', 'Lightweight design'],
    specifications: { Material: 'Engineered knit mesh', Sole: 'Rubber', Closure: 'Lace-up', Weight: '280g (per shoe)' },
    price: 119, oldPrice: 149, stock: 70, images: getImages('shoes', 0, 3),
    variants: [{ name: 'Size', options: ['7', '8', '9', '10', '11', '12'] }, { name: 'Color', options: ['White', 'Black', 'Grey'] }],
    isBestSeller: true, isFeatured: true, tags: ['running', 'sneakers']
  },
  {
    categoryName: 'Shoes', name: 'Street Classic High-Top Sneakers', brand: 'Urbantread', sku: 'SHO-UTC-BLK-9',
    description: 'A street-style staple. Durable canvas construction and a padded collar give these high-tops all-day comfort with timeless looks.',
    features: ['Durable canvas upper', 'Padded ankle collar', 'Vulcanized rubber sole', 'Reinforced toe cap', 'Classic lace-up closure'],
    specifications: { Material: 'Canvas', Sole: 'Vulcanized rubber', Closure: 'Lace-up', Style: 'High-top' },
    price: 89, oldPrice: 0, stock: 55, images: getImages('shoes', 1, 3),
    variants: [{ name: 'Size', options: ['6', '7', '8', '9', '10', '11'] }, { name: 'Color', options: ['Black', 'White', 'Red'] }],
    isNewArrival: true, tags: ['casual', 'streetwear']
  },
  {
    categoryName: 'Shoes', name: 'TrailBlaze Hiking Boots', brand: 'TrailBlaze', sku: 'SHO-TBH-BRN-10',
    description: 'Rugged and reliable for the trail. Waterproof construction and aggressive tread keep you sure-footed on any terrain.',
    features: ['Waterproof membrane', 'Aggressive lug outsole', 'Ankle support collar', 'Cushioned insole', 'Durable leather-mesh upper'],
    specifications: { Material: 'Leather and mesh', Sole: 'Rubber lug outsole', Waterproofing: 'Yes', Closure: 'Lace-up' },
    price: 149, oldPrice: 179, stock: 35, images: getImages('shoes', 2, 3),
    variants: [{ name: 'Size', options: ['7', '8', '9', '10', '11', '12'] }],
    tags: ['hiking', 'outdoor']
  },
  {
    categoryName: 'Shoes', name: 'FlexCourt Basketball Shoes', brand: 'FlexCourt', sku: 'SHO-FCB-RED-11',
    description: 'Built for explosive movement on the court. Responsive cushioning and a supportive upper help you cut, jump, and land with confidence.',
    features: ['Responsive court cushioning', 'High-top ankle support', 'Herringbone traction pattern', 'Breathable mesh panels', 'Reinforced heel counter'],
    specifications: { Material: 'Synthetic and mesh', Sole: 'Rubber herringbone', Style: 'High-top', Closure: 'Lace-up' },
    price: 134, oldPrice: 159, stock: 40, images: getImages('shoes', 3, 3),
    variants: [{ name: 'Size', options: ['8', '9', '10', '11', '12', '13'] }, { name: 'Color', options: ['Red', 'Black', 'Blue'] }],
    isFlashSale: true, flashSaleEndsAt: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), tags: ['basketball', 'performance']
  },

  // ===================== WATCHES =====================
  {
    categoryName: 'Watches', name: 'Meridian Automatic Steel Watch', brand: 'Meridian', sku: 'WCH-MRA-SLV',
    description: 'A modern classic. Swiss-inspired automatic movement, a sapphire crystal face, and a stainless steel bracelet built to last generations.',
    features: ['Automatic self-winding movement', 'Sapphire crystal glass', 'Stainless steel bracelet', '100m water resistance', 'Exhibition case back'],
    specifications: { Movement: 'Automatic', 'Case Diameter': '40mm', 'Water Resistance': '100m', Band: 'Stainless steel', Glass: 'Sapphire crystal' },
    price: 349, oldPrice: 429, stock: 20, images: getImages('watches', 0, 3),
    isFeatured: true, isBestSeller: true, tags: ['automatic', 'classic']
  },
  {
    categoryName: 'Watches', name: 'PulseTrack Smart Watch', brand: 'PulseTrack', sku: 'WCH-PLT-BLK',
    description: 'Your fitness and notifications, on your wrist. Continuous heart-rate tracking, GPS, and a week-long battery in a sleek aluminum case.',
    features: ['Continuous heart rate tracking', 'Built-in GPS', 'Up to 7-day battery life', 'Water resistant to 50m', 'Smartphone notifications'],
    specifications: { Display: '1.4" AMOLED', Battery: '7 days', 'Water Resistance': '50m', Connectivity: 'Bluetooth 5.2', Sensors: 'HR, SpO2, GPS' },
    price: 199, oldPrice: 249, stock: 65, images: getImages('watches', 1, 3),
    isNewArrival: true, tags: ['smartwatch', 'fitness']
  },
  {
    categoryName: 'Watches', name: 'Heritage Leather Strap Watch', brand: 'Heritage & Co.', sku: 'WCH-HTG-TAN',
    description: 'Understated elegance for everyday wear. A minimalist dial paired with a genuine leather strap that ages beautifully over time.',
    features: ['Minimalist dial design', 'Genuine leather strap', 'Japanese quartz movement', '30m water resistance', 'Scratch-resistant mineral glass'],
    specifications: { Movement: 'Quartz', 'Case Diameter': '38mm', Band: 'Genuine leather', 'Water Resistance': '30m' },
    price: 129, oldPrice: 0, stock: 50, images: getImages('watches', 2, 3),
    tags: ['minimalist', 'leather']
  },
  {
    categoryName: 'Watches', name: 'Aviator Chronograph Watch', brand: 'Aviator Co.', sku: 'WCH-AVC-BLK',
    description: 'Inspired by classic pilot watches, featuring a bold chronograph face, luminous hands, and a rugged stainless build for everyday adventures.',
    features: ['Chronograph function', 'Luminous hands and markers', 'Stainless steel case', '100m water resistance', 'Rotating tachymeter bezel'],
    specifications: { Movement: 'Quartz chronograph', 'Case Diameter': '44mm', 'Water Resistance': '100m', Band: 'Stainless steel' },
    price: 219, oldPrice: 269, stock: 30, images: getImages('watches', 3, 3),
    isBestSeller: true, tags: ['chronograph', 'sport']
  },

  // ===================== BEAUTY =====================
  {
    categoryName: 'Beauty', name: 'Hydrating Vitamin C Serum', brand: 'Lumière', sku: 'BTY-HVC-30ML',
    description: 'Brighten and hydrate with this daily vitamin C serum. Lightweight, fast-absorbing, and formulated to even skin tone over time.',
    features: ['15% Vitamin C concentration', 'Hyaluronic acid for hydration', 'Lightweight, fast-absorbing', 'Suitable for all skin types', 'Cruelty-free'],
    specifications: { Volume: '30ml', 'Skin Type': 'All types', 'Key Ingredient': 'Vitamin C + Hyaluronic Acid', Usage: 'Morning and evening' },
    price: 34, oldPrice: 44, stock: 100, images: getImages('beauty', 0, 3),
    isBestSeller: true, isFeatured: true, tags: ['skincare', 'serum']
  },
  {
    categoryName: 'Beauty', name: 'Matte Finish Makeup Brush Set', brand: 'Palette Pro', sku: 'BTY-MBS-12PC',
    description: 'A complete 12-piece brush set for flawless application, from foundation to fine detail work. Soft synthetic bristles, cruelty-free.',
    features: ['12-piece complete set', 'Soft synthetic bristles', 'Ergonomic handles', 'Includes travel pouch', 'Cruelty-free bristles'],
    specifications: { 'Pieces Included': '12', 'Bristle Type': 'Synthetic', Handle: 'Wood-finish', Case: 'Included' },
    price: 29, oldPrice: 39, stock: 85, images: getImages('beauty', 1, 3),
    isNewArrival: true, tags: ['makeup', 'brushes']
  },
  {
    categoryName: 'Beauty', name: 'Nourishing Argan Oil Hair Treatment', brand: 'Lumière', sku: 'BTY-AOH-100ML',
    description: 'Restore shine and softness with pure argan oil. A few drops smooth frizz, tame flyaways, and protect against heat damage.',
    features: ['100% pure argan oil', 'Reduces frizz and flyaways', 'Heat protectant properties', 'Lightweight, non-greasy formula', 'Suitable for all hair types'],
    specifications: { Volume: '100ml', 'Hair Type': 'All types', 'Key Ingredient': 'Argan Oil', Usage: 'Apply to damp or dry hair' },
    price: 24, oldPrice: 0, stock: 90, images: getImages('beauty', 2, 3),
    tags: ['haircare', 'oil']
  },
  {
    categoryName: 'Beauty', name: 'Daily Defense Sunscreen SPF 50', brand: 'Sunveil', sku: 'BTY-SPF50-60ML',
    description: 'Broad-spectrum SPF 50 protection that feels weightless under makeup. No white cast, no greasy residue — just everyday protection.',
    features: ['Broad-spectrum SPF 50', 'No white cast formula', 'Lightweight, non-greasy', 'Water resistant (80 min)', 'Suitable under makeup'],
    specifications: { Volume: '60ml', SPF: '50', 'Water Resistance': '80 minutes', 'Skin Type': 'All types' },
    price: 22, oldPrice: 28, stock: 110, images: getImages('beauty', 3, 3),
    isBestSeller: true, tags: ['sunscreen', 'skincare']
  },

  // ===================== HOME & KITCHEN =====================
  {
    categoryName: 'Home & Kitchen', name: 'PowerBlend Pro Countertop Blender', brand: 'PowerBlend', sku: 'HOM-PBB-1400W',
    description: 'Crush ice, blend smoothies, and puree soups with 1400W of motor power. Variable speed control and a durable BPA-free pitcher.',
    features: ['1400W high-torque motor', 'Variable speed control', '2-liter BPA-free pitcher', 'Pulse function', 'Dishwasher-safe parts'],
    specifications: { Power: '1400W', Capacity: '2L', Speeds: '10 + pulse', Material: 'BPA-free Tritan' },
    price: 89, oldPrice: 119, stock: 45, images: getImages('homeKitchen', 0, 3),
    isBestSeller: true, isFeatured: true, tags: ['blender', 'kitchen']
  },
  {
    categoryName: 'Home & Kitchen', name: 'CrispAir Digital Air Fryer 6L', brand: 'CrispAir', sku: 'HOM-CAF-6L',
    description: 'Enjoy crispy favorites with up to 85% less oil. Digital touch controls and 8 preset cooking programs make healthy meals effortless.',
    features: ['6L large capacity basket', '8 digital preset programs', 'Up to 85% less oil', 'Non-stick dishwasher-safe basket', 'Auto shut-off timer'],
    specifications: { Capacity: '6L', Power: '1700W', Presets: '8', Timer: 'Up to 60 min' },
    price: 99, oldPrice: 129, stock: 55, images: getImages('homeKitchen', 1, 3),
    isNewArrival: true, tags: ['air fryer', 'kitchen']
  },
  {
    categoryName: 'Home & Kitchen', name: 'FrostGuard Stainless Steel Refrigerator', brand: 'FrostGuard', sku: 'HOM-FGR-450L',
    description: 'Spacious French-door refrigerator with adjustable shelving and a built-in water dispenser. Energy-efficient cooling keeps food fresh longer.',
    features: ['450L total capacity', 'French door design', 'Built-in water dispenser', 'Adjustable glass shelving', 'Energy-efficient compressor'],
    specifications: { Capacity: '450L', Type: 'French door', 'Energy Rating': 'A++', Dispenser: 'Water only' },
    price: 1299, oldPrice: 1499, stock: 12, images: getImages('homeKitchen', 2, 3),
    isFeatured: true, tags: ['refrigerator', 'appliance']
  },
  {
    categoryName: 'Home & Kitchen', name: 'ToastMate 2-Slice Toaster', brand: 'ToastMate', sku: 'HOM-TMT-2SL',
    description: 'Perfectly toasted bread every time with 7 browning levels, a wide slot for thick bread, and a removable crumb tray for easy cleaning.',
    features: ['7 browning levels', 'Extra-wide slots', 'Removable crumb tray', 'Reheat and defrost functions', 'Compact stainless design'],
    specifications: { Slots: '2', Power: '850W', 'Browning Levels': '7', Material: 'Stainless steel' },
    price: 39, oldPrice: 49, stock: 75, images: getImages('homeKitchen', 3, 2),
    tags: ['toaster', 'kitchen']
  },

  // ===================== SPORTS =====================
  {
    categoryName: 'Sports', name: 'IronCore Adjustable Dumbbell Set', brand: 'IronCore', sku: 'SPT-ICD-25KG',
    description: 'Replace an entire rack with one pair. Quick-adjust dial lets you change weight in seconds, from 2.5kg to 25kg per dumbbell.',
    features: ['Adjustable from 2.5kg to 25kg', 'Quick-turn dial system', 'Compact storage tray included', 'Durable steel plates', 'Space-saving design'],
    specifications: { 'Weight Range': '2.5-25kg per dumbbell', Adjustment: 'Dial system', Material: 'Steel with rubber coating' },
    price: 249, oldPrice: 299, stock: 20, images: getImages('sports', 0, 3),
    isFeatured: true, isBestSeller: true, tags: ['dumbbells', 'strength']
  },
  {
    categoryName: 'Sports', name: 'FlexFit Yoga Mat with Carry Strap', brand: 'FlexFit', sku: 'SPT-YGM-PUR',
    description: 'Extra-thick cushioning for joint comfort, a non-slip textured surface, and an included carry strap for the studio or the park.',
    features: ['6mm extra-thick cushioning', 'Non-slip textured surface', 'Includes carry strap', 'Lightweight and portable', 'Free of harmful chemicals'],
    specifications: { Thickness: '6mm', Material: 'TPE (eco-friendly)', Dimensions: '183cm x 61cm', Weight: '1.1kg' },
    price: 34, oldPrice: 44, stock: 90, images: getImages('sports', 1, 3),
    isNewArrival: true, tags: ['yoga', 'fitness']
  },
  {
    categoryName: 'Sports', name: 'CardioMax Folding Treadmill', brand: 'CardioMax', sku: 'SPT-CMT-FOLD',
    description: 'Bring the gym home with a space-saving folding treadmill featuring 12 preset programs and a shock-absorbing running deck.',
    features: ['12 preset workout programs', 'Foldable space-saving design', 'Shock-absorbing deck', 'Built-in speakers and display', 'Speeds up to 16km/h'],
    specifications: { 'Max Speed': '16km/h', 'Running Area': '128cm x 43cm', Incline: 'Manual 3-level', 'Max User Weight': '110kg' },
    price: 699, oldPrice: 849, stock: 10, images: getImages('sports', 2, 3),
    isFeatured: true, tags: ['treadmill', 'cardio']
  },
  {
    categoryName: 'Sports', name: 'GripTech Resistance Bands Set', brand: 'GripTech', sku: 'SPT-RBS-5PC',
    description: 'A full-body workout in a bag. Five resistance levels, door anchor, and handles make this set perfect for home or travel training.',
    features: ['5 resistance levels included', 'Door anchor and handles', 'Ankle straps included', 'Carrying bag included', 'Latex-free option available'],
    specifications: { 'Resistance Levels': '5 (light to heavy)', Material: 'Natural latex', Accessories: 'Handles, anchor, ankle straps' },
    price: 29, oldPrice: 39, stock: 100, images: getImages('sports', 3, 2),
    isBestSeller: true, tags: ['resistance bands', 'home gym']
  },

  // ===================== ELECTRONICS (general) =====================
  {
    categoryName: 'Electronics', name: 'SoundWave ANC Wireless Earbuds', brand: 'SoundWave', sku: 'ELC-SWE-BLK',
    description: 'True wireless earbuds with active noise cancellation, rich bass, and a compact charging case for up to 30 hours of total playback.',
    features: ['Active noise cancellation', 'Up to 30 hours total battery', 'IPX5 sweat and splash resistant', 'Touch controls', 'Wireless charging case'],
    specifications: { 'Battery Life': '6h (earbuds) + 24h (case)', Connectivity: 'Bluetooth 5.3', 'Water Resistance': 'IPX5', Charging: 'USB-C / Wireless' },
    price: 129, oldPrice: 169, stock: 80, images: getImages('gaming', 4, 3),
    isFeatured: true, isBestSeller: true, tags: ['earbuds', 'audio']
  },
  {
    categoryName: 'Electronics', name: 'ViewMax 27" 4K Monitor', brand: 'ViewMax', sku: 'ELC-VM27-4K',
    description: 'Crisp 4K resolution and accurate color for creative work, gaming, and productivity, with slim bezels for a multi-monitor setup.',
    features: ['27" 4K UHD resolution', '99% sRGB color accuracy', 'Slim-bezel design', 'HDMI, DisplayPort, USB-C', 'Height and tilt adjustable stand'],
    specifications: { 'Screen Size': '27"', Resolution: '3840x2160', 'Refresh Rate': '60Hz', Ports: 'HDMI, DP, USB-C' },
    price: 379, oldPrice: 449, stock: 25, images: getImages('laptops', 4, 3),
    isNewArrival: true, tags: ['monitor', '4K']
  },
  {
    categoryName: 'Electronics', name: 'PowerBank Slim 20000mAh', brand: 'PowerBank', sku: 'ELC-PBS-20K',
    description: 'Keep your devices charged all day. 20000mAh capacity with fast-charging USB-C and dual USB-A outputs, in a slim travel-friendly design.',
    features: ['20000mAh capacity', 'Fast-charging USB-C PD', 'Dual USB-A outputs', 'LED charge indicator', 'Slim, travel-friendly design'],
    specifications: { Capacity: '20000mAh', Output: 'USB-C PD 20W + 2x USB-A', Input: 'USB-C', Weight: '380g' },
    price: 49, oldPrice: 59, stock: 100, images: getImages('smartphones', 4, 2),
    tags: ['power bank', 'accessories']
  },
  {
    categoryName: 'Electronics', name: 'HomeHub Smart Speaker', brand: 'HomeHub', sku: 'ELC-HHS-GRY',
    description: 'Fill any room with rich, room-filling sound and hands-free voice control for music, smart home devices, and daily questions.',
    features: ['360-degree room-filling sound', 'Built-in voice assistant', 'Smart home device control', 'Multi-room audio support', 'Compact fabric design'],
    specifications: { Connectivity: 'Wi-Fi + Bluetooth', Power: '30W', 'Voice Assistant': 'Built-in', Dimensions: '14cm x 10cm' },
    price: 79, oldPrice: 99, stock: 60, images: getImages('tablets', 4, 2),
    isFlashSale: true, flashSaleEndsAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), tags: ['smart speaker', 'smart home']
  }
];

module.exports = products;
