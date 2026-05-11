import { Link } from 'react-router';
import { ShoppingBag, Minus, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  const handleCheckout = () => {
    const orderDetails = cart.map(item => {
      const addonsText = item.selectedAddons.length > 0
        ? ` + ${item.selectedAddons.map(a => a.name).join(', ')}`
        : '';
      return `${item.quantity}x ${item.name}${addonsText} - ₹${(item.price + item.selectedAddons.reduce((sum, a) => sum + a.price, 0)) * item.quantity}`;
    }).join('%0A');

    const total = getTotalPrice();
    const message = `Hi! I'd like to order:%0A%0A${orderDetails}%0A%0ATotal: ₹${total}`;
    const whatsappUrl = `https://wa.me/1234567890?text=${message}`;

    window.open(whatsappUrl, '_blank');
  };

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[var(--background)] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-32 h-32 mx-auto mb-6 bg-[var(--background-alt)] rounded-full flex items-center justify-center">
            <ShoppingBag size={64} className="text-[var(--text-secondary)]" />
          </div>
          <h1 className="text-3xl font-bold text-[var(--secondary)] mb-4">
            Your Cart is Empty
          </h1>
          <p className="text-[var(--text-secondary)] mb-8">
            Looks like you haven't added any delicious items to your cart yet.
          </p>
          <Link to="/menu">
            <Button size="lg">Browse Menu</Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--background)] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--primary)] mb-4 transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Continue Shopping</span>
            </Link>
            <h1 className="text-4xl font-bold text-[var(--secondary)]">Your Cart</h1>
            <p className="text-[var(--text-secondary)] mt-2">
              {cart.reduce((total, item) => total + item.quantity, 0)} items in your cart
            </p>
          </div>
          <Button
            variant="outline"
            onClick={clearCart}
            className="hidden sm:inline-flex"
          >
            Clear Cart
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => {
              const itemTotal = (item.price + item.selectedAddons.reduce((sum, addon) => sum + addon.price, 0)) * item.quantity;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="bg-[var(--card)] rounded-[var(--radius-md)] p-4 sm:p-6 shadow-[var(--shadow-light)]"
                >
                  <div className="flex gap-4">
                    {/* Item Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg flex-shrink-0"
                    />

                    {/* Item Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-lg truncate">{item.name}</h3>
                          {item.badge && (
                            <span className="inline-block mt-1 px-2 py-1 bg-[var(--primary)]/10 text-[var(--primary)] text-xs rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-[var(--tomato-red)] hover:bg-[var(--tomato-red)]/10 rounded-lg transition-colors flex-shrink-0"
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>

                      <p className="text-sm text-[var(--text-secondary)] mb-3">
                        ₹{item.price} each
                      </p>

                      {/* Add-ons */}
                      {item.selectedAddons.length > 0 && (
                        <div className="mb-3">
                          <p className="text-xs font-medium text-[var(--text-secondary)] mb-1">Add-ons:</p>
                          <div className="flex flex-wrap gap-2">
                            {item.selectedAddons.map((addon) => (
                              <span
                                key={addon.name}
                                className="text-xs px-2 py-1 bg-[var(--background-alt)] rounded-full"
                              >
                                {addon.name} (+₹{addon.price})
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full bg-[var(--background-alt)] flex items-center justify-center hover:bg-[var(--primary)] hover:text-white transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="font-semibold w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full bg-[var(--background-alt)] flex items-center justify-center hover:bg-[var(--primary)] hover:text-white transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <span className="font-bold text-lg text-[var(--primary)]">
                          ₹{itemTotal}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[var(--card)] rounded-[var(--radius-md)] p-6 shadow-[var(--shadow-medium)] sticky top-24">
              <h2 className="text-2xl font-bold text-[var(--secondary)] mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Subtotal</span>
                  <span className="font-semibold">₹{getTotalPrice()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Tax (5%)</span>
                  <span className="font-semibold">₹{Math.round(getTotalPrice() * 0.05)}</span>
                </div>
                <div className="border-t border-[var(--border)] pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-2xl font-bold text-[var(--primary)]">
                      ₹{Math.round(getTotalPrice() * 1.05)}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full mb-4"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </Button>

              <Button
                size="md"
                variant="outline"
                className="w-full"
                onClick={clearCart}
              >
                Clear Cart
              </Button>

              <div className="mt-6 p-4 bg-[var(--background-alt)] rounded-lg">
                <p className="text-xs text-[var(--text-secondary)] text-center">
                  By proceeding, you'll be redirected to WhatsApp to complete your order
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
