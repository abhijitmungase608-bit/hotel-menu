import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  QrCode,
  Smartphone,
  ChefHat,
  Zap,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
  Search,
  Star,
  Tablet,
  CreditCard,
  BarChart3,
  ChevronDown,
  Utensils,
  Coffee,
  Hotel,
  Pizza,
  Cake,
  Wine,
  Flame,
  Clock,
  ShieldCheck,
  Receipt,
  Bell,
  Menu,
  X,
  LogIn,
  Layers,
  Globe,
} from 'lucide-react';

type SolutionTabId = 'qr' | 'tablet' | 'ordering' | 'kds';

export const LandingPage: React.FC = () => {
  const {
    setCurrentView,
    setSelectedTableNumber,
    setActiveRestaurantSlug,
    loginAs,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSolution, setActiveSolution] = useState<SolutionTabId>('qr');
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(0);
  const [demoActiveCategory, setDemoActiveCategory] = useState<string>('All');
  const [demoVegOnly, setDemoVegOnly] = useState<boolean>(false);
  const [demoSearch, setDemoSearch] = useState<string>('');
  const [demoCart, setDemoCart] = useState<Record<string, number>>({ d1: 1 });

  const demoDishes = [
    {
      id: 'd1',
      category: 'Starters',
      name: 'Paneer Tikka',
      desc: 'Smoky tandoor-roasted cottage cheese cubes with mint chutney',
      price: 220,
      rating: 4.8,
      veg: true,
      bestseller: true,
      image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 'd2',
      category: 'Starters',
      name: 'Chicken Seekh Kebab',
      desc: 'Spiced minced chicken skewers grilled over charcoal',
      price: 250,
      rating: 4.9,
      veg: false,
      bestseller: false,
      image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 'd3',
      category: 'Main Course',
      name: 'Butter Chicken Special',
      desc: 'Tender tandoori chicken simmered in rich tomato cashew gravy',
      price: 280,
      rating: 4.9,
      veg: false,
      bestseller: true,
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 'd4',
      category: 'Main Course',
      name: 'Dal Makhani Royal',
      desc: '24-hour slow-cooked black lentils finished with cream & butter',
      price: 190,
      rating: 4.7,
      veg: true,
      bestseller: false,
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 'd5',
      category: 'Breads & Roti',
      name: 'Butter Garlic Naan',
      desc: 'Crisp tandoor flatbread brushed with roasted garlic butter',
      price: 60,
      rating: 4.8,
      veg: true,
      bestseller: false,
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 'd6',
      category: 'Desserts',
      name: 'Warm Gulab Jamun',
      desc: 'Two golden khoya dumplings served with vanilla bean ice cream',
      price: 110,
      rating: 4.9,
      veg: true,
      bestseller: true,
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&auto=format&fit=crop&q=80',
    },
  ];

  const filteredDemoDishes = demoDishes.filter((dish) => {
    const matchCat = demoActiveCategory === 'All' || dish.category === demoActiveCategory;
    const matchVeg = !demoVegOnly || dish.veg;
    const matchQuery =
      !demoSearch.trim() ||
      dish.name.toLowerCase().includes(demoSearch.toLowerCase()) ||
      dish.desc.toLowerCase().includes(demoSearch.toLowerCase());
    return matchCat && matchVeg && matchQuery;
  });

  const demoCartItemsCount = Object.values(demoCart).reduce((sum, qty) => sum + qty, 0);
  const demoCartTotal = demoDishes.reduce((sum, d) => sum + (demoCart[d.id] || 0) * d.price, 0);

  const adjustDemoItem = (id: string, delta: number) => {
    setDemoCart((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const openLiveCustomerDemo = () => {
    setActiveRestaurantSlug('hotel-menu');
    setSelectedTableNumber('4');
    setCurrentView('menu');
  };

  const solutionTabs: {
    id: SolutionTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge: string;
    title: string;
    subtitle: string;
    bullets: string[];
    highlightStat: string;
    highlightLabel: string;
  }[] = [
    {
      id: 'qr',
      label: 'QR Dine-In Menu',
      icon: QrCode,
      badge: 'Contactless & Instant',
      title: 'Dynamic Table QR Menus That Open in 1 Second',
      subtitle:
        'Generate unique QR codes for every dining table, room, or poolside seat. Guests scan with their phone camera and browse your live branded menu immediately—no app install required.',
      bullets: [
        'Auto-detects table number for accurate order routing',
        'Veg / Non-Veg dietary badges, spice indicators & bestseller tags',
        '5 curated visual themes tailored to cafes, fine dining, or hotels',
        'Instant price, photo, and availability updates with zero reprinting',
      ],
      highlightStat: '0 Apps',
      highlightLabel: 'Runs natively in Chrome & Safari',
    },
    {
      id: 'tablet',
      label: 'Visual Tablet Menu',
      icon: Tablet,
      badge: 'Boost Average Order Value',
      title: 'Mouth-Watering Visual Menus Designed to Upsell',
      subtitle:
        'Turn smartphones and table-side tablets into high-converting digital menus with crisp dish photography, add-on modifiers, and curated chef recommendations.',
      bullets: [
        'High-resolution food imagery that increases appetizer & dessert orders',
        'Customizable add-ons, portion sizes, and special cooking notes',
        'Smart search and category tabs for effortless browsing',
        'Promote daily chef specials and combo offers right at the top',
      ],
      highlightStat: '+24%',
      highlightLabel: 'Higher average guest check size',
    },
    {
      id: 'ordering',
      label: 'Direct Ordering & Pay',
      icon: CreditCard,
      badge: '0% Commission',
      title: 'Table Ordering, Promo Coupons & UPI Pay-at-Table',
      subtitle:
        'Let guests place dine-in orders directly from their seat without waiting for a server, apply promo codes, and pay seamlessly via UPI QR, card, or cash.',
      bullets: [
        'Zero marketplace commission—keep 100% of your revenue',
        'Real-time order tracker so diners watch kitchen status live',
        'Built-in discount coupon engine for happy hours & loyalty promos',
        'Support for Cash, Card, and instant UPI QR payments at the table',
      ],
      highlightStat: '0%',
      highlightLabel: 'Commission on every direct order',
    },
    {
      id: 'kds',
      label: 'Kitchen KDS & Billing',
      icon: ChefHat,
      badge: 'Live Operations',
      title: 'Real-Time Kitchen Display, Audio Chime & Thermal KOT',
      subtitle:
        'Every QR order lands straight in your live Kitchen Display System with an instant audio alert, 1-click status updates, and print-ready thermal GST bills.',
      bullets: [
        'Live order pipeline: New → Preparing → Ready → Served',
        'Instant audio chime notification whenever a table places an order',
        '1-click Sold-Out toggle syncs across all guest phones immediately',
        'Print itemized thermal KOT tickets & GST invoices in one tap',
      ],
      highlightStat: '35%',
      highlightLabel: 'Faster table turnover during peak hours',
    },
  ];

  const activeSolutionData = solutionTabs.find((t) => t.id === activeSolution) || solutionTabs[0];

  const faqs = [
    {
      q: 'How does the digital QR menu work for my guests?',
      a: 'You generate table-wise QR codes from your owner dashboard and place them on table tent cards. Guests simply scan the QR with their smartphone camera to view your live digital menu and place orders right in their browser—no app download needed.',
    },
    {
      q: 'Can I update dish prices, photos, or sold-out items anytime?',
      a: 'Yes! Any price change, new dish, offer coupon, or 1-click sold-out toggle made in your dashboard reflects on every customer screen in real time with zero reprinting cost.',
    },
    {
      q: 'Does Menu charge any commission on orders?',
      a: 'Never. Unlike third-party aggregator apps, Menu charges 0% commission on your dine-in and direct orders. You pay only a simple, predictable subscription plan.',
    },
    {
      q: 'What is included in the 15-Day Free Trial?',
      a: 'Every new restaurant gets 15 days of full all-access trial with no credit card required—including unlimited menu items, table QR generator, live kitchen KDS with audio alerts, thermal bill printing, and analytics.',
    },
    {
      q: 'Can I print QR table tent cards and kitchen bills?',
      a: 'Yes. The Table QR Studio lets you customize and print branded table tent cards, and the Live Orders tab supports one-click itemized thermal KOT & GST bill printing.',
    },
    {
      q: 'Can I try the menu and owner dashboard before signing up?',
      a: 'Absolutely! Click "Try Live Customer Menu" to experience the guest ordering flow, or click "Try Demo Dashboard" to explore the live kitchen display and menu builder immediately.',
    },
  ];

  const restaurantTypes = [
    { icon: Utensils, label: 'Fine & Casual Dining', desc: 'Table-wise QR ordering & KOT' },
    { icon: Coffee, label: 'Cafes & Bistros', desc: 'Fast browse & add-on customization' },
    { icon: Hotel, label: 'Hotels & Resorts', desc: 'In-room & poolside QR service' },
    { icon: Flame, label: 'QSR & Fast Food', desc: 'Rapid self-order & quick billing' },
    { icon: Cake, label: 'Bakeries & Patisseries', desc: 'Rich photo showcases & specials' },
    { icon: Pizza, label: 'Pizzerias', desc: 'Toppings, sizes & combo deals' },
    { icon: Wine, label: 'Bars & Lounges', desc: 'Instant re-orders without waiting' },
    { icon: Sparkles, label: 'Cloud Kitchens', desc: 'Direct zero-commission storefront' },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-orange-500 selection:text-white">
      {/* 1. STICKY HEADER NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-lg border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-md shadow-orange-500/20">
              <ChefHat className="w-5 h-5" />
            </div>
            <div>
              <span className="font-black text-xl tracking-tight text-slate-900">
                Menu<span className="text-orange-500">.</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-50 text-orange-600 border border-orange-200/70">
                Digital Menu
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#solutions" className="hover:text-orange-600 transition">Solutions</a>
            <a href="#demo" className="hover:text-orange-600 transition">Live Demo</a>
            <a href="#how-it-works" className="hover:text-orange-600 transition">How It Works</a>
            <a href="#features" className="hover:text-orange-600 transition">Features</a>
            <a href="#pricing" className="hover:text-orange-600 transition">Pricing</a>
            <a href="#faq" className="hover:text-orange-600 transition">FAQ</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setCurrentView('login')}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:text-orange-600 px-3.5 py-2 rounded-xl hover:bg-orange-50/60 transition cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </button>

            <button
              onClick={() => setCurrentView('register')}
              className="px-4 sm:px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-orange-500/25 transition transform active:scale-95 cursor-pointer"
            >
              Start Free Trial
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3 shadow-lg">
            <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-700">
              <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl bg-slate-50 hover:bg-orange-50">Solutions</a>
              <a href="#demo" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl bg-slate-50 hover:bg-orange-50">Live Demo</a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl bg-slate-50 hover:bg-orange-50">How It Works</a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl bg-slate-50 hover:bg-orange-50">Pricing</a>
            </div>
            <div className="flex gap-2 pt-1">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCurrentView('login');
                }}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 cursor-pointer"
              >
                Partner Login
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openLiveCustomerDemo();
                }}
                className="flex-1 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
              >
                View Live Menu
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION (MyDigiMenu-Inspired SaaS Overview) */}
      <section
        id="home"
        className="relative pt-12 pb-16 sm:pt-16 sm:pb-24 overflow-hidden bg-gradient-to-b from-orange-50/70 via-amber-50/20 to-white"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-32 -left-24 w-80 h-80 bg-amber-200/25 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Value Proposition */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-orange-200 rounded-full text-xs font-bold text-orange-700 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                <span>Smart QR Digital Menu &amp; Contactless Ordering</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-slate-900 leading-[1.08]">
                Delight Guests With a{' '}
                <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
                  Smart Digital Menu
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Create an interactive QR code &amp; tablet menu in minutes. Boost average order value with rich food photos, eliminate printing costs, and receive commission-free orders directly in your kitchen.
              </p>

              {/* Primary CTA Row */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <button
                  onClick={() => setCurrentView('register')}
                  className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-sm rounded-2xl shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2 transition transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Start 15-Day Free Trial</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={openLiveCustomerDemo}
                  className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm rounded-2xl border border-slate-200 shadow-sm flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Smartphone className="w-4 h-4 text-orange-500" />
                  <span>Try Live Customer Menu</span>
                </button>
              </div>

              {/* Secondary Login / Dashboard Demo link */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-slate-600 pt-1">
                <button
                  onClick={() => setCurrentView('login')}
                  className="inline-flex items-center gap-1.5 text-slate-800 hover:text-orange-600 font-bold underline underline-offset-4 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Already have a restaurant account? Login</span>
                </button>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <button
                  onClick={() => loginAs('OWNER', 'rest-1')}
                  className="inline-flex items-center gap-1.5 text-orange-600 hover:text-orange-700 font-bold cursor-pointer"
                >
                  <ChefHat className="w-3.5 h-3.5" />
                  <span>Explore Demo Owner Dashboard →</span>
                </button>
              </div>

              {/* Trust Highlights */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-2 text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 15-Day Free Trial
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 0% Order Commission
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> No App Download
                </span>
              </div>
            </div>

            {/* Right Interactive Visual: Table QR Card + Mobile Digital Menu */}
            <div className="lg:col-span-6 flex flex-col items-center">
              {/* Step Flow Pill */}
              <div className="mb-5 flex items-center gap-2.5 text-xs font-bold text-slate-500 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                <span className="flex items-center gap-1 text-slate-900">
                  <QrCode className="w-3.5 h-3.5 text-orange-500" /> Scan Table QR
                </span>
                <span className="text-orange-500 font-black">→</span>
                <span className="flex items-center gap-1 text-slate-900">
                  <Smartphone className="w-3.5 h-3.5 text-orange-500" /> Browse &amp; Order
                </span>
                <span className="text-orange-500 font-black">→</span>
                <span className="flex items-center gap-1 text-emerald-600">
                  <ChefHat className="w-3.5 h-3.5" /> Live Kitchen KOT
                </span>
              </div>

              <div className="relative flex items-center justify-center w-full max-w-lg">
                {/* Floating Table Tent QR Card (Left) */}
                <div className="hidden sm:flex flex-col items-center bg-white border border-slate-200 rounded-2xl p-4 shadow-xl w-44 -mr-8 z-20 -rotate-3">
                  <span className="text-[10px] font-black uppercase tracking-wider text-orange-600">
                    Table 04
                  </span>
                  <div className="text-xs font-extrabold text-slate-900 mt-0.5 mb-2">Hotel Menu</div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                    <QrCode className="w-24 h-24 text-slate-900" />
                  </div>
                  <span className="mt-2 text-[10px] font-bold text-slate-500">
                    Scan for Digital Menu
                  </span>
                </div>

                {/* Mobile Phone Mockup */}
                <div className="w-[295px] sm:w-[310px] bg-slate-900 p-3 rounded-[40px] shadow-2xl border-4 border-slate-800 relative z-10">
                  <div className="w-20 h-4 bg-slate-800 rounded-full mx-auto mb-2" />

                  <div className="bg-slate-50 rounded-[28px] overflow-hidden text-slate-900 shadow-inner">
                    {/* Restaurant Header */}
                    <div className="bg-white p-3 border-b border-slate-100 flex items-center justify-between">
                      <div>
                        <h4 className="font-black text-xs text-slate-900">Hotel Menu</h4>
                        <div className="text-[10px] text-orange-600 font-bold">
                          Authentic Indian &amp; Tandoor
                        </div>
                      </div>
                      <span className="px-2 py-0.5 bg-orange-500 text-white rounded-md text-[10px] font-bold">
                        Table 04
                      </span>
                    </div>

                    {/* Promo Banner inside Phone */}
                    <div className="mx-2.5 mt-2.5 p-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white flex items-center justify-between">
                      <div>
                        <div className="text-[9px] uppercase font-black tracking-wider text-orange-100">
                          Today's Offer
                        </div>
                        <div className="text-[11px] font-extrabold">20% OFF • Use MENU20</div>
                      </div>
                      <Sparkles className="w-4 h-4 text-amber-200 shrink-0" />
                    </div>

                    {/* Category Pills */}
                    <div className="flex gap-1.5 px-2.5 pt-2.5 pb-1.5 text-[10px] font-bold">
                      <span className="bg-slate-900 text-white px-2.5 py-0.5 rounded-full">
                        Starters
                      </span>
                      <span className="bg-white text-slate-600 px-2.5 py-0.5 rounded-full border border-slate-200">
                        Mains
                      </span>
                      <span className="bg-white text-slate-600 px-2.5 py-0.5 rounded-full border border-slate-200">
                        Breads
                      </span>
                    </div>

                    {/* Items */}
                    <div className="p-2.5 space-y-2">
                      <div className="bg-white p-2 rounded-xl border border-slate-100 flex gap-2 items-center">
                        <img
                          src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&auto=format&fit=crop&q=80"
                          alt="Paneer Tikka"
                          className="w-11 h-11 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-[11px] text-slate-900 truncate">
                            Paneer Tikka
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] text-amber-500 font-bold">
                            ★ 4.8 <span className="text-slate-900 font-black">₹220</span>
                          </div>
                        </div>
                        <button
                          onClick={openLiveCustomerDemo}
                          className="px-2 py-1 bg-orange-500 text-white rounded-lg text-[10px] font-bold cursor-pointer"
                        >
                          + Add
                        </button>
                      </div>

                      <div className="bg-white p-2 rounded-xl border border-slate-100 flex gap-2 items-center">
                        <img
                          src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200&auto=format&fit=crop&q=80"
                          alt="Butter Chicken"
                          className="w-11 h-11 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-[11px] text-slate-900 truncate">
                            Butter Chicken
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] text-amber-500 font-bold">
                            ★ 4.9 <span className="text-slate-900 font-black">₹280</span>
                          </div>
                        </div>
                        <button
                          onClick={openLiveCustomerDemo}
                          className="px-2 py-1 bg-orange-500 text-white rounded-lg text-[10px] font-bold cursor-pointer"
                        >
                          + Add
                        </button>
                      </div>
                    </div>

                    {/* Floating Cart Bar */}
                    <button
                      onClick={openLiveCustomerDemo}
                      className="w-full p-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white flex items-center justify-between text-[11px] font-bold cursor-pointer"
                    >
                      <span>1 Item | ₹220</span>
                      <span>Try Live Demo →</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Impact Metrics Strip */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
              <div className="text-2xl sm:text-3xl font-black text-orange-600">0%</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Order Commission</div>
              <p className="text-[11px] text-slate-500 mt-0.5">Keep 100% of every table &amp; direct order</p>
            </div>
            <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
              <div className="text-2xl sm:text-3xl font-black text-emerald-600">100%</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Print Costs Eliminated</div>
              <p className="text-[11px] text-slate-500 mt-0.5">Update dishes &amp; prices in real time</p>
            </div>
            <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
              <div className="text-2xl sm:text-3xl font-black text-slate-900">5 Mins</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Instant Onboarding</div>
              <p className="text-[11px] text-slate-500 mt-0.5">Create menu &amp; print table QRs fast</p>
            </div>
            <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
              <div className="text-2xl sm:text-3xl font-black text-amber-600">5 Themes</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Custom Brand Look</div>
              <p className="text-[11px] text-slate-500 mt-0.5">Match your restaurant logo &amp; vibe</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ALL-IN-ONE DIGITAL MENU SOLUTIONS (Interactive Tabs like MyDigiMenu) */}
      <section id="solutions" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
              Complete Hospitality Suite
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Everything You Need to Modernize Dining
            </h2>
            <p className="text-sm text-slate-600">
              Explore how Menu connects your guests, tables, and kitchen in one unified platform.
            </p>
          </div>

          {/* Tabs Selector */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {solutionTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSolution === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSolution(tab.id)}
                  className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/15'
                      : 'bg-slate-100 text-slate-700 hover:bg-orange-50 hover:text-orange-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Solution Detail Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                {activeSolutionData.badge}
              </span>

              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                {activeSolutionData.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                {activeSolutionData.subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {activeSolutionData.bullets.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-slate-200/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-slate-700 leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => setCurrentView('register')}
                  className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
                >
                  <span>Start Free 15-Day Trial</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={openLiveCustomerDemo}
                  className="px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-bold text-xs rounded-xl transition cursor-pointer"
                >
                  Preview Live Menu
                </button>
              </div>
            </div>

            {/* Right Visual Summary Box */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-xl border border-slate-800 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2">
                    <activeSolutionData.icon className="w-5 h-5 text-orange-400" />
                    <span className="font-bold text-sm">{activeSolutionData.label}</span>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-400">● Live Ready</span>
                </div>

                <div className="bg-slate-800/80 rounded-2xl p-5 text-center border border-slate-700/60">
                  <div className="text-4xl font-black text-orange-400">
                    {activeSolutionData.highlightStat}
                  </div>
                  <div className="text-xs font-semibold text-slate-300 mt-1">
                    {activeSolutionData.highlightLabel}
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-slate-300">
                  <div className="flex items-center justify-between bg-slate-950/70 px-3.5 py-2.5 rounded-xl">
                    <span className="flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-orange-400" /> Instant Browser Link
                    </span>
                    <span className="font-mono text-[11px] text-emerald-400">Active</span>
                  </div>
                  <div className="flex items-center justify-between bg-slate-950/70 px-3.5 py-2.5 rounded-xl">
                    <span className="flex items-center gap-2">
                      <Bell className="w-3.5 h-3.5 text-amber-400" /> Real-Time Tab Sync
                    </span>
                    <span className="font-mono text-[11px] text-emerald-400">&lt; 100ms</span>
                  </div>
                  <div className="flex items-center justify-between bg-slate-950/70 px-3.5 py-2.5 rounded-xl">
                    <span className="flex items-center gap-2">
                      <Receipt className="w-3.5 h-3.5 text-sky-400" /> Thermal KOT &amp; GST Bill
                    </span>
                    <span className="font-mono text-[11px] text-emerald-400">Included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PAPER MENUS VS DIGITAL MENU COMPARISON */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
              Why Switch to Digital?
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Paper Menus vs. Menu Digital Menu
            </h2>
            <p className="text-sm text-slate-600">
              Save thousands in reprinting fees and deliver a faster, cleaner dining experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-7 rounded-3xl border border-rose-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-rose-100">
                <span className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                  <XCircle className="w-5 h-5" />
                </span>
                <h3 className="font-extrabold text-base text-slate-900">
                  Traditional Paper Menus
                </h3>
              </div>

              <div className="space-y-3 pt-1 text-xs font-semibold text-slate-700">
                {[
                  'Expensive printing & lamination bills every time prices change',
                  'Outdated pricing covered with messy correction stickers',
                  'Torn, stained, and unhygienic cards passed table to table',
                  'No photos, ratings, or instant sold-out alerts for guests',
                  'Guests wait for staff just to see the menu or place re-orders',
                ].map((line) => (
                  <div key={line} className="flex items-start gap-2.5">
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-7 rounded-3xl border border-emerald-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-emerald-100">
                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-5 h-5" />
                </span>
                <h3 className="font-extrabold text-base text-slate-900">
                  The Menu Digital Solution
                </h3>
              </div>

              <div className="space-y-3 pt-1 text-xs font-semibold text-slate-700">
                {[
                  'Update dishes, offers, and prices in seconds from any device',
                  'Zero repeated printing or menu redesign expenses ever again',
                  'Contactless QR access on any smartphone with zero app install',
                  'Mouth-watering photos, veg/non-veg filters & bestseller badges',
                  'Direct table ordering straight to your live kitchen KDS',
                ].map((line) => (
                  <div key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE LIVE DIGITAL MENU DEMO */}
      <section id="demo" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-orange-400 font-bold text-xs uppercase tracking-wider">
              Interactive Guest Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Try the Live Digital Menu Demo
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Test how your guests browse categories, filter Veg dishes, search food, and build an order on their phone.
            </p>
          </div>

          <div className="max-w-md mx-auto bg-white rounded-3xl overflow-hidden shadow-2xl text-slate-900 border-4 border-slate-800">
            {/* Restaurant Header */}
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <ChefHat className="w-5 h-5 text-orange-400" />
                  <h3 className="font-black text-base tracking-tight">HOTEL MENU</h3>
                </div>
                <p className="text-[11px] text-orange-400 font-semibold">
                  Authentic Taste • Table 04
                </p>
              </div>

              <div className="flex items-center gap-1 bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-lg text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>4.8</span>
              </div>
            </div>

            {/* Search + Veg Filter */}
            <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search dishes..."
                  value={demoSearch}
                  onChange={(e) => setDemoSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                />
              </div>
              <button
                onClick={() => setDemoVegOnly((v) => !v)}
                className={`px-3 py-2 rounded-xl text-[11px] font-bold border transition shrink-0 cursor-pointer ${
                  demoVegOnly
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Veg Only
              </button>
            </div>

            {/* Category Tabs */}
            <div className="flex gap-1.5 p-3 overflow-x-auto border-b border-slate-100 bg-white">
              {['All', 'Starters', 'Main Course', 'Breads & Roti', 'Desserts'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setDemoActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    demoActiveCategory === cat
                      ? 'bg-orange-500 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Dishes Feed */}
            <div className="p-3 space-y-2.5 max-h-80 overflow-y-auto bg-slate-50/50">
              {filteredDemoDishes.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-500">
                  No dishes match your filter. Try clearing search or Veg filter.
                </div>
              ) : (
                filteredDemoDishes.map((dish) => {
                  const qty = demoCart[dish.id] || 0;
                  return (
                    <div
                      key={dish.id}
                      className="p-3 bg-white rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-14 h-14 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                                dish.veg ? 'bg-emerald-500' : 'bg-rose-500'
                              }`}
                            />
                            <h4 className="font-bold text-xs text-slate-900 truncate">
                              {dish.name}
                            </h4>
                          </div>
                          <p className="text-[10px] text-slate-500 truncate mt-0.5">{dish.desc}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-black text-xs text-slate-900">₹{dish.price}</span>
                            <span className="text-[10px] text-amber-600 font-bold">
                              ★ {dish.rating}
                            </span>
                            {dish.bestseller && (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-orange-50 text-orange-600">
                                Bestseller
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {qty === 0 ? (
                        <button
                          onClick={() => adjustDemoItem(dish.id, 1)}
                          className="px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-xs transition shrink-0 active:scale-95 cursor-pointer"
                        >
                          + Add
                        </button>
                      ) : (
                        <div className="flex items-center gap-1.5 bg-orange-50 border border-orange-200 rounded-xl px-1.5 py-1 shrink-0">
                          <button
                            onClick={() => adjustDemoItem(dish.id, -1)}
                            className="w-5 h-5 rounded-lg bg-white text-orange-600 font-black text-xs flex items-center justify-center shadow-2xs cursor-pointer"
                          >
                            -
                          </button>
                          <span className="text-xs font-black text-slate-900 w-4 text-center">
                            {qty}
                          </span>
                          <button
                            onClick={() => adjustDemoItem(dish.id, 1)}
                            className="w-5 h-5 rounded-lg bg-orange-500 text-white font-black text-xs flex items-center justify-center shadow-2xs cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Bottom Demo Cart Bar */}
            <div className="p-3.5 bg-slate-900 text-white flex items-center justify-between">
              <div className="text-xs">
                <span className="font-bold">
                  {demoCartItemsCount} {demoCartItemsCount === 1 ? 'Dish' : 'Dishes'} Selected
                </span>
                <div className="text-[10px] text-slate-400">Subtotal: ₹{demoCartTotal}</div>
              </div>
              <button
                onClick={openLiveCustomerDemo}
                className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-sm transition cursor-pointer"
              >
                Open Full Menu →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS (3 Simple Steps) */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
              Launch in Under 5 Minutes
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              How Menu Works
            </h2>
            <p className="text-sm text-slate-500">
              Go from zero to live table QR ordering in three effortless steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-7 rounded-3xl border border-slate-200 text-center space-y-3 hover:shadow-md transition">
              <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white font-black text-lg flex items-center justify-center mx-auto shadow-lg shadow-orange-500/20">
                01
              </div>
              <h3 className="font-extrabold text-base text-slate-900">Build Your Digital Menu</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Register your restaurant, organize categories, upload tempting food photos, and set prices, add-ons, and promo coupons.
              </p>
            </div>

            <div className="bg-slate-50 p-7 rounded-3xl border border-slate-200 text-center space-y-3 hover:shadow-md transition">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white font-black text-lg flex items-center justify-center mx-auto shadow-lg">
                02
              </div>
              <h3 className="font-extrabold text-base text-slate-900">Print Table QR Standees</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Auto-generate high-resolution QR codes for each dining table or room. Download or print branded tent cards directly from the studio.
              </p>
            </div>

            <div className="bg-slate-50 p-7 rounded-3xl border border-slate-200 text-center space-y-3 hover:shadow-md transition">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white font-black text-lg flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/20">
                03
              </div>
              <h3 className="font-extrabold text-base text-slate-900">Guests Scan &amp; Order</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Diners scan the QR with their phone camera, browse dishes, pay via UPI or cash, and orders chime straight into your kitchen KDS.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 8 POWERFUL FEATURES GRID */}
      <section id="features" className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
              Built for Restaurant Growth
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Powerful Features Included Out of the Box
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Smartphone,
                title: 'Mobile-First Speed',
                desc: 'Loads instantly on every Android and iOS browser without requiring any app download.',
              },
              {
                icon: QrCode,
                title: 'Table QR Studio',
                desc: 'Create unique table-wise QR codes with printable tent card templates.',
              },
              {
                icon: Layers,
                title: 'Smart Menu Builder',
                desc: 'Add categories, variants, add-ons, spice levels, and Veg/Non-Veg tags in seconds.',
              },
              {
                icon: Zap,
                title: '1-Click Sold-Out Sync',
                desc: 'Mark unavailable items out of stock instantly so guests never order missing dishes.',
              },
              {
                icon: ChefHat,
                title: 'Live Kitchen KDS',
                desc: 'Incoming table orders trigger an audio chime and move cleanly through prep stages.',
              },
              {
                icon: Receipt,
                title: 'Thermal GST Billing',
                desc: 'Generate clean itemized kitchen tickets (KOT) and customer receipts ready to print.',
              },
              {
                icon: Clock,
                title: 'Coupons & Flash Offers',
                desc: 'Launch promo codes and happy-hour discounts to boost repeat table orders.',
              },
              {
                icon: BarChart3,
                title: 'Revenue Analytics',
                desc: 'Track top-selling dishes, daily order volume, and peak dining hours.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2.5 hover:border-orange-300 transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-sm text-slate-900">{feat.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. OWNER CONTROL CENTER PREVIEW */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
                Restaurant Owner Control Center
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
                Manage Menus, Tables &amp; Kitchen From One Place
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Control live dining orders, customize your restaurant theme, print table QR cards, launch discount coupons, and track daily revenue from a clean, mobile-friendly dashboard.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => loginAs('OWNER', 'rest-1')}
                  className="px-6 py-3 bg-slate-900 hover:bg-black text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
                >
                  <ChefHat className="w-4 h-4" />
                  <span>Try Live Owner Demo</span>
                </button>
                <button
                  onClick={() => setCurrentView('login')}
                  className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition cursor-pointer"
                >
                  Partner Login
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-900 p-4 sm:p-6 rounded-3xl border border-slate-800 text-white shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="font-mono text-slate-400 pl-2">dashboard.menu.app</span>
                </div>
                <span className="text-emerald-400 font-bold">● Kitchen KDS Online</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
                <div className="bg-slate-800 p-3.5 rounded-xl">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Today's Scans</div>
                  <div className="text-xl font-black text-white mt-1">248 Views</div>
                </div>
                <div className="bg-slate-800 p-3.5 rounded-xl">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Live Kitchen</div>
                  <div className="text-xl font-black text-orange-400 mt-1">4 Cooking</div>
                </div>
                <div className="bg-slate-800 p-3.5 rounded-xl">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Today's Revenue</div>
                  <div className="text-xl font-black text-emerald-400 mt-1">₹18,450</div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                {[
                  'Live Orders & KDS',
                  'Menu & Categories',
                  'Table QR Studio',
                  'Offers & Coupons',
                  'Sales Analytics',
                  'Themes & UPI Setup',
                ].map((mod) => (
                  <div
                    key={mod}
                    className="bg-slate-950 px-3 py-2.5 rounded-xl border border-slate-800 text-slate-300 font-semibold flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span className="truncate">{mod}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOOD BUSINESS TYPES */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
              Built for Every Hospitality Format
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Trusted Across Food &amp; Beverage Venues
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {restaurantTypes.map((type) => {
              const Icon = type.icon;
              return (
                <div
                  key={type.label}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center text-center space-y-2 hover:border-orange-300 transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-sm text-slate-900">{type.label}</span>
                  <span className="text-[11px] text-slate-500">{type.desc}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. PRICING SECTION (Matched with SubscriptionTab.tsx) */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
              Simple &amp; Transparent Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Start With a 15-Day Free Trial
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              No credit card required. Zero commission on your restaurant sales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* 15-Day Free Trial */}
            <div className="bg-slate-50 p-7 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                  Free Onboarding
                </span>
                <h3 className="font-black text-lg text-slate-900 mt-3">15-Day Free Trial</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-3xl font-black text-slate-900">₹0</span>
                  <span className="text-xs text-slate-500">/ 15 days all-access</span>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Test live QR ordering, kitchen display &amp; billing risk-free.
                </p>
                <div className="my-6 border-t border-slate-200 pt-4 space-y-2.5 text-xs text-slate-700 font-medium">
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> 100% Full Platform Access</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Table QR Code Generator</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Live Kitchen Orders &amp; Audio Chime</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> 5 Visual Menu Themes</div>
                </div>
              </div>
              <button
                onClick={() => setCurrentView('register')}
                className="w-full py-3 bg-slate-900 hover:bg-black text-white font-bold text-xs rounded-xl transition cursor-pointer"
              >
                Start 15-Day Free Trial
              </button>
            </div>

            {/* Starter Monthly */}
            <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-md flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-orange-700 bg-orange-100 px-2.5 py-1 rounded-full">
                  Flexible Monthly
                </span>
                <h3 className="font-black text-lg text-slate-900 mt-3">Starter Monthly</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-3xl font-black text-slate-900">₹1</span>
                  <span className="text-xs text-slate-500">/month</span>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Ideal for cafes, bistros, and single-outlet restaurants.
                </p>
                <div className="my-6 border-t border-slate-100 pt-4 space-y-2.5 text-xs text-slate-700 font-medium">
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Unlimited QR Scans &amp; Orders</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Thermal GST Bill &amp; KOT Print</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Sold-Out Item Toggle</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Daily Sales &amp; Menu Analytics</div>
                </div>
              </div>
              <button
                onClick={() => setCurrentView('register')}
                className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md shadow-orange-500/20 transition cursor-pointer"
              >
                Get Started
              </button>
            </div>

            {/* Annual Business Pro */}
            <div className="bg-slate-900 text-white p-7 rounded-3xl border-2 border-orange-500 shadow-xl relative flex flex-col justify-between">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[10px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow whitespace-nowrap">
                Best Value • Save 33%
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-white/10 px-2.5 py-1 rounded-full">
                  Full Year Plan
                </span>
                <h3 className="font-black text-lg text-white mt-3">Annual Business Pro</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-3xl font-black text-white">₹3,999</span>
                  <span className="text-xs text-slate-400">/year (₹333/mo)</span>
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Complete peace of mind with priority support &amp; unlimited tables.
                </p>
                <div className="my-6 border-t border-slate-800 pt-4 space-y-2.5 text-xs text-slate-200 font-medium">
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" /> Everything in Starter Monthly</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" /> Unlimited Tables &amp; Dining Areas</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" /> 24/7 Priority WhatsApp Support</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" /> Thermal Printer &amp; Brand Setup</div>
                </div>
              </div>
              <button
                onClick={() => setCurrentView('register')}
                className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs rounded-xl shadow-lg transition cursor-pointer"
              >
                Start Free Trial First
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ SECTION */}
      <section id="faq" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-2">
            <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl font-black text-slate-900">
              Got Questions? We Have Answers.
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = faqOpenIndex === idx;
              return (
                <div
                  key={idx}
                  className="border border-slate-200 rounded-2xl overflow-hidden bg-white transition"
                >
                  <button
                    onClick={() => setFaqOpenIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left font-bold text-sm text-slate-900 flex justify-between items-center hover:bg-slate-50 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ml-3 ${
                        isOpen ? 'rotate-180 text-orange-500' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>15-Day All-Access Free Trial • Cancel Anytime</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Ready to Launch Your Digital Menu?
          </h2>
          <p className="text-sm sm:text-base text-orange-50 max-w-xl mx-auto leading-relaxed">
            Join modern restaurants using smart QR menus, zero-commission table ordering, and live kitchen displays.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setCurrentView('register')}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-black text-white font-black text-sm rounded-2xl shadow-2xl transition transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              Create Your Free Menu
            </button>
            <button
              onClick={() => setCurrentView('login')}
              className="w-full sm:w-auto px-8 py-4 bg-white/15 hover:bg-white/25 text-white border border-white/30 font-bold text-sm rounded-2xl transition cursor-pointer"
            >
              Partner Login
            </button>
          </div>
        </div>
      </section>

      {/* 13. FOOTER */}
      <footer className="bg-slate-950 text-white py-14 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                <ChefHat className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-tight">Menu.</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Smart QR digital menus, contactless table ordering, and live kitchen management for restaurants, cafes, and hotels.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300 mb-3">Platform</h4>
            <div className="space-y-2 text-xs text-slate-400 flex flex-col">
              <a href="#solutions" className="hover:text-white">Solutions</a>
              <a href="#features" className="hover:text-white">Features</a>
              <a href="#pricing" className="hover:text-white">Pricing</a>
              <a href="#demo" className="hover:text-white">Interactive Demo</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300 mb-3">Get Started</h4>
            <div className="space-y-2 text-xs text-slate-400 flex flex-col items-start">
              <button onClick={() => setCurrentView('register')} className="hover:text-white cursor-pointer">
                Start 15-Day Free Trial
              </button>
              <button onClick={() => setCurrentView('login')} className="hover:text-white cursor-pointer">
                Restaurant Login
              </button>
              <button onClick={openLiveCustomerDemo} className="hover:text-white cursor-pointer">
                Live Customer Menu
              </button>
              <button onClick={() => loginAs('OWNER', 'rest-1')} className="hover:text-white cursor-pointer">
                Demo Owner Dashboard
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300 mb-3">Resources</h4>
            <div className="space-y-2 text-xs text-slate-400 flex flex-col">
              <a href="#how-it-works" className="hover:text-white">How It Works</a>
              <a href="#faq" className="hover:text-white">FAQ</a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 border-t border-slate-900 text-center text-xs text-slate-500">
          © 2026 Menu. Smart QR Digital Menu &amp; Ordering Platform.
        </div>
      </footer>
    </div>
  );
};
