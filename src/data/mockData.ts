/* ==========================================================
   Mock B2B Wholesale Data — Velmora Vintage Portfolio Prototype
   Sample data only — no real client info, orders, or production URLs
   ========================================================== */

/* Product catalog data */
export const mockProducts = [
  { id: 1, name: 'Vintage Floral Dress', price: 45, category: 'Clothing', stock: 12, sold: 38 },
  { id: 2, name: 'Silk Scarf - Black', price: 28, category: 'Accessories', stock: 24, sold: 15 },
  { id: 3, name: 'Leather Boots Brown', price: 89, category: 'Footwear', stock: 8, sold: 12 },
  { id: 4, name: 'Wool Coat Beige', price: 125, category: 'Clothing', stock: 3, sold: 21 },
  { id: 5, name: 'Vintage Denim Jacket', price: 78, category: 'Clothing', stock: 15, sold: 42 },
  { id: 6, name: 'Silk Blouse Cream', price: 62, category: 'Clothing', stock: 20, sold: 28 },
  { id: 7, name: 'Leather Messenger Bag', price: 115, category: 'Accessories', stock: 6, sold: 9 },
  { id: 8, name: 'Wool Scarf Checkered', price: 38, category: 'Accessories', stock: 18, sold: 34 },
]

/* Bundles data — curated multi-piece wholesale packages */
export const mockBundles = [
  { id: 1, name: 'Retailer Starter Pack', price: 280, category: 'Bundle', pieces: 5, minOrder: 1 },
  { id: 2, name: 'Boutique Essentials', price: 420, category: 'Bundle', pieces: 8, minOrder: 2 },
  { id: 3, name: 'Seasonal Collection', price: 650, category: 'Bundle', pieces: 12, minOrder: 1 },
  { id: 4, name: 'Premium Vintage', price: 380, category: 'Bundle', pieces: 6, minOrder: 1 },
]

/* Shipping carriers */
export const mockShippingCarriers = ['DHL', 'UPS', 'FedEx', 'DPD', 'TNT']

/* Payment methods */
export const mockPaymentMethods = ['Western Union', 'MoneyGram', 'Payoneer', 'Remitly', 'Revolt']

/* Sample inquiry data */
export const mockInquiry = {
  id: 1,
  name: '',
  email: '',
  company: '',
  inquiry: '',
  createdAt: new Date(),
}