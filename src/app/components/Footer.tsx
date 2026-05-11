import { Link } from 'react-router';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[var(--secondary)] text-[var(--secondary-foreground)] pt-12 pb-6" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl" aria-hidden="true">🍔</span>
              <span className="font-bold text-xl">
                Mango's <span className="text-[var(--primary)]">Burger</span>
              </span>
            </div>
            <p className="text-sm opacity-90">
              Fresh. Juicy. Made for your cravings.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm opacity-90 hover:opacity-100 hover:text-[var(--primary)] transition-colors">Home</Link></li>
              <li><Link to="/menu" className="text-sm opacity-90 hover:opacity-100 hover:text-[var(--primary)] transition-colors">Menu</Link></li>
              <li><Link to="/offers" className="text-sm opacity-90 hover:opacity-100 hover:text-[var(--primary)] transition-colors">Offers</Link></li>
              <li><Link to="/about" className="text-sm opacity-90 hover:opacity-100 hover:text-[var(--primary)] transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-sm opacity-90">
                <Phone size={16} aria-hidden="true" />
                <a href="tel:+911234567890" className="hover:text-[var(--primary)] transition-colors">+91 123-456-7890</a>
              </li>
              <li className="flex items-center space-x-2 text-sm opacity-90">
                <Mail size={16} aria-hidden="true" />
                <a href="mailto:hello@mangosburger.com" className="hover:text-[var(--primary)] transition-colors">hello@mangosburger.com</a>
              </li>
              <li className="flex items-start space-x-2 text-sm opacity-90">
                <MapPin size={16} className="mt-1 flex-shrink-0" aria-hidden="true" />
                <span>123 Food Street, Yamunanagar, Haryana</span>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h3 className="font-semibold mb-4">Opening Hours</h3>
            <p className="text-sm opacity-90 mb-4">
              Mon - Sun: 11:00 AM - 10:00 PM
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--primary)] transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--primary)] transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center">
          <p className="text-sm opacity-75">
            © {new Date().getFullYear()} Mango's Burger Cafe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
