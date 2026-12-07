import React, { useState, useEffect } from 'react'
import { BrowserRouter, Route, Routes, Link, useLocation } from 'react-router-dom'
import { Shield, Folder, Layout, Settings, Trash2, Search, Mail, Phone, MessageCircle, ShoppingBag, Package, DollarSign, Users, Clock, LogOut } from 'lucide-react'

import { mockProducts, mockBundles, mockShippingCarriers, mockPaymentMethods } from './data/mockData'

/* ==========================================================
   TOP BANNER — Privacy & Security notice
   ========================================================== */
const TopBanner: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-bg/90 border-b border-line/50 backdrop-blur-sm">
      <div className="max-w-[1400px] mx-auto px-5 py-2 text-[12px] text-faint text-center">
        <span className="font-medium">Interactive Portfolio Prototype — Sample Data</span>
        &nbsp;|&nbsp;
        <span>No real client data, orders, or production URLs are included.</span>
      </div>
    </div>
  )
}

/* ==========================================================
   NAVBAR — Storefront header with Bundles, Shipping, Payments
   ========================================================== */
const StoreNav: React.FC<{ setInquiryOpen: React.Dispatch<React.SetStateAction<boolean>>; setProductsOpen: React.Dispatch<React.SetStateAction<boolean>>; setBundlesOpen: React.Dispatch<React.SetStateAction<boolean>> }> = ({ setInquiryOpen, setProductsOpen, setBundlesOpen }) => {
  const [scrollY, setScrollY] = useState(0)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrollY(y > 120 ? y : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-40',
        'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        scrollY < 120 && '-translate-y-full',
      ].join(' ')}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="font-medium text-[15px] tracking-tight">
          Velmora Vintage
        </Link>

        <nav className="hidden sm:Block items-center gap-8">
          <a href="/#work" className="link-draw text-[14px] text-fg hover:text-bg transition-colors">
            Work
          </a>
          <a href="/about" className="text-[14px] hover:text-fg transition-colors">
            About
          </a>
          <a href="/contact" className="text-[14px] hover:text-fg transition-colors">
            Contact
          </a>
        </nav>

        {/* Inquiry CTA button */}
        <button
          onClick={() => setInquiryOpen?.(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-accent bg-accent px-4 py-2 text-[13px] font-medium text-bg hover:bg-fg hover:text-accent transition-colors"
        >
          Inquiry
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 6l-10 10-5-7-5 7-10-10 5-7 5 7 10-10 5 7-10-10z" />
          </svg>
        </button>
      </div>
    </header>
  )
}

/* ==========================================================
   HERO SECTION
   ========================================================== */
