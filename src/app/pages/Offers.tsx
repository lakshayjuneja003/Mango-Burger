import { motion } from 'motion/react';
import { Tag, Clock, Gift } from 'lucide-react';
import { OfferCard } from '../components/OfferCard';
import { offers } from '../data/menuData';
import { Button } from '../components/Button';

export function Offers() {
  return (
    <main className="min-h-screen bg-[var(--background)]">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[var(--tomato-red)] to-[var(--primary)] text-white py-16 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              🔥 Hot Deals & Offers
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Save big on your favorite burgers and combos. Limited time offers!
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" aria-hidden="true"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" aria-hidden="true"></div>
      </section>

      {/* Features */}
      <section className="py-8 bg-[var(--card)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center flex-shrink-0">
                <Tag className="text-[var(--primary)]" size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Best Prices</h3>
                <p className="text-sm text-[var(--text-secondary)]">Guaranteed savings</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 flex items-center justify-center flex-shrink-0">
                <Clock className="text-[var(--accent)]" size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Limited Time</h3>
                <p className="text-sm text-[var(--text-secondary)]">Don't miss out</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--tomato-red)]/10 flex items-center justify-center flex-shrink-0">
                <Gift className="text-[var(--tomato-red)]" size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Student Specials</h3>
                <p className="text-sm text-[var(--text-secondary)]">Extra discounts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Offers */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {offers.map((offer) => (
              <OfferCard
                key={offer.id}
                {...offer}
                onClick={() => window.location.href = '/menu'}
              />
            ))}
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] rounded-[var(--radius-lg)] p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Order?
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
              Don't wait! These amazing deals won't last forever. Order now and enjoy delicious savings.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary">
                  Order via WhatsApp
                </Button>
              </a>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[var(--primary)]"
                onClick={() => window.location.href = '/menu'}
              >
                Browse Menu
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Terms & Conditions */}
      <section className="py-8 bg-[var(--background-alt)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-semibold text-lg mb-4">Terms & Conditions</h3>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            <li>• Offers valid for dine-in and takeaway only</li>
            <li>• Cannot be combined with other promotions</li>
            <li>• Student offers require valid student ID</li>
            <li>• Offers subject to availability</li>
            <li>• Management reserves the right to modify or discontinue offers</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
