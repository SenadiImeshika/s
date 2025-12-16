import Link from 'next/link';
import { Hospital, Twitter, Facebook, Instagram } from 'lucide-react';

const navItems = [
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="w-full bg-secondary">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Logo and About */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Hospital className="h-8 w-8 text-primary" />
              <span className="font-headline text-2xl font-bold">MediConnect Hub</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your trusted partner in health and wellness. Providing compassionate and comprehensive healthcare.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-headline text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact and Social */}
          <div>
            <h3 className="font-headline text-lg font-semibold">Connect With Us</h3>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p>123 Health St, Medville, MD 12345</p>
              <p>Email: info@mediconnect.hub</p>
              <p>Phone: (123) 456-7890</p>
            </div>
            <div className="mt-4 flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MediConnect Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