const Hero: React.FC<{ setProductsOpen: React.Dispatch<React.SetStateAction<boolean>>; setBundlesOpen: React.Dispatch<React.SetStateAction<boolean>> }> = ({ setProductsOpen, setBundlesOpen }) => {
  return (
    <section id="hero" className="min-h-[60vh] relative overflow-hidden pt-20 pb-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-1/4 -translate-x-1/2 -translate-y-1/2 w-[600] h-[600] bg-surface-2/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 text-center">
        <div className="inline-flex items-center gap-2 mb-6">
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-accent bg-accent/10">
            NEW COLLECTION
          </span>
        </div>

        <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-none mb-4">
          Timeless Elegance<br />
          Wholesale Vintage
        </h1>

        <p className="text-[18px] text-faint max-w-2xl mx-auto mb-8">
          Premium vintage apparel for boutique retailers and fashion brands. Curated collections from around the world.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setProductsOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-line px-6 py-3 text-[13px] font-medium text-fg hover:bg-fg hover:text-bg transition-colors"
          >
            Browse Collection
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <button
            onClick={() => setBundlesOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-line px-6 py-3 text-[13px] font-medium text-muted hover:text-fg transition-colors"
          >
            View Bundles
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   PRODUCTS CATALOG GRID
   ========================================================== */
const ProductsCatalog: React.FC = () => {
  return (
    <section id="products" className="py-24 sm:py-32 relative">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start mb-8">
          <div>
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-accent bg-accent/10">
              New Arrivals
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2">
              Product Catalog
            </h2>
            <p className="text-[13px] text-faint mt-1">
              Wholesale vintage apparel for your boutique
            </p>
          </div>

          <div className="hidden sm:block">
            <input
              type="text"
              placeholder="Search products..."
              className="w-64 rounded-lg border border-line px-4 py-2 text-[13px] focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {mockProducts.map((product) => (
            <div
              key={product.id}
              className="bg-surface-2/60 rounded-lg p-5 border border-line hover:border-accent transition-colors cursor-pointer group"
            >
              <div className="aspect-square rounded-md overflow-hidden mb-4">
                <div
                  className="w-full h-full bg-line/40 flex items-center justify-center"
                  style={{ backgroundImage: `url('/placeholder.svg?height=300&width=400')` }}
                >
                  <span className="text-[11px] text-faint">{product.category}</span>
                </div>
              </div>

              <div>
                <h3 className="font-display font-medium line-clamp-2">{product.name}</h3>
                <p className="text-[13px] mt-2">
                  <span className="font-semibold">${product.price}</span>
                  <span className="mx-2 text-faint">·</span>
                  <span className="text-[11px] text-faint">{product.stock} in stock</span>
                </p>
                <p className="text-[11px] text-faint">{product.category}</p>
              </div>

              <div className="mt-3 text-right">
                <p className="font-semibold text-accent">{product.sold} sold</p>
                <p className="text-[10px] text-faint">{product.id % 5 === 0 ? 'Best seller' : ''}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   BUNDLES CATALOG
   ========================================================== */
const BundlesCatalog: React.FC = () => {
  return (
    <section id="bundles" className="py-24 sm:py-32 relative">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start mb-8">
          <div>
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-accent bg-accent/10">
              Exclusive Bundles
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2">
              Curated Bundles
            </h2>
            <p className="text-[13px] text-faint mt-1">
              Multi-piece wholesale packages
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {mockBundles.map((bundle) => (
            <div
              key={bundle.id}
              className="bg-surface-2/60 rounded-lg p-6 border border-line hover:border-accent transition-colors cursor-pointer group"
            >
              <div className="aspect-square rounded-md overflow-hidden mb-5">
                <div
                  className="w-full h-full bg-line/40 flex items-center justify-center"
                  style={{ backgroundImage: `url('/placeholder.svg?height=300&width=400')` }}
                >
                  <span className="text-[11px] text-faint">{bundle.category}</span>
                </div>
              </div>

              <h3 className="font-display font-medium line-clamp-2">{bundle.name}</h3>

              <div className="mt-4 pt-4 border-t border-line">
                <p className="text-[13px] font-medium">{bundle.price}</p>
                <p className="text-[11px] text-faint">{bundle.pieces} pieces · {bundle.category}</p>
              </div>

              <div className="mt-3">
                <p className="text-[12px] font-medium text-faint">
                  Min. order: {bundle.minOrder}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   SHIPPING CARRIERS
   ========================================================== */
const ShippingSection: React.FC = () => {
  return (
    <section id="shipping" className="py-24 sm:py-32 relative">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-accent bg-accent/10">
            Worldwide Shipping
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl">
            Shipping Carriers
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {mockShippingCarriers.map((carrier) => (
            <div
              key={carrier}
              className="flex flex-col items-center gap-2 rounded-lg border border-line py-3 px-4 text-center"
            >
              <span className="text-[24px] font-bold text-fg">{carrier}</span>
              <p className="text-[11px] text-faint">{carrier}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   PAYMENT METHODS
   ========================================================== */
const PaymentSection: React.FC = () => {
  return (
    <section id="payment" className="py-24 sm:py-32 relative">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-accent bg-accent/10">
            Secure Payment
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl">
            Payment Methods
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
          {mockPaymentMethods.map((method) => (
            <div
              key={method}
              className="flex flex-col items-center gap-2 rounded-lg border border-line py-3 px-4 text-center"
            >
              <span className="text-[20px] font-bold text-fg">{method}</span>
              <p className="text-[11px] text-faint">{method}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   INQUIRY MODAL COMPONENT
   ========================================================== */
const InquiryModalComponent: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    inquiry: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setOpen(false)
    setForm({
      name: '',
      email: '',
      company: '',
      inquiry: '',
    })
    alert('Thank you for your inquiry! We will contact you within 2 business days.')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 hidden items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-bg/95 backdrop-blur-sm rounded-lg border p-6 sm:p-8 max-w-md w-full transform scale-95 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        role="document"
      >
        <h2 id="modal-title" className="font-display font-bold text-2xl sm:text-3xl mb-4">
          Send Us an Inquiry
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[13px] text-faint mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-line px-4 py-3 text-[14px] focus:border-accent focus:outline-none"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="block text-[13px] text-faint mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-line px-4 py-3 text-[14px] focus:border-accent focus:outline-none"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-[13px] text-faint mb-2">Company / Boutique Name</label>
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              className="w-full rounded-lg border border-line px-4 py-3 text-[14px] focus:border-accent focus:outline-none"
              placeholder="Your boutique name"
            />
          </div>

          <div>
            <label className="block text-[13px] text-faint mb-2">Inquiry Details</label>
            <textarea
              name="inquiry"
              value={form.inquiry}
              onChange={handleChange as any}
              rows={3}
              required
              className="w-full rounded-lg border border-line px-4 py-3 text-[14px] resize-none focus:border-accent focus:outline-none"
              placeholder="Describe your inquiry... wholesale quantity, product interest, delivery timeline..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg border border-accent bg-accent px-6 py-3 text-[14px] font-medium text-bg hover:bg-fg hover:text-accent transition-colors"
          >
            Send Inquiry
          </button>
        </form>
      </div>
    </div>
  )
}

/* ==========================================================
   FLOATING ADMIN BUTTON
   ========================================================== */
const AdminToggleButton: React.FC<{ showAdmin: boolean; setShowAdmin: (value: 'storefront' | 'admin-client' | 'admin-owner') => void }> = ({ showAdmin, setShowAdmin }) => {
  return (
    <button
      onClick={() => setShowAdmin(showAdmin ? 'admin-client' : 'storefront')}
      className="fixed bottom-6 right-6 z-50 rounded-full bg-accent px-5 py-3 text-[13px] font-medium text-bg hover:bg-fg hover:text-accent transition-colors shadow-lg shadow-accent/20 flex items-center gap-2"
      aria-label={showAdmin ? 'Back to Storefront' : 'Switch to Admin Demo'}
    >
      {showAdmin ? (
        <>
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m-1-1h4a1 1 0 001-1v-4a1 1 0 00-1-1h-3M7 7l5 5" />
          </svg>
          <span>Back to Storefront</span>
        </>
      ) : (
        <>
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m-1-1h4a1 1 0 001-1v-4a1 1 0 00-1-1h-3M7 7l5 5" />
          </svg>
          <span>Switch to Admin Demo</span>
        </>
      )}
    </button>
  )
}

/* ==========================================================
   ADMIN PANEL — CLIENT MODE
   ========================================================== */
const AdminPanelClient: React.FC = () => {
  const [deviceImage, setDeviceImage] = useState<string | null>(null)
  const [formVisible, setFormVisible] = useState(false)
  const [ordersExpanded, setOrdersExpanded] = useState(true)

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('velmoraAdminDemo')
    if (saved) {
      const data = JSON.parse(saved)
      setDeviceImage(data.deviceImage ?? null)
    }
  }, [])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e: ProgressEvent) => {
        const target = e.target as FileReader
        const result = target?.result as string
        setDeviceImage(result)
        localStorage.setItem('velmoraAdminDemo', JSON.stringify({ deviceImage: result }))
      }
      reader.readAsDataURL(file)
    }
  }

  const resetDemoData = () => {
    localStorage.removeItem('velmoraAdminDemo')
    setDeviceImage(null)
    alert('Demo data has been reset to initial state.')
  }

  return (
    <div className="min-h-screen bg-bg p-6 sm:p-8">
      <header className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-display font-bold text-3xl">Admin Panel — CLIENT Mode</h1>
          <button
            onClick={resetDemoData}
            className="rounded-lg border border-faint px-4 py-2 text-[12px] text-faint hover:text-fg transition-colors"
            aria-label="Reset Demo Data"
          >
            Reset Demo Data
          </button>
        </div>

        <p className="text-[13px] text-faint">
          Your wholesale dashboard. Manage products, orders, and inventory.
        </p>
      </header>

      {/* Device Image Upload Section */}
      <section className="mb-8 rounded-lg border p-6 sm:p-8 bg-surface-2/60">
        <h2 className="font-display font-medium text-xl mb-4">Device Image</h2>

        {deviceImage ? (
          <div className="flex items-center gap-4">
            <img
              src={deviceImage}
              alt="Device mockup"
              className="w-40 h-28 rounded-lg object-cover"
            />
            <div>
              <p className="font-medium">Current image:</p>
              <p className="text-[12px] text-faint mt-1">Uploaded</p>
            </div>
            <button
              onClick={() => setDeviceImage(null)}
              className="text-[11px] text-accent hover:underline"
            >
              Remove
            </button>
          </div>
        ) : (
          <div
            className="rounded-lg border border-line p-8 text-center cursor-pointer hover:border-accent transition-colors"
            onClick={() => setFormVisible(true)}
          >
            <svg
              className="w-12 h-12 mx-auto mb-3 text-faint"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M10 7l5 5-5 5M2 3l7 7 7-7M2 12l7 7 7-7" />
            </svg>
            <p className="text-[12px]">Upload device image</p>
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageChange}
        />
        <p className="mt-3 text-[11px] text-faint">
          JPEG, PNG. Max 5MB. Simulated — image stored in localStorage only.
        </p>
      </section>

      <section className="rounded-lg border p-6 sm:p-8 bg-surface-2/60">
        <h2 className="font-display font-medium text-xl mb-4">Recent Orders</h2>
        <button
          onClick={() => setOrdersExpanded(!ordersExpanded)}
          className="text-[12px] text-faint mb-3 flex items-center justify-between"
        >
          View All
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        {ordersExpanded && (
          <div className="space-y-3">
            {Array.from({ length: 6 }, (_, i) => ({
              id: i + 1,
              customer: `Boutique ${i + 1}`,
              amount: `$${(25 + i * 18).toFixed(2)}`,
              status: ['pending', 'processing', 'shipped', 'delivered'][i % 4],
              date: new Date(Date.now() - i * 86400000).toLocaleDateString(),
            })).map((order) => (
              <div key={order.id} className="flex items-start justify-between p-3 rounded-lg border border-line hover:border-accent transition-colors">
                <div>
                  <p className="font-medium">{order.customer}</p>
                  <p className="text-[11px] text-faint">{order.date}</p>
                </div>
                <span className={order.status === 'delivered' ? 'text-accent' : 'text-faint'}> {order.status}</span>
                <p className="text-[13px] mt-1">{order.amount}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-lg border p-6 sm:p-8 bg-surface-2/60 mt-4">
        <h2 className="font-display font-medium text-xl mb-4">Inventory Overview</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {mockProducts.map((product) => (
            <div key={product.id} className="p-4 rounded-lg border border-line">
              <p className="font-medium text-[13px]">{product.name}</p>
              <p className="text-[11px] text-faint">Stock: {product.stock}</p>
              <p className="text-[10px] text-faint">Sold: {product.sold}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Nav */}
      <nav className="mt-8 flex border-t border-line pt-6">
        <button className="flex-1 py-3 text-[12px] sm:text-[13px] font-medium transition-colors hover:bg-fg hover:text-bg">
          Orders
        </button>
        <button className="flex-1 py-3 text-[12px] sm:text-[13px] font-medium transition-colors hover:bg-fg hover:text-bg">
          Inventory
        </button>
        <button className="flex-1 py-3 text-[12px] sm:text-[13px] font-medium transition-colors hover:bg-fg hover:text-bg">
          Customers
        </button>
        <button className="flex-1 py-3 text-[12px] sm:text-[13px] font-medium transition-colors hover:bg-fg hover:text-bg">
          Settings
        </button>
      </nav>
    </div>
  )
}

/* ==========================================================
   ADMIN PANEL — OWNER MODE
   ========================================================== */
const AdminPanelOwner: React.FC = () => {
  const [formVisible, setFormVisible] = useState(false)
  const [deviceImage, setDeviceImage] = useState<string | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('velmoraAdminOwner')
    if (saved) {
      const data = JSON.parse(saved)
      setDeviceImage(data.deviceImage ?? null)
    }
  }, [])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e: ProgressEvent) => {
        const target = e.target as FileReader
        const result = target?.result as string
        setDeviceImage(result)
        localStorage.setItem('velmoraAdminOwner', JSON.stringify({ deviceImage: result }))
      }
      reader.readAsDataURL(file)
    }
  }

  const resetDemoData = () => {
    localStorage.removeItem('velmoraAdminOwner')
    setDeviceImage(null)
    alert('Owner demo data has been reset.')
  }

  return (
    <div className="min-h-screen bg-bg p-6 sm:p-8">
      <header className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-display font-bold text-3xl">Admin Panel — OWNER Mode</h1>
          <button
            onClick={resetDemoData}
            className="rounded-lg border border-faint px-4 py-2 text-[12px] text-faint hover:text-fg transition-colors"
            aria-label="Reset Demo Data"
          >
            Reset Demo Data
          </button>
        </div>

        <p className="text-[13px] text-faint">
          Business overview and analytics dashboard.
        </p>
      </header>

      {/* Key Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <div className="rounded-xl border p-4 bg-surface-2/60">
          <p className="text-[24px] font-display font-bold text-fg">47</p>
          <p className="text-[12px] text-faint">Total Products</p>
        </div>
        <div className="rounded-xl border p-4 bg-surface-2/60">
          <p className="text-[24px] font-display font-bold text-fg">12</p>
          <p className="text-[12px] text-faint">Active Orders</p>
        </div>
        <div className="rounded-xl border p-4 bg-surface-2/60">
          <p className="text-[24px] font-display font-bold text-accent">5</p>
          <p className="text-[12px] text-faint">Low Stock Alerts</p>
        </div>
        <div className="rounded-xl border p-4 bg-surface-2/60">
          <p className="text-[24px] font-display font-bold text-fg">312</p>
          <p className="text-[12px] text-faint">Total Customers</p>
        </div>
      </div>

      {/* Sales Overview */}
      <section className="rounded-lg border p-6 sm:p-8 bg-surface-2/60 mb-8">
        <h2 className="font-display font-medium text-xl mb-4">Sales Overview</h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-faint">This Month</span>
            <span className="font-semibold">$12,480</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-faint">Last Month</span>
            <span className="text-[11px] text-faint">$9,850</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-faint">Growth</span>
            <span className="text-accent font-medium">+26.5%</span>
          </div>
        </div>
      </section>

      {/* Device Image Upload */}
      <section className="mb-8 rounded-lg border p-6 sm:p-8 bg-surface-2/60">
        <h2 className="font-display font-medium text-xl mb-4">Device Image</h2>

        {deviceImage ? (
          <div className="flex items-center gap-4">
            <img
              src={deviceImage}
              alt="Device mockup"
              className="w-40 h-28 rounded-lg object-cover"
            />
            <div>
              <p className="font-medium">Current image:</p>
              <p className="text-[12px] text-faint mt-1">Uploaded</p>
            </div>
            <button
              onClick={() => setDeviceImage(null)}
              className="text-[11px] text-accent hover:underline"
            >
              Remove
            </button>
          </div>
        ) : (
          <div
            className="rounded-lg border border-line p-8 text-center cursor-pointer hover:border-accent transition-colors"
            onClick={() => setFormVisible(true)}
          >
            <svg
              className="w-12 h-12 mx-auto mb-3 text-faint"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M10 7l5 5-5 5M2 3l7 7 7-7M2 12l7 7 7-7" />
            </svg>
            <p className="text-[12px]">Upload device image</p>
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageChange}
        />
        <p className="mt-3 text-[11px] text-faint">
          JPEG, PNG. Max 5MB. Simulated — image stored in localStorage only.
        </p>
      </section>

      {/* Customers Section */}
      <section className="rounded-lg border p-6 sm:p-8 bg-surface-2/60">
        <h2 className="font-display font-medium text-xl mb-4">Top Customers</h2>

        <div className="space-y-3">
          {Array.from({ length: 8 }, (_, i) => ({
            name: `Boutique ${i + 1}`,
            spent: `$${(50 + i * 25).toFixed(2)}`,
            orders: 15 + i * 8,
            lastOrder: new Date(Date.now() - i * 259200000).toLocaleDateString(),
          })).map((customer) => (
            <div key={customer.name} className="flex items-start justify-between p-3 rounded-lg border border-line hover:border-accent transition-colors">
              <div>
                <p className="font-medium">{customer.name}</p>
                <p className="text-[11px] text-faint">{customer.lastOrder}</p>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-semibold">{customer.spent}</p>
                <p className="text-[11px] text-faint">{customer.orders} orders</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Nav */}
      <nav className="mt-8 flex border-t border-line pt-6">
        <button className="flex-1 py-3 text-[12px] sm:text-[13px] font-medium transition-colors hover:bg-fg hover:text-bg">
          Dashboard
        </button>
        <button className="flex-1 py-3 text-[12px] sm:text-[13px] font-medium transition-colors hover:bg-fg hover:text-bg">
          Customers
        </button>
        <button className="flex-1 py-3 text-[12px] sm:text-[13px] font-medium transition-colors hover:bg-fg hover:text-bg">
          Analytics
        </button>
        <button className="flex-1 py-3 text-[12px] sm:text-[13px] font-medium transition-colors hover:bg-fg hover:text-bg">
          Settings
        </button>
      </nav>
    </div>
  )
}

/* ==========================================================
   MAIN APP COMPONENT
   ========================================================== */
export default function App() {
  const [mode, setMode] = useState<'storefront' | 'admin-client' | 'admin-owner'>('storefront')
  const [isInquiryOpen, setIsInquiryOpen] = useState(false)
  const [isProductsOpen, setIsProductsOpen] = useState(false)
  const [isBundlesOpen, setIsBundlesOpen] = useState(false)

  return (
    <BrowserRouter>
      <TopBanner />

      <div className="min-h-screen relative">
        {/* Storefront Mode */}
        {mode === 'storefront' && (
          <div>
            <StoreNav setInquiryOpen={setIsInquiryOpen} setProductsOpen={setIsProductsOpen} setBundlesOpen={setIsBundlesOpen} />

            <Hero setProductsOpen={setIsProductsOpen} setBundlesOpen={setIsBundlesOpen} />

            <ProductsCatalog />

            <BundlesCatalog />

            <ShippingSection />

            <PaymentSection />

            {/* Inquiry modal overlay */}
            {isInquiryOpen && (
              <div className="fixed inset-0 z-40 bg-bg/80 backdrop-blur-sm flex items-center justify-center">
                <InquiryModalComponent onClose={() => setIsInquiryOpen(false)} />
                <button
                  onClick={() => setIsInquiryOpen(false)}
                  className="absolute top-6 right-6 rounded-lg border border-faint p-2 hover:bg-fg transition-colors"
                  aria-label="Close inquiry modal"
                >
                  ✕
                </button>
              </div>
            )}
          </div>
        )}

        {/* Admin CLIENT Mode */}
        {mode === 'admin-client' && <AdminPanelClient />}

        {/* Admin OWNER Mode */}
        {mode === 'admin-owner' && <AdminPanelOwner />}
      </div>

      {/* Role Switcher — shown when in admin mode */}
      {mode !== 'storefront' && (
        <div className="fixed bottom-6 left-6 z-50 flex gap-2">
          <button
            onClick={() => setMode('admin-client')}
            className={
              mode === 'admin-client'
                ? 'rounded-full bg-accent px-4 py-2 text-[12px] font-medium text-bg'
                : 'rounded-full border border-line bg-bg px-4 py-2 text-[12px] font-medium text-faint hover:text-fg'
            }
          >
            CLIENT
          </button>
          <button
            onClick={() => setMode('admin-owner')}
            className={
              mode === 'admin-owner'
                ? 'rounded-full bg-accent px-4 py-2 text-[12px] font-medium text-bg'
                : 'rounded-full border border-line bg-bg px-4 py-2 text-[12px] font-medium text-faint hover:text-fg'
            }
          >
            OWNER
          </button>
        </div>
      )}

      {/* Floating Admin Toggle Button */}
      <AdminToggleButton
        showAdmin={mode === 'storefront'}
        setShowAdmin={setMode}
      />

      {/* Inquiry modal from StoreNav */}
      {isInquiryOpen && (
        <div className="fixed inset-0 z-50 bg-bg/80 backdrop-blur-sm flex items-center justify-center">
          <InquiryModalComponent onClose={() => setIsInquiryOpen(false)} />
        </div>
      )}
    </BrowserRouter>
  )
}
