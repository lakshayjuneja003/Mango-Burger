import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, Star, MapPin } from 'lucide-react';
import { Button } from '../components/Button';
import { FoodCard } from '../components/FoodCard';
import { OfferCard } from '../components/OfferCard';
import { ReviewCard } from '../components/ReviewCard';
import { menuItems, offers, reviews } from '../data/menuData';
import { useCart } from '../context/CartContext';

export function Home() {
  const { addToCart } = useCart();
  const featuredItems = menuItems.filter(item => item.badge === 'Bestseller').slice(0, 4);
  const topOffers = offers.slice(0, 3);
  const latestReviews = reviews.slice(0, 3);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[var(--soft-cream)] to-[var(--background-alt)] py-16 md:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--secondary)] mb-4">
                Bite Into <span className="text-[var(--primary)]">Happiness</span> 🍔
              </h1>
              <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-8">
                Fresh. Juicy. Made for your cravings.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/menu">
                  <Button size="lg">
                    View Menu <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="lg">
                    Order Now
                  </Button>
                </a>
              </div>
              <div className="flex items-center gap-6 mt-8">
                <div className="flex items-center gap-2">
                  <Star className="fill-[var(--primary)] text-[var(--primary)]" size={24} />
                  <span className="font-semibold">4.8 Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="text-[var(--primary)]" size={24} />
                  <span className="font-semibold">Yamunanagar</span>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Animated Burger */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10"
              >
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=800&fit=crop"
                  alt="Delicious burger"
                  className="w-full h-auto rounded-3xl shadow-[var(--shadow-hover)]"
                />
              </motion.div>
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-[var(--primary)] rounded-full blur-3xl opacity-30" aria-hidden="true"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[var(--accent)] rounded-full blur-3xl opacity-30" aria-hidden="true"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Items Section */}
      <section className="py-16 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary)] mb-4">
              Bestsellers You'll Love
            </h2>
            <p className="text-lg text-[var(--text-secondary)]">
              Our most popular items, loved by thousands
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((item) => (
              <FoodCard
                key={item.id}
                {...item}
                onAddToCart={() => addToCart(item)}
                onClick={() => window.location.href = `/product/${item.id}`}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/menu">
              <Button size="lg" variant="outline">
                View Full Menu <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="py-16 bg-[var(--background-alt)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary)] mb-4">
              🔥 Hot Deals & Offers
            </h2>
            <p className="text-lg text-[var(--text-secondary)]">
              Save more with our exclusive deals
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topOffers.map((offer) => (
              <OfferCard
                key={offer.id}
                {...offer}
                onClick={() => window.location.href = '/offers'}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/offers">
              <Button size="lg">
                View All Offers <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Category Preview Section */}
      <section className="py-16 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary)] mb-4">
              Explore Our Menu
            </h2>
            <p className="text-lg text-[var(--text-secondary)]">
              From burgers to combos, we've got it all
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {['Burgers', 'Sandwiches', 'Fries', 'Combos', 'Drinks'].map((category) => (
              <Link
                key={category}
                to={`/menu?category=${category}`}
                className="group"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-[var(--card)] rounded-[var(--radius-md)] p-6 text-center shadow-[var(--shadow-light)] hover:shadow-[var(--shadow-medium)] transition-all"
                >
                  <span className="text-4xl mb-3 block" aria-hidden="true">
                    {category === 'Burgers' && '🍔'}
                    {category === 'Sandwiches' && '🥪'}
                    {category === 'Fries' && '🍟'}
                    {category === 'Combos' && '🎁'}
                    {category === 'Drinks' && '🥤'}
                  </span>
                  <h3 className="font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors">
                    {category}
                  </h3>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-[var(--background-alt)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary)] mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-[var(--text-secondary)]">
              Real reviews from real food lovers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestReviews.map((review) => (
              <ReviewCard key={review.id} {...review} />
            ))}
          </div>
        </div>
      </section>

      {/* Location Preview Section */}
      <section className="py-16 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary)] mb-4">
                Visit Us Today
              </h2>
              <p className="text-lg text-[var(--text-secondary)] mb-6">
                Come experience the best burgers in Yamunanagar. We're open every day from 11 AM to 10 PM.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-[var(--primary)] mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold mb-1">Address</h4>
                    <p className="text-[var(--text-secondary)]">123 Food Street, Yamunanagar, Haryana 135001</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Link to="/about">
                  <Button size="lg">
                    Get Directions <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="rounded-[var(--radius-lg)] overflow-hidden shadow-[var(--shadow-medium)] h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109740.8871383673!2d77.1824654!3d30.1290089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390eff18428d7fe9%3A0x9b2e88e3a722b0ed!2sYamunanagar%2C%20Haryana!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mango's Burger Cafe location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky CTA for Mobile */}
      <div className="fixed bottom-4 right-4 z-40 md:hidden">
        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
          <Button size="lg" className="shadow-[var(--shadow-hover)]">
            Order Now
          </Button>
        </a>
      </div>
    </main>
  );
}
