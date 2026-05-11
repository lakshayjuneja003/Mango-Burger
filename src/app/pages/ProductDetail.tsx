import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, Minus, Plus, ShoppingCart } from 'lucide-react';
import { Button } from '../components/Button';
import { FoodCard } from '../components/FoodCard';
import { menuItems } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<{ name: string; price: number }[]>([]);

  const product = menuItems.find((item) => item.id === id);

  if (!product) {
    return (
      <main className="min-h-screen bg-[var(--background)] flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[var(--secondary)] mb-4">Product Not Found</h1>
          <p className="text-[var(--text-secondary)] mb-6">
            Sorry, we couldn't find the item you're looking for.
          </p>
          <Link to="/menu">
            <Button>Back to Menu</Button>
          </Link>
        </div>
      </main>
    );
  }

  const relatedItems = menuItems
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const handleAddonToggle = (addon: { name: string; price: number }) => {
    setSelectedAddons((prev) => {
      const exists = prev.find((a) => a.name === addon.name);
      if (exists) {
        return prev.filter((a) => a.name !== addon.name);
      }
      return [...prev, addon];
    });
  };

  const getTotalPrice = () => {
    const addonsTotal = selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
    return (product.price + addonsTotal) * quantity;
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedAddons);
    }
    window.location.href = '/cart';
  };

  return (
    <main className="min-h-screen bg-[var(--background)] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/menu" className="inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--primary)] mb-8 transition-colors">
          <ArrowLeft size={20} />
          <span>Back to Menu</span>
        </Link>

        {/* Product Details */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto rounded-[var(--radius-lg)] shadow-[var(--shadow-medium)]"
            />
            {product.badge && (
              <span className="absolute top-4 right-4 bg-[var(--tomato-red)] text-white px-4 py-2 rounded-full font-bold">
                {product.badge}
              </span>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold text-[var(--secondary)] mb-4">
              {product.name}
            </h1>
            <p className="text-lg text-[var(--text-secondary)] mb-6">
              {product.description}
            </p>
            <div className="text-3xl font-bold text-[var(--primary)] mb-6">
              ₹{product.price}
            </div>

            {/* Ingredients */}
            {product.ingredients && product.ingredients.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-3">Ingredients</h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient) => (
                    <span
                      key={ingredient}
                      className="px-3 py-1 bg-[var(--background-alt)] rounded-full text-sm"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Add-ons */}
            {product.addons && product.addons.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-3">Customize Your Order</h3>
                <div className="space-y-3">
                  {product.addons.map((addon) => {
                    const isSelected = selectedAddons.find((a) => a.name === addon.name);
                    return (
                      <label
                        key={addon.name}
                        className="flex items-center justify-between p-3 bg-[var(--card)] rounded-lg border-2 border-[var(--border)] cursor-pointer hover:border-[var(--primary)] transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={!!isSelected}
                            onChange={() => handleAddonToggle(addon)}
                            className="w-5 h-5 accent-[var(--primary)] cursor-pointer"
                            aria-label={`Add ${addon.name} for ₹${addon.price}`}
                          />
                          <span className="font-medium">{addon.name}</span>
                        </div>
                        <span className="text-[var(--primary)] font-semibold">+₹{addon.price}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 rounded-full bg-[var(--card)] border-2 border-[var(--border)] flex items-center justify-center hover:border-[var(--primary)] transition-all"
                  aria-label="Decrease quantity"
                >
                  <Minus size={20} />
                </button>
                <span className="text-2xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 rounded-full bg-[var(--card)] border-2 border-[var(--border)] flex items-center justify-center hover:border-[var(--primary)] transition-all"
                  aria-label="Increase quantity"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            {/* Total Price */}
            <div className="bg-[var(--background-alt)] rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[var(--text-secondary)]">Subtotal</span>
                <span className="font-semibold">₹{product.price * quantity}</span>
              </div>
              {selectedAddons.length > 0 && (
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[var(--text-secondary)]">Add-ons</span>
                  <span className="font-semibold">
                    ₹{selectedAddons.reduce((sum, addon) => sum + addon.price, 0) * quantity}
                  </span>
                </div>
              )}
              <div className="border-t border-[var(--border)] pt-2 mt-2">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-2xl font-bold text-[var(--primary)]">₹{getTotalPrice()}</span>
                </div>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              size="lg"
              className="w-full"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="mr-2" size={20} />
              Add to Cart - ₹{getTotalPrice()}
            </Button>
          </motion.div>
        </div>

        {/* Related Items */}
        {relatedItems.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold text-[var(--secondary)] mb-8">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedItems.map((item) => (
                <FoodCard
                  key={item.id}
                  {...item}
                  onAddToCart={() => addToCart(item)}
                  onClick={() => window.location.href = `/product/${item.id}`}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
