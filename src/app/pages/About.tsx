import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '../components/Button';

export function About() {
  return (
    <main className="min-h-screen bg-[var(--background)]">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[var(--soft-cream)] to-[var(--background-alt)] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--secondary)] mb-6">
              About <span className="text-[var(--primary)]">Mango's Burger</span>
            </h1>
            <p className="text-lg md:text-xl text-[var(--text-secondary)]">
              Serving the freshest, most delicious burgers in Yamunanagar since 2020
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary)] mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
                <p>
                  What started as a small dream in 2020 has grown into Yamunanagar's favorite burger destination. At Mango's Burger Cafe, we believe that great food brings people together.
                </p>
                <p>
                  Every burger we serve is made with fresh, quality ingredients and a whole lot of love. From our signature sauces to our perfectly grilled patties, we pay attention to every detail to ensure you get the best burger experience.
                </p>
                <p>
                  We're not just a burger joint – we're a community hub where students, families, and food lovers come together to enjoy delicious food in a warm, welcoming atmosphere.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop"
                alt="Restaurant interior"
                className="rounded-[var(--radius-lg)] shadow-[var(--shadow-medium)] w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-[var(--background-alt)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary)] mb-4">
              What We Stand For
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-[var(--card)] rounded-[var(--radius-md)] p-8 text-center shadow-[var(--shadow-light)]"
            >
              <div className="text-4xl mb-4" aria-hidden="true">🍔</div>
              <h3 className="font-bold text-xl mb-3">Quality First</h3>
              <p className="text-[var(--text-secondary)]">
                Only the freshest ingredients make it into our kitchen. No compromises.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-[var(--card)] rounded-[var(--radius-md)] p-8 text-center shadow-[var(--shadow-light)]"
            >
              <div className="text-4xl mb-4" aria-hidden="true">❤️</div>
              <h3 className="font-bold text-xl mb-3">Made with Love</h3>
              <p className="text-[var(--text-secondary)]">
                Every burger is crafted with care and passion by our dedicated team.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-[var(--card)] rounded-[var(--radius-md)] p-8 text-center shadow-[var(--shadow-light)]"
            >
              <div className="text-4xl mb-4" aria-hidden="true">👥</div>
              <h3 className="font-bold text-xl mb-3">Community Focus</h3>
              <p className="text-[var(--text-secondary)]">
                Supporting local students and families with great food at fair prices.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary)] mb-4">
              Visit Us Today
            </h2>
            <p className="text-lg text-[var(--text-secondary)]">
              Come experience the best burgers in town
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-[var(--primary)]" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Address</h3>
                  <p className="text-[var(--text-secondary)]">
                    123 Food Street, Near City Center<br />
                    Yamunanagar, Haryana 135001
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2"
                  >
                    <Button size="sm" variant="outline">Get Directions</Button>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-[var(--accent)]" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Phone</h3>
                  <a
                    href="tel:+911234567890"
                    className="text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors"
                  >
                    +91 123-456-7890
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--tomato-red)]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-[var(--tomato-red)]" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Email</h3>
                  <a
                    href="mailto:hello@mangosburger.com"
                    className="text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors"
                  >
                    hello@mangosburger.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--mint-green)]/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-[var(--mint-green)]" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Opening Hours</h3>
                  <p className="text-[var(--text-secondary)]">
                    Monday - Sunday<br />
                    11:00 AM - 10:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-[var(--radius-lg)] overflow-hidden shadow-[var(--shadow-medium)] h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109740.8871383673!2d77.1824654!3d30.1290089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390eff18428d7fe9%3A0x9b2e88e3a722b0ed!2sYamunanagar%2C%20Haryana!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mango's Burger Cafe location map"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
