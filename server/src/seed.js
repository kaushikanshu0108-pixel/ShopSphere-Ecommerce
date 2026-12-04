import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { User, Category, Product } from './models/index.js';

// 12 curated storefront categories with 12 category-matched demo items each.
const catalog = [
  { slug: 'electronics', name: 'Electronics', description: 'Devices and accessories for work, entertainment and everyday life.', image: '/images/categories/electronics.svg', products: [
    { name: 'Wireless Noise-Cancelling Headphones', images: ['/images/products/wireless-noise-cancelling-headphones.svg','/images/products/wireless-noise-cancelling-headphones-detail.svg'] },
    { name: 'Bluetooth Portable Speaker', images: ['/images/products/bluetooth-portable-speaker.svg','/images/products/bluetooth-portable-speaker-detail.svg'] },
    { name: 'Mechanical Gaming Keyboard', images: ['/images/products/mechanical-gaming-keyboard.svg','/images/products/mechanical-gaming-keyboard-detail.svg'] },
    { name: 'Full HD Webcam', images: ['/images/products/full-hd-webcam.svg','/images/products/full-hd-webcam-detail.svg'] },
    { name: 'USB-C Multiport Hub', images: ['/images/products/usb-c-multiport-hub.svg','/images/products/usb-c-multiport-hub-detail.svg'] },
    { name: 'Portable SSD 1TB', images: ['/images/products/portable-ssd-1tb.svg','/images/products/portable-ssd-1tb-detail.svg'] },
    { name: 'Wireless Charging Stand', images: ['/images/products/wireless-charging-stand.svg','/images/products/wireless-charging-stand-detail.svg'] },
    { name: 'Smart LED Desk Lamp', images: ['/images/products/smart-led-desk-lamp.svg','/images/products/smart-led-desk-lamp-detail.svg'] },
    { name: 'Over-Ear Studio Headphones', images: ['/images/products/over-ear-studio-headphones.svg','/images/products/over-ear-studio-headphones-detail.svg'] },
    { name: '20,000mAh Power Bank', images: ['/images/products/20-000mah-power-bank.svg','/images/products/20-000mah-power-bank-detail.svg'] },
    { name: '4K Computer Monitor', images: ['/images/products/4k-computer-monitor.svg','/images/products/4k-computer-monitor-detail.svg'] },
    { name: 'Laptop Cooling Stand', images: ['/images/products/laptop-cooling-stand.svg','/images/products/laptop-cooling-stand-detail.svg'] },
  ] },
  { slug: 'mobiles-accessories', name: 'Mobiles & Accessories', description: 'Smartphones and useful everyday mobile accessories.', image: '/images/categories/mobiles-accessories.svg', products: [
    { name: 'Android Smartphone 128GB', images: ['/images/products/android-smartphone-128gb.svg','/images/products/android-smartphone-128gb-detail.svg'] },
    { name: '5G Smartphone 256GB', images: ['/images/products/5g-smartphone-256gb.svg','/images/products/5g-smartphone-256gb-detail.svg'] },
    { name: 'Protective Phone Case', images: ['/images/products/protective-phone-case.svg','/images/products/protective-phone-case-detail.svg'] },
    { name: 'Tempered Glass Screen Guard', images: ['/images/products/tempered-glass-screen-guard.svg','/images/products/tempered-glass-screen-guard-detail.svg'] },
    { name: 'Fast USB-C Wall Charger', images: ['/images/products/fast-usb-c-wall-charger.svg','/images/products/fast-usb-c-wall-charger-detail.svg'] },
    { name: 'Braided USB-C Cable', images: ['/images/products/braided-usb-c-cable.svg','/images/products/braided-usb-c-cable-detail.svg'] },
    { name: 'Magnetic Wireless Charger', images: ['/images/products/magnetic-wireless-charger.svg','/images/products/magnetic-wireless-charger-detail.svg'] },
    { name: 'Adjustable Phone Stand', images: ['/images/products/adjustable-phone-stand.svg','/images/products/adjustable-phone-stand-detail.svg'] },
    { name: 'Bluetooth Selfie Remote', images: ['/images/products/bluetooth-selfie-remote.svg','/images/products/bluetooth-selfie-remote-detail.svg'] },
    { name: 'Car Phone Holder', images: ['/images/products/car-phone-holder.svg','/images/products/car-phone-holder-detail.svg'] },
    { name: 'Dual-Port Travel Adapter', images: ['/images/products/dual-port-travel-adapter.svg','/images/products/dual-port-travel-adapter-detail.svg'] },
    { name: 'Smartphone Camera Lens Kit', images: ['/images/products/smartphone-camera-lens-kit.svg','/images/products/smartphone-camera-lens-kit-detail.svg'] },
  ] },
  { slug: 'mens-fashion', name: 'Men’s Fashion', description: 'Everyday clothing, essentials and smart casual styles for men.', image: '/images/categories/mens-fashion.svg', products: [
    { name: 'Classic Cotton Crew T-Shirt', images: ['/images/products/classic-cotton-crew-t-shirt.svg','/images/products/classic-cotton-crew-t-shirt-detail.svg'] },
    { name: 'Oxford Casual Shirt', images: ['/images/products/oxford-casual-shirt.svg','/images/products/oxford-casual-shirt-detail.svg'] },
    { name: 'Slim Fit Chino Trousers', images: ['/images/products/slim-fit-chino-trousers.svg','/images/products/slim-fit-chino-trousers-detail.svg'] },
    { name: 'Lightweight Zip Hoodie', images: ['/images/products/lightweight-zip-hoodie.svg','/images/products/lightweight-zip-hoodie-detail.svg'] },
    { name: 'Denim Trucker Jacket', images: ['/images/products/denim-trucker-jacket.svg','/images/products/denim-trucker-jacket-detail.svg'] },
    { name: 'Everyday Polo Shirt', images: ['/images/products/everyday-polo-shirt.svg','/images/products/everyday-polo-shirt-detail.svg'] },
    { name: 'Relaxed Fit Jeans', images: ['/images/products/relaxed-fit-jeans.svg','/images/products/relaxed-fit-jeans-detail.svg'] },
    { name: 'Textured Knit Sweater', images: ['/images/products/textured-knit-sweater.svg','/images/products/textured-knit-sweater-detail.svg'] },
    { name: 'Casual Linen Shirt', images: ['/images/products/casual-linen-shirt.svg','/images/products/casual-linen-shirt-detail.svg'] },
    { name: 'Tailored Blazer', images: ['/images/products/tailored-blazer.svg','/images/products/tailored-blazer-detail.svg'] },
    { name: 'Cotton Jogger Pants', images: ['/images/products/cotton-jogger-pants.svg','/images/products/cotton-jogger-pants-detail.svg'] },
    { name: 'Everyday Bomber Jacket', images: ['/images/products/everyday-bomber-jacket.svg','/images/products/everyday-bomber-jacket-detail.svg'] },
  ] },
  { slug: 'womens-fashion', name: 'Women’s Fashion', description: 'Modern wardrobe essentials, casualwear and occasion styles.', image: '/images/categories/womens-fashion.svg', products: [
    { name: 'Everyday Cotton T-Shirt', images: ['/images/products/everyday-cotton-t-shirt.svg','/images/products/everyday-cotton-t-shirt-detail.svg'] },
    { name: 'Floral Midi Dress', images: ['/images/products/floral-midi-dress.svg','/images/products/floral-midi-dress-detail.svg'] },
    { name: 'High-Waist Straight Jeans', images: ['/images/products/high-waist-straight-jeans.svg','/images/products/high-waist-straight-jeans-detail.svg'] },
    { name: 'Relaxed Linen Blouse', images: ['/images/products/relaxed-linen-blouse.svg','/images/products/relaxed-linen-blouse-detail.svg'] },
    { name: 'Classic Cardigan', images: ['/images/products/classic-cardigan.svg','/images/products/classic-cardigan-detail.svg'] },
    { name: 'Pleated Casual Skirt', images: ['/images/products/pleated-casual-skirt.svg','/images/products/pleated-casual-skirt-detail.svg'] },
    { name: 'Lightweight Summer Dress', images: ['/images/products/lightweight-summer-dress.svg','/images/products/lightweight-summer-dress-detail.svg'] },
    { name: 'Oversized Sweatshirt', images: ['/images/products/oversized-sweatshirt.svg','/images/products/oversized-sweatshirt-detail.svg'] },
    { name: 'Tailored Wide-Leg Trousers', images: ['/images/products/tailored-wide-leg-trousers.svg','/images/products/tailored-wide-leg-trousers-detail.svg'] },
    { name: 'Soft Knit Top', images: ['/images/products/soft-knit-top.svg','/images/products/soft-knit-top-detail.svg'] },
    { name: 'Denim Jacket', images: ['/images/products/denim-jacket.svg','/images/products/denim-jacket-detail.svg'] },
    { name: 'Everyday Leggings', images: ['/images/products/everyday-leggings.svg','/images/products/everyday-leggings-detail.svg'] },
  ] },
  { slug: 'footwear', name: 'Footwear', description: 'Comfortable shoes for everyday wear, sport and occasions.', image: '/images/categories/footwear.svg', products: [
    { name: 'Everyday Running Sneakers', images: ['/images/products/everyday-running-sneakers.svg','/images/products/everyday-running-sneakers-detail.svg'] },
    { name: 'Classic White Trainers', images: ['/images/products/classic-white-trainers.svg','/images/products/classic-white-trainers-detail.svg'] },
    { name: 'Lightweight Walking Shoes', images: ['/images/products/lightweight-walking-shoes.svg','/images/products/lightweight-walking-shoes-detail.svg'] },
    { name: 'Canvas High-Top Sneakers', images: ['/images/products/canvas-high-top-sneakers.svg','/images/products/canvas-high-top-sneakers-detail.svg'] },
    { name: 'Comfort Slide Sandals', images: ['/images/products/comfort-slide-sandals.svg','/images/products/comfort-slide-sandals-detail.svg'] },
    { name: 'Casual Leather Loafers', images: ['/images/products/casual-leather-loafers.svg','/images/products/casual-leather-loafers-detail.svg'] },
    { name: 'Training Cross-Trainers', images: ['/images/products/training-cross-trainers.svg','/images/products/training-cross-trainers-detail.svg'] },
    { name: 'Minimal Court Sneakers', images: ['/images/products/minimal-court-sneakers.svg','/images/products/minimal-court-sneakers-detail.svg'] },
    { name: 'Everyday Ankle Boots', images: ['/images/products/everyday-ankle-boots.svg','/images/products/everyday-ankle-boots-detail.svg'] },
    { name: 'Cushioned Sports Shoes', images: ['/images/products/cushioned-sports-shoes.svg','/images/products/cushioned-sports-shoes-detail.svg'] },
    { name: 'Canvas Slip-On Shoes', images: ['/images/products/canvas-slip-on-shoes.svg','/images/products/canvas-slip-on-shoes-detail.svg'] },
    { name: 'Classic Casual Trainers', images: ['/images/products/classic-casual-trainers.svg','/images/products/classic-casual-trainers-detail.svg'] },
  ] },
  { slug: 'beauty-personal-care', name: 'Beauty & Personal Care', description: 'Personal care, skincare and beauty essentials.', image: '/images/categories/beauty-personal-care.svg', products: [
    { name: 'Hydrating Face Serum', images: ['/images/products/hydrating-face-serum.svg','/images/products/hydrating-face-serum-detail.svg'] },
    { name: 'Daily Face Moisturizer', images: ['/images/products/daily-face-moisturizer.svg','/images/products/daily-face-moisturizer-detail.svg'] },
    { name: 'Gentle Foaming Cleanser', images: ['/images/products/gentle-foaming-cleanser.svg','/images/products/gentle-foaming-cleanser-detail.svg'] },
    { name: 'SPF 50 Sunscreen Lotion', images: ['/images/products/spf-50-sunscreen-lotion.svg','/images/products/spf-50-sunscreen-lotion-detail.svg'] },
    { name: 'Nourishing Hair Shampoo', images: ['/images/products/nourishing-hair-shampoo.svg','/images/products/nourishing-hair-shampoo-detail.svg'] },
    { name: 'Repairing Hair Conditioner', images: ['/images/products/repairing-hair-conditioner.svg','/images/products/repairing-hair-conditioner-detail.svg'] },
    { name: 'Vitamin C Skincare Set', images: ['/images/products/vitamin-c-skincare-set.svg','/images/products/vitamin-c-skincare-set-detail.svg'] },
    { name: 'Body Lotion with Shea Butter', images: ['/images/products/body-lotion-with-shea-butter.svg','/images/products/body-lotion-with-shea-butter-detail.svg'] },
    { name: 'Reusable Makeup Brush Set', images: ['/images/products/reusable-makeup-brush-set.svg','/images/products/reusable-makeup-brush-set-detail.svg'] },
    { name: 'Overnight Face Mask', images: ['/images/products/overnight-face-mask.svg','/images/products/overnight-face-mask-detail.svg'] },
    { name: 'Lip Care Duo', images: ['/images/products/lip-care-duo.svg','/images/products/lip-care-duo-detail.svg'] },
    { name: 'Travel Skincare Essentials', images: ['/images/products/travel-skincare-essentials.svg','/images/products/travel-skincare-essentials-detail.svg'] },
  ] },
  { slug: 'home-kitchen', name: 'Home & Kitchen', description: 'Useful kitchen tools and home essentials for daily living.', image: '/images/categories/home-kitchen.svg', products: [
    { name: 'Non-Stick Cookware Set', images: ['/images/products/non-stick-cookware-set.svg','/images/products/non-stick-cookware-set-detail.svg'] },
    { name: 'Stainless Steel Water Kettle', images: ['/images/products/stainless-steel-water-kettle.svg','/images/products/stainless-steel-water-kettle-detail.svg'] },
    { name: 'Ceramic Dinnerware Set', images: ['/images/products/ceramic-dinnerware-set.svg','/images/products/ceramic-dinnerware-set-detail.svg'] },
    { name: 'Glass Food Storage Set', images: ['/images/products/glass-food-storage-set.svg','/images/products/glass-food-storage-set-detail.svg'] },
    { name: 'Digital Kitchen Scale', images: ['/images/products/digital-kitchen-scale.svg','/images/products/digital-kitchen-scale-detail.svg'] },
    { name: 'Compact Toaster', images: ['/images/products/compact-toaster.svg','/images/products/compact-toaster-detail.svg'] },
    { name: 'Hand Blender Set', images: ['/images/products/hand-blender-set.svg','/images/products/hand-blender-set-detail.svg'] },
    { name: 'Insulated Travel Mug', images: ['/images/products/insulated-travel-mug.svg','/images/products/insulated-travel-mug-detail.svg'] },
    { name: 'Bamboo Cutting Board', images: ['/images/products/bamboo-cutting-board.svg','/images/products/bamboo-cutting-board-detail.svg'] },
    { name: 'Cotton Kitchen Towel Set', images: ['/images/products/cotton-kitchen-towel-set.svg','/images/products/cotton-kitchen-towel-set-detail.svg'] },
    { name: 'Air-Tight Spice Jars', images: ['/images/products/air-tight-spice-jars.svg','/images/products/air-tight-spice-jars-detail.svg'] },
    { name: 'Multi-Purpose Serving Tray', images: ['/images/products/multi-purpose-serving-tray.svg','/images/products/multi-purpose-serving-tray-detail.svg'] },
  ] },
  { slug: 'furniture', name: 'Furniture', description: 'Functional furniture for living rooms, bedrooms and workspaces.', image: '/images/categories/furniture.svg', products: [
    { name: 'Compact Study Desk', images: ['/images/products/compact-study-desk.svg','/images/products/compact-study-desk-detail.svg'] },
    { name: 'Ergonomic Office Chair', images: ['/images/products/ergonomic-office-chair.svg','/images/products/ergonomic-office-chair-detail.svg'] },
    { name: 'Two-Door Storage Cabinet', images: ['/images/products/two-door-storage-cabinet.svg','/images/products/two-door-storage-cabinet-detail.svg'] },
    { name: 'Minimal Bedside Table', images: ['/images/products/minimal-bedside-table.svg','/images/products/minimal-bedside-table-detail.svg'] },
    { name: 'Open Bookshelf', images: ['/images/products/open-bookshelf.svg','/images/products/open-bookshelf-detail.svg'] },
    { name: 'Modern Coffee Table', images: ['/images/products/modern-coffee-table.svg','/images/products/modern-coffee-table-detail.svg'] },
    { name: 'Accent Lounge Chair', images: ['/images/products/accent-lounge-chair.svg','/images/products/accent-lounge-chair-detail.svg'] },
    { name: 'Compact Shoe Rack', images: ['/images/products/compact-shoe-rack.svg','/images/products/compact-shoe-rack-detail.svg'] },
    { name: 'Upholstered Dining Chair', images: ['/images/products/upholstered-dining-chair.svg','/images/products/upholstered-dining-chair-detail.svg'] },
    { name: 'Floating Wall Shelf', images: ['/images/products/floating-wall-shelf.svg','/images/products/floating-wall-shelf-detail.svg'] },
    { name: 'Three-Drawer Dresser', images: ['/images/products/three-drawer-dresser.svg','/images/products/three-drawer-dresser-detail.svg'] },
    { name: 'Small Space Side Table', images: ['/images/products/small-space-side-table.svg','/images/products/small-space-side-table-detail.svg'] },
  ] },
  { slug: 'sports-fitness', name: 'Sports & Fitness', description: 'Training equipment and active lifestyle accessories.', image: '/images/categories/sports-fitness.svg', products: [
    { name: 'Performance Yoga Mat', images: ['/images/products/performance-yoga-mat.svg','/images/products/performance-yoga-mat-detail.svg'] },
    { name: 'Adjustable Dumbbell Pair', images: ['/images/products/adjustable-dumbbell-pair.svg','/images/products/adjustable-dumbbell-pair-detail.svg'] },
    { name: 'Resistance Band Set', images: ['/images/products/resistance-band-set.svg','/images/products/resistance-band-set-detail.svg'] },
    { name: 'Stainless Sports Bottle', images: ['/images/products/stainless-sports-bottle.svg','/images/products/stainless-sports-bottle-detail.svg'] },
    { name: 'Training Gloves', images: ['/images/products/training-gloves.svg','/images/products/training-gloves-detail.svg'] },
    { name: 'Jump Rope with Bearings', images: ['/images/products/jump-rope-with-bearings.svg','/images/products/jump-rope-with-bearings-detail.svg'] },
    { name: 'Foam Muscle Roller', images: ['/images/products/foam-muscle-roller.svg','/images/products/foam-muscle-roller-detail.svg'] },
    { name: 'Compact Gym Duffel Bag', images: ['/images/products/compact-gym-duffel-bag.svg','/images/products/compact-gym-duffel-bag-detail.svg'] },
    { name: 'Push-Up Board', images: ['/images/products/push-up-board.svg','/images/products/push-up-board-detail.svg'] },
    { name: 'Exercise Mat', images: ['/images/products/exercise-mat.svg','/images/products/exercise-mat-detail.svg'] },
    { name: 'Running Waist Pack', images: ['/images/products/running-waist-pack.svg','/images/products/running-waist-pack-detail.svg'] },
    { name: 'Workout Shaker Bottle', images: ['/images/products/workout-shaker-bottle.svg','/images/products/workout-shaker-bottle-detail.svg'] },
  ] },
  { slug: 'books-stationery', name: 'Books & Stationery', description: 'Study supplies, notebooks and desk essentials.', image: '/images/categories/books-stationery.svg', products: [
    { name: 'Hardcover Ruled Notebook Set', images: ['/images/products/hardcover-ruled-notebook-set.svg','/images/products/hardcover-ruled-notebook-set-detail.svg'] },
    { name: 'Daily Study Planner', images: ['/images/products/daily-study-planner.svg','/images/products/daily-study-planner-detail.svg'] },
    { name: 'Premium Sketchbook', images: ['/images/products/premium-sketchbook.svg','/images/products/premium-sketchbook-detail.svg'] },
    { name: 'Gel Pen Set', images: ['/images/products/gel-pen-set.svg','/images/products/gel-pen-set-detail.svg'] },
    { name: 'Highlighter Pack', images: ['/images/products/highlighter-pack.svg','/images/products/highlighter-pack-detail.svg'] },
    { name: 'Desk Organizer Tray', images: ['/images/products/desk-organizer-tray.svg','/images/products/desk-organizer-tray-detail.svg'] },
    { name: 'Academic File Folder Set', images: ['/images/products/academic-file-folder-set.svg','/images/products/academic-file-folder-set-detail.svg'] },
    { name: 'Sticky Notes Collection', images: ['/images/products/sticky-notes-collection.svg','/images/products/sticky-notes-collection-detail.svg'] },
    { name: 'A4 Drawing Paper Pad', images: ['/images/products/a4-drawing-paper-pad.svg','/images/products/a4-drawing-paper-pad-detail.svg'] },
    { name: 'Minimal Desk Calendar', images: ['/images/products/minimal-desk-calendar.svg','/images/products/minimal-desk-calendar-detail.svg'] },
    { name: 'Book Reading Stand', images: ['/images/products/book-reading-stand.svg','/images/products/book-reading-stand-detail.svg'] },
    { name: 'Pencil Case Organizer', images: ['/images/products/pencil-case-organizer.svg','/images/products/pencil-case-organizer-detail.svg'] },
  ] },
  { slug: 'toys-games', name: 'Toys & Games', description: 'Creative play, puzzles and family game-night favourites.', image: '/images/categories/toys-games.svg', products: [
    { name: 'Creative Building Blocks', images: ['/images/products/creative-building-blocks.svg','/images/products/creative-building-blocks-detail.svg'] },
    { name: 'Jigsaw Puzzle 500 Pieces', images: ['/images/products/jigsaw-puzzle-500-pieces.svg','/images/products/jigsaw-puzzle-500-pieces-detail.svg'] },
    { name: 'Strategy Board Game', images: ['/images/products/strategy-board-game.svg','/images/products/strategy-board-game-detail.svg'] },
    { name: 'Plush Teddy Bear', images: ['/images/products/plush-teddy-bear.svg','/images/products/plush-teddy-bear-detail.svg'] },
    { name: 'Wooden Shape Sorter', images: ['/images/products/wooden-shape-sorter.svg','/images/products/wooden-shape-sorter-detail.svg'] },
    { name: 'Art & Craft Activity Kit', images: ['/images/products/art-craft-activity-kit.svg','/images/products/art-craft-activity-kit-detail.svg'] },
    { name: 'Remote Control Toy Car', images: ['/images/products/remote-control-toy-car.svg','/images/products/remote-control-toy-car-detail.svg'] },
    { name: 'Magnetic Drawing Board', images: ['/images/products/magnetic-drawing-board.svg','/images/products/magnetic-drawing-board-detail.svg'] },
    { name: 'Family Card Game', images: ['/images/products/family-card-game.svg','/images/products/family-card-game-detail.svg'] },
    { name: 'Beginner Science Kit', images: ['/images/products/beginner-science-kit.svg','/images/products/beginner-science-kit-detail.svg'] },
    { name: 'Mini Tabletop Game', images: ['/images/products/mini-tabletop-game.svg','/images/products/mini-tabletop-game-detail.svg'] },
    { name: 'Colouring Book Set', images: ['/images/products/colouring-book-set.svg','/images/products/colouring-book-set-detail.svg'] },
  ] },
  { slug: 'grocery', name: 'Grocery & Gourmet', description: 'Pantry staples, beverages and everyday packaged foods.', image: '/images/categories/grocery.svg', products: [
    { name: 'Premium Ground Coffee', images: ['/images/products/premium-ground-coffee.svg','/images/products/premium-ground-coffee-detail.svg'] },
    { name: 'Organic Green Tea Bags', images: ['/images/products/organic-green-tea-bags.svg','/images/products/organic-green-tea-bags-detail.svg'] },
    { name: 'Rolled Breakfast Oats', images: ['/images/products/rolled-breakfast-oats.svg','/images/products/rolled-breakfast-oats-detail.svg'] },
    { name: 'Mixed Nuts Snack Pack', images: ['/images/products/mixed-nuts-snack-pack.svg','/images/products/mixed-nuts-snack-pack-detail.svg'] },
    { name: 'Raw Forest Honey', images: ['/images/products/raw-forest-honey.svg','/images/products/raw-forest-honey-detail.svg'] },
    { name: 'Wholegrain Pasta Pack', images: ['/images/products/wholegrain-pasta-pack.svg','/images/products/wholegrain-pasta-pack-detail.svg'] },
    { name: 'Crunchy Peanut Butter', images: ['/images/products/crunchy-peanut-butter.svg','/images/products/crunchy-peanut-butter-detail.svg'] },
    { name: 'Dark Chocolate Bar Pack', images: ['/images/products/dark-chocolate-bar-pack.svg','/images/products/dark-chocolate-bar-pack-detail.svg'] },
    { name: 'Basmati Rice 5kg', images: ['/images/products/basmati-rice-5kg.svg','/images/products/basmati-rice-5kg-detail.svg'] },
    { name: 'Dried Fruit Medley', images: ['/images/products/dried-fruit-medley.svg','/images/products/dried-fruit-medley-detail.svg'] },
    { name: 'Herbal Infusion Tea', images: ['/images/products/herbal-infusion-tea.svg','/images/products/herbal-infusion-tea-detail.svg'] },
    { name: 'Extra Virgin Olive Oil', images: ['/images/products/extra-virgin-olive-oil.svg','/images/products/extra-virgin-olive-oil-detail.svg'] },
  ] },
];
// Product-matched artwork is bundled locally; no external image service is needed.
const productImageUrls = (productName) => {
  const productSlug = slugify(productName);
  return [
    `/images/products/${productSlug}.svg`,
    `/images/products/${productSlug}-detail.svg`
  ];
};

