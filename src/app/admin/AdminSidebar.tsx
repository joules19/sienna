"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Package, ShoppingCart, Menu, X, LogOut, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/admin',          label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/products', label: 'Products',  icon: Package         },
  { href: '/admin/orders',   label: 'Orders',    icon: ShoppingCart    },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-5 border-b border-white/10">
        <Link href="/admin" onClick={() => setOpen(false)}>
          <span className="font-bungee-inline text-2xl text-cream tracking-wide">SIENNA</span>
        </Link>
        <p className="font-bungee text-[9px] text-brand/60 tracking-widest mt-1.5 uppercase">
          Admin Panel
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
        {NAV.map(item => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 font-barlow text-sm font-semibold transition-all",
                active
                  ? "bg-brand text-black"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              )}
            >
              <item.icon size={18} strokeWidth={2} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10 flex flex-col gap-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-4 py-2.5 font-barlow text-sm font-semibold text-white/50 hover:text-brand transition-colors"
        >
          <ExternalLink size={16} />
          View Shop
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-2.5 font-barlow text-sm font-semibold text-white/50 hover:text-red-400 transition-colors"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 bg-black z-40 flex-col shadow-xl border-r border-brand/20">
        <SidebarContent />
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-black px-4 py-3 flex items-center justify-between shadow-lg border-b border-brand/20">
        <Link href="/admin">
          <span className="font-bungee-inline text-xl text-cream">SIENNA</span>
        </Link>
        <button onClick={() => setOpen(true)} className="text-white p-1">
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/60 z-50 md:hidden"
            onClick={() => setOpen(false)}
          />
          <aside className="fixed left-0 top-0 h-full w-72 bg-black z-50 md:hidden shadow-2xl flex flex-col border-r border-brand/20">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <span className="font-bungee-inline text-xl text-cream">SIENNA</span>
              <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white">
                <X size={22} />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <SidebarContent />
            </div>
          </aside>
        </>
      )}

      {/* Spacer for mobile top bar */}
      <div className="md:hidden h-14" />
    </>
  );
}
