import Link from 'next/link';
import Image from 'next/image';
import { Send, MessageCircle, Link as LinkIcon, Camera } from 'lucide-react';

const shopLinks = [
  { label: 'Mobile Phones', href: '/collections/phones' },
  { label: 'Apple MacBooks', href: '/collections/macbooks' },
  { label: 'Windows Laptops', href: '/collections/laptops' },
  { label: 'Desktop PCs', href: '/collections/desktops' },
  { label: 'Accessories', href: '/collections/accessories' },
];

const serviceLinks = [
  // { label: 'Phone Repairs', href: '/repairs' },
  { label: 'Sell Your Phone', href: '/sell' },
  { label: 'Trade In', href: '/sell' },
  { label: 'Business Enquiries', href: '/' },
];

const helpLinks = [
  { label: 'Orders & Shipping', href: '/' },
  { label: 'Returns Policy', href: '/' },
  { label: 'Warranty Info', href: '/' },
  { label: 'Contact Us', href: '/' },
  { label: 'FAQ', href: '/' },
];

const socialLinks = [
  { icon: Send, label: 'Twitter', href: '#' },
  { icon: MessageCircle, label: 'Facebook', href: '#' },
  { icon: LinkIcon, label: 'LinkedIn', href: '#' },
  { icon: Camera, label: 'Instagram', href: '#' },
];

const paymentMethods = ['VISA', 'MC', 'AMEX', 'PayPal', 'Apple Pay'];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] text-white">
      {/* Newsletter banner */}
      <div className="border-b border-gray-800/60">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-bungee text-xl text-white mb-1">GET EXCLUSIVE DEALS</h3>
            <p className="font-barlow text-sm text-gray-500">
              Be first to hear about flash sales, new arrivals and tech tips.
            </p>
          </div>
          <form
            onSubmit={e => e.preventDefault()}
            className="flex w-full md:w-auto gap-0"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 md:w-72 bg-gray-900 border border-gray-700 border-r-0 px-4 py-3 font-barlow text-sm text-white placeholder-gray-600 outline-none focus:border-brand transition-colors"
            />
            <button
              type="submit"
              className="bg-brand text-black font-bungee text-xs px-6 py-3 hover:bg-brand-hover transition-colors whitespace-nowrap"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand column */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="inline-block">
              <Image
                src="/assets/logo.png"
                alt="The Phone Shop"
                width={160}
                height={24}
                className="brightness-0 invert object-contain"
                style={{ height: '24px', width: 'auto' }}
              />
            </Link>
            <p className="font-barlow text-sm text-gray-500 leading-relaxed max-w-xs">
              Your trusted source for quality new and pre-owned tech. Buy, sell and repair with complete confidence. 12-month warranty on everything.
            </p>

            {/* Social links */}
            <div className="flex gap-2.5 mt-1">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 border border-gray-800 flex items-center justify-center text-gray-600 hover:border-brand hover:text-brand transition-all"
                >
                  <Icon size={15} />
                </Link>
              ))}
            </div>

            {/* Trust badges */}
            <div className="flex flex-col gap-1.5 mt-1">
              {['✓ Registered in England', '✓ SSL Secured Checkout', '✓ GDPR Compliant'].map(t => (
                <span key={t} className="font-barlow text-[11px] text-gray-600 font-medium">{t}</span>
              ))}
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="font-bungee text-xs text-brand mb-6 tracking-widest uppercase">Shop</h4>
            <ul className="flex flex-col gap-3">
              {shopLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="font-barlow text-sm text-gray-500 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bungee text-xs text-brand mb-6 tracking-widest uppercase">Services</h4>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="font-barlow text-sm text-gray-500 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-bungee text-xs text-brand mb-6 tracking-widest uppercase">Help</h4>
            <ul className="flex flex-col gap-3">
              {helpLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="font-barlow text-sm text-gray-500 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="font-barlow text-xs text-gray-600">
            © {year} The Phone Shop. All rights reserved. Registered in England.
          </p>

          {/* Payment methods */}
          <div className="flex items-center gap-2">
            <span className="font-barlow text-[10px] text-gray-700 uppercase tracking-wider mr-1">We accept</span>
            {paymentMethods.map(method => (
              <span
                key={method}
                className="border border-gray-800 px-2 py-0.5 font-barlow text-[10px] font-bold text-gray-500"
              >
                {method}
              </span>
            ))}
          </div>

          {/* Legal links */}
          <div className="flex gap-6">
            {['Terms', 'Privacy', 'Cookies'].map(text => (
              <Link key={text} href="#" className="font-barlow text-xs text-gray-600 hover:text-white transition-colors">
                {text}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
