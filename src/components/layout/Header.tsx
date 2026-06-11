"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { Search, User, ShoppingCart, ChevronDown, MapPin, Truck, ShieldCheck, Menu, X, ChevronRight, LogOut, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_ITEMS } from '@/lib/data';
import { useCart } from '@/lib/store';
import { useAuth } from '@/components/auth/AuthProvider';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = React.useState(false);
  const [activeMobileSub, setActiveMobileSub] = React.useState<string | null>(null);
  const [searchQuery, setSearchQuery] = React.useState('');

  const [userMenuOpen, setUserMenuOpen] = React.useState(false);
  // mounted gate: prevents Zustand localStorage rehydration from causing
  // a server/client HTML mismatch during React hydration.
  const [mounted, setMounted] = React.useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { items: cartItems, toggleCart } = useCart();
  const { user, loading: authLoading, signOut } = useAuth();

  React.useEffect(() => { setMounted(true); }, []);

  const cartCount = mounted
    ? cartItems.reduce((sum, i) => sum + i.quantity, 0)
    : 0;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileSearchOpen(false);
      setIsMobileMenuOpen(false);
    }
  };

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveMobileSub(null);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full flex flex-col bg-white">
      {/* Top Strip */}
      <div className="bg-black text-brand py-2 px-4 md:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-4 md:gap-6 animate-marquee md:animate-none whitespace-nowrap">
            {[
              { icon: ShieldCheck, text: "12-Month Warranty" },
              { icon: Truck, text: "Free Next-Day Delivery" },
              { icon: MapPin, text: "UK Based Support" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1.5 whitespace-nowrap">
                <item.icon size={14} strokeWidth={2.5} />
                <span className="font-barlow text-[10px] md:text-[11px] font-bold tracking-wider uppercase">{item.text}</span>
              </div>
            ))}
          </div>
          <div className="hidden md:flex gap-4">
            <Link href="/help" className="font-barlow text-[11px] font-bold text-white hover:text-brand transition-colors tracking-wider uppercase">Help</Link>
            <Link href="/track" className="font-barlow text-[11px] font-bold text-white hover:text-brand transition-colors tracking-wider uppercase">Track Order</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b border-gray-100 py-3 md:py-4 px-4 md:px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 md:gap-8">
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-1.5 -ml-1.5 text-gray-700"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 mr-auto md:mr-0">
            <Image
              src="/assets/logo.png"
              alt="The Phone Shop"
              width={160}
              height={24}
              priority
              className="brightness-0 object-contain"
              style={{ height: '24px', width: '200px' }}
            />
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-grow max-w-xl relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for phones, MacBooks, accessories..."
              className="w-full bg-[#F5F5F5] border-none py-2.5 pl-10 pr-4 font-barlow text-sm focus:ring-2 focus:ring-brand transition-all outline-none"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </form>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-6 flex-shrink-0">
            <button
              className="md:hidden p-1.5 text-gray-700"
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              aria-label="Search"
            >
              <Search size={22} />
            </button>
            {/* Account button — desktop */}
            <div className="hidden sm:block relative">
              {!authLoading && user ? (
                <>
                  <button
                    onClick={() => setUserMenuOpen((v) => !v)}
                    className="flex flex-col items-center gap-0.5 text-gray-700 hover:text-black transition-colors"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#1A2B5E] flex items-center justify-center text-brand font-bungee text-xs">
                      {(user.user_metadata?.full_name ?? user.email ?? 'U').charAt(0).toUpperCase()}
                    </div>
                    <span className="font-barlow text-[10px] font-bold uppercase leading-none">Account</span>
                  </button>
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        className="absolute right-0 top-full mt-2 w-48 bg-white border-2 border-gray-100 shadow-retro-sm z-50"
                        onMouseLeave={() => setUserMenuOpen(false)}
                      >
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="font-barlow text-xs font-bold text-gray-800 truncate">
                            {user.user_metadata?.full_name || 'My Account'}
                          </p>
                          <p className="font-barlow text-[10px] text-gray-400 truncate">{user.email}</p>
                        </div>
                        <Link
                          href="/account/orders"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-3 font-barlow text-sm text-gray-700 hover:bg-[#F8F8F8] hover:text-[#1A2B5E] transition-colors"
                        >
                          <Package size={14} /> My Orders
                        </Link>
                        <Link
                          href="/account/profile"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-3 font-barlow text-sm text-gray-700 hover:bg-[#F8F8F8] hover:text-[#1A2B5E] transition-colors border-b border-gray-100"
                        >
                          <User size={14} /> My Profile
                        </Link>
                        <button
                          onClick={() => { setUserMenuOpen(false); signOut(); }}
                          className="flex items-center gap-2 w-full px-4 py-3 font-barlow text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                          <LogOut size={14} /> Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link
                  href="/account/login"
                  className="flex flex-col items-center gap-0.5 text-gray-700 hover:text-black transition-colors"
                >
                  <User size={20} strokeWidth={2} />
                  <span className="font-barlow text-[10px] font-bold uppercase leading-none">Sign In</span>
                </Link>
              )}
            </div>
            {/* Mobile: icon-only cart */}
            <button
              onClick={() => toggleCart(true)}
              className="relative p-1.5 text-gray-700 hover:text-black transition-colors md:hidden"
              aria-label="Open cart"
            >
              <ShoppingCart size={22} strokeWidth={2} />
              {mounted && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand text-black font-bungee text-[9px] min-w-[16px] h-4 flex items-center justify-center rounded-full px-1 leading-none">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Desktop: icon-only cart */}
            <button
              onClick={() => toggleCart(true)}
              className="relative p-1.5 text-gray-700 hover:text-black transition-colors hidden md:flex"
              aria-label="Open cart"
            >
              <ShoppingCart size={22} strokeWidth={2} />
              {mounted && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand text-black font-bungee text-[9px] min-w-[16px] h-4 flex items-center justify-center rounded-full px-1 leading-none">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Input */}
      <AnimatePresence>
        {isMobileSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-b border-gray-100 bg-white overflow-hidden"
          >
            <form onSubmit={handleSearch} className="p-4">
              <div className="relative">
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-[#F5F5F5] border-none py-3 pl-11 pr-4 font-barlow text-base focus:ring-2 focus:ring-brand transition-all outline-none"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Navigation */}
      <nav
        className="hidden md:block bg-[#1A2B5E] border-b-[3px] border-brand"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.k}
              className="relative"
              onMouseEnter={() => setOpenMenu(item.k)}
            >
              <Link
                href={`/collections/${item.k}`}
                className={cn(
                  "flex items-center gap-1.5 h-11 px-4 font-barlow text-[13px] font-semibold whitespace-nowrap transition-colors border-b-[3px]",
                  pathname.includes(item.k)
                    ? "text-brand border-brand"
                    : "text-white border-transparent hover:text-brand"
                )}
              >
                {item.l}
                <ChevronDown className={cn("opacity-60 transition-transform duration-200", openMenu === item.k && "rotate-180")} size={12} strokeWidth={3} />
              </Link>

              {openMenu === item.k && (
                <div className="absolute top-full left-0 bg-white border-t-[3px] border-brand min-w-[200px] shadow-2xl z-50 py-1">
                  {item.sub.map((subItem) => (
                    <Link
                      key={subItem}
                      href={`/collections/${item.k}?sub=${encodeURIComponent(subItem)}`}
                      className="block px-4 py-2.5 font-barlow text-[13px] font-medium text-gray-700 hover:bg-brand hover:text-black hover:font-bold transition-all border-b border-gray-50 last:border-none"
                      onClick={() => setOpenMenu(null)}
                    >
                      {subItem}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* <Link
            href="/repairs"
            className={cn(
              "flex items-center h-11 px-4 font-barlow text-[13px] font-semibold whitespace-nowrap transition-colors border-b-[3px]",
              pathname === "/repairs" ? "text-brand border-brand" : "text-white/70 border-transparent hover:text-brand"
            )}
          >
            Repairs
          </Link> */}

          {/* <Link
            href="/sell"
            className={cn(
              "flex items-center h-11 px-6 font-barlow text-[13px] font-bold whitespace-nowrap transition-all ml-auto",
              pathname === "/sell" ? "bg-brand text-black" : "bg-brand text-black hover:bg-brand-hover"
            )}
          >
            Sell Your Phone
          </Link> */}
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-[60] md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[85%] max-w-sm bg-white z-[70] md:hidden flex flex-col shadow-2xl"
            >
              {/* Mobile Menu Header */}
              <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-black text-brand">
                <Image
                  src="/assets/logo.png"
                  alt="Logo"
                  width={120}
                  height={18}
                  className="h-4.5 w-auto brightness-0 invert"
                />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 text-white hover:text-brand"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Mobile Menu Content */}
              <div className="flex-grow overflow-y-auto py-2">
                <div className="px-4 py-2">
                  <h3 className="font-bungee text-[10px] text-gray-400 tracking-widest uppercase mb-4">Shop Categories</h3>
                  <div className="flex flex-col gap-1">
                    {NAV_ITEMS.map((item) => (
                      <div key={item.k} className="flex flex-col">
                        <button
                          onClick={() => setActiveMobileSub(activeMobileSub === item.k ? null : item.k)}
                          className={cn(
                            "flex items-center justify-between py-3.5 px-1 font-barlow text-[15px] font-bold border-b border-gray-50",
                            activeMobileSub === item.k ? "text-brand" : "text-black"
                          )}
                        >
                          {item.l}
                          <ChevronDown size={16} className={cn("transition-transform duration-200", activeMobileSub === item.k && "rotate-180")} />
                        </button>

                        <AnimatePresence>
                          {activeMobileSub === item.k && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden bg-[#F8F8F8]"
                            >
                              <div className="flex flex-col py-1">
                                {item.sub.map((sub) => (
                                  <Link
                                    key={sub}
                                    href={`/collections/${item.k}?sub=${encodeURIComponent(sub)}`}
                                    className="py-3 px-6 font-barlow text-sm font-medium text-gray-600 border-b border-white/50 last:border-none"
                                  >
                                    {sub}
                                  </Link>
                                ))}
                                <Link
                                  href={`/collections/${item.k}`}
                                  className="py-3 px-6 font-barlow text-sm font-bold text-black bg-brand/10"
                                >
                                  View All {item.l}
                                </Link>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>

                {/* <div className="px-4 py-6">
                  <h3 className="font-bungee text-[10px] text-gray-400 tracking-widest uppercase mb-4">Other Services</h3>
                  <div className="flex flex-col gap-2">
                    <Link
                      href="/repairs"
                      className="flex items-center justify-between py-3.5 px-4 bg-[#F8F8F8] font-barlow text-[15px] font-bold text-[#1A2B5E]"
                    >
                      Device Repairs
                      <ChevronRight size={16} />
                    </Link>
                    <Link
                      href="/sell"
                      className="flex items-center justify-between py-3.5 px-4 bg-brand font-barlow text-[15px] font-extrabold text-black shadow-retro-sm"
                    >
                      Sell Your Phone
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </div> */}
              </div>

              {/* Mobile Menu Footer */}
              <div className="p-6 bg-gray-50 border-t border-gray-100 mt-auto">
                <div className="flex flex-col gap-4">
                  {user ? (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#1A2B5E] flex items-center justify-center text-brand font-bungee text-sm">
                        {(user.user_metadata?.full_name ?? user.email ?? 'U').charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-barlow text-xs font-bold text-black truncate">
                          {user.user_metadata?.full_name || 'My Account'}
                        </p>
                        <div className="flex gap-3">
                          <Link href="/account/orders" className="font-barlow text-xs text-[#1A2B5E] underline font-bold">Orders</Link>
                          <button onClick={signOut} className="font-barlow text-xs text-red-500 underline font-bold">Sign Out</button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="font-barlow text-xs text-gray-500 font-bold uppercase tracking-tight">Welcome</p>
                        <Link href="/account/login" className="font-barlow text-sm font-extrabold text-black underline">
                          Sign In / Register
                        </Link>
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-3">
                    <Link href="/help" className="py-2 px-3 bg-white border border-gray-200 font-barlow text-[11px] font-bold text-center uppercase tracking-widest">Help Center</Link>
                    <Link href="/track" className="py-2 px-3 bg-white border border-gray-200 font-barlow text-[11px] font-bold text-center uppercase tracking-widest">Track Order</Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
