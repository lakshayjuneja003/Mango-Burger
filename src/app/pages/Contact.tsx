import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { Button } from '../components/Button';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 3000);
  };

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
              Get in Touch
            </h1>
            <p className="text-lg md:text-xl text-[var(--text-secondary)]">
              Have a question, feedback, or craving? We'd love to hear from you!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Contact Section */}
      <section className="py-8 bg-[var(--card)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="tel:+911234567890"
              className="flex items-center gap-4 p-4 rounded-lg hover:bg-[var(--background-alt)] transition-colors group"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--primary)] transition-colors">
                <Phone className="text-[var(--primary)] group-hover:text-white" size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Call Us</h3>
                <p className="text-sm text-[var(--text-secondary)]">+91 123-456-7890</p>
              </div>
            </a>

            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg hover:bg-[var(--background-alt)] transition-colors group"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--accent)] transition-colors">
                <MessageCircle className="text-[var(--accent)] group-hover:text-white" size={24} />
              </div>
              <div>
                <h3 className="font-semibold">WhatsApp</h3>
                <p className="text-sm text-[var(--text-secondary)]">Chat with us</p>
              </div>
            </a>

            <a
              href="mailto:hello@mangosburger.com"
              className="flex items-center gap-4 p-4 rounded-lg hover:bg-[var(--background-alt)] transition-colors group"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--tomato-red)]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--tomato-red)] transition-colors">
                <Mail className="text-[var(--tomato-red)] group-hover:text-white" size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Email Us</h3>
                <p className="text-sm text-[var(--text-secondary)]">hello@mangosburger.com</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-[var(--secondary)] mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--card)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--card)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--card)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--card)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-all resize-none"
                    placeholder="Tell us what's on your mind..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting || isSubmitted}
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : isSubmitted ? (
                    'Message Sent! ✓'
                  ) : (
                    <>
                      <Send className="mr-2" size={20} />
                      Send Message
                    </>
                  )}
                </Button>

                {isSubmitted && (
                  <p className="text-center text-[var(--success)] font-medium">
                    Thanks for reaching out! We'll get back to you soon.
                  </p>
                )}
              </form>
            </motion.div>

            {/* Contact Info & Hours */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-[var(--secondary)] mb-6">
                Visit Our Cafe
              </h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[var(--primary)]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Location</h3>
                    <p className="text-[var(--text-secondary)]">
                      123 Food Street, Near City Center<br />
                      Yamunanagar, Haryana 135001
                    </p>
                  </div>
                </div>

                <div className="bg-[var(--background-alt)] rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-4">Opening Hours</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[var(--text-secondary)]">Monday - Friday</span>
                      <span className="font-medium">11:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--text-secondary)]">Saturday - Sunday</span>
                      <span className="font-medium">11:00 AM - 11:00 PM</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[var(--primary)]/10 rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-2">Response Time</h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    We typically respond to inquiries within 2-4 hours during business hours.
                    For urgent matters, please call or WhatsApp us directly.
                  </p>
                </div>
              </div>

              {/* Map Preview */}
              <div className="rounded-[var(--radius-lg)] overflow-hidden shadow-[var(--shadow-medium)] h-[300px]">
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-[var(--background-alt)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[var(--secondary)] mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <details className="bg-[var(--card)] rounded-lg p-6 shadow-[var(--shadow-light)]">
              <summary className="font-semibold cursor-pointer">Do you offer delivery?</summary>
              <p className="mt-3 text-[var(--text-secondary)]">
                Currently, we offer takeaway and dine-in services. You can order via WhatsApp and pick up your food at our location.
              </p>
            </details>
            <details className="bg-[var(--card)] rounded-lg p-6 shadow-[var(--shadow-light)]">
              <summary className="font-semibold cursor-pointer">Are there vegetarian options?</summary>
              <p className="mt-3 text-[var(--text-secondary)]">
                Yes! We have a variety of delicious vegetarian burgers and sandwiches. Look for items marked with the "Veg" badge.
              </p>
            </details>
            <details className="bg-[var(--card)] rounded-lg p-6 shadow-[var(--shadow-light)]">
              <summary className="font-semibold cursor-pointer">Can I make reservations?</summary>
              <p className="mt-3 text-[var(--text-secondary)]">
                We operate on a first-come, first-served basis. However, for large groups (8+ people), please call us in advance.
              </p>
            </details>
            <details className="bg-[var(--card)] rounded-lg p-6 shadow-[var(--shadow-light)]">
              <summary className="font-semibold cursor-pointer">Do you cater for events?</summary>
              <p className="mt-3 text-[var(--text-secondary)]">
                Yes, we offer catering services for parties and events. Contact us for custom menu options and pricing.
              </p>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}