const slugify = value => String(value).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 90);
await connectDB();
try {
  const activeSlugs = catalog.map(c => c.slug);
  // Hide legacy seeded categories from the storefront without deleting category or customer records.
  const legacySlugs = ['fashion','home-living','beauty','sports','accessories','books-stationery','gaming','kitchen-dining','toys-baby','grocery','pet-supplies','travel','automotive'];
  await Category.updateMany({ slug: { $in: legacySlugs.filter(s => !activeSlugs.includes(s)) } }, { $set: { active: false } });
  const categoryDocs = new Map();
  for (const c of catalog) {
    const doc = await Category.findOneAndUpdate({ slug: c.slug }, { $set: { name: c.name, slug: c.slug, description: c.description, image: c.image, active: true } }, { upsert: true, new: true, setDefaultsOnInsert: true });
    categoryDocs.set(c.slug, doc);
  }
  // Retire only the previous generated SS-<category>-<number> sample rows; never delete users, carts, wishlists, reviews or orders.
  await Product.updateMany({ sku: /^SS-[A-Z0-9]{1,5}-\d{3}$/ }, { $set: { active: false } });
  let imported = 0;
  for (const [ci, c] of catalog.entries()) {
    const category = categoryDocs.get(c.slug);
    for (const [pi, item] of c.products.entries()) {
      const externalId = `${c.slug}-${String(pi+1).padStart(2,'0')}`;
      const price = 499 + ((ci * 617 + pi * 283) % 14500);
      const slug = `${c.slug}-${slugify(item.name)}`;
      await Product.findOneAndUpdate({ source: 'shopsphere-demo', externalId }, { $set: { name: item.name, slug, description: `${item.name} is part of our ${c.name} collection. This is demonstration catalogue content for the ShopSphere academic project. Check product specifications and availability with the store administrator.`, price, compareAtPrice: Math.round(price * 1.18), images: productImageUrls(item.name), category: category._id, brand: ['Everyday Studio','Nova Living','Urban Select','Northline','Casa & Co','Vertex'][((ci+pi)%6)], stock: 12 + ((ci*13+pi*7)%68), sku: `SS-${c.slug.toUpperCase().replace(/[^A-Z]/g,'').slice(0,5)}-${String(pi+1).padStart(3,'0')}`, source: 'shopsphere-demo', externalId, featured: pi < 2, active: true, rating: 4.0 + ((ci+pi)%10)/10, numReviews: 0 } }, { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true });
      imported++;
    }
  }
  const email = (process.env.ADMIN_EMAIL || 'admin@shopsphere.demo').toLowerCase();
  const existingAdmin = await User.findOne({ email }).select('+password');
  if (!existingAdmin) await User.create({ name: process.env.ADMIN_NAME || 'ShopSphere Admin', email, password: await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@12345', 12), role: 'admin' });
  else if (existingAdmin.role !== 'admin') { existingAdmin.role = 'admin'; await existingAdmin.save(); }
  console.log(`Catalogue ready: ${catalog.length} categories, ${imported} demo products (12 per category).`);
  console.log('Existing users, carts, wishlists, orders and reviews were not deleted or reset.');
} finally { await mongoose.disconnect(); }
