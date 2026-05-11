import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { Search } from 'lucide-react';
import { FoodCard } from '../components/FoodCard';
import { CategoryTab } from '../components/CategoryTab';
import { menuItems } from '../data/menuData';
import { useCart } from '../context/CartContext';

type Category = 'All' | 'Burgers' | 'Sandwiches' | 'Fries' | 'Combos' | 'Drinks';

export function Menu() {
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam && ['Burgers', 'Sandwiches', 'Fries', 'Combos', 'Drinks'].includes(categoryParam)) {
      setActiveCategory(categoryParam as Category);
    }
  }, [searchParams]);

  const categories: { name: Category; icon: string }[] = [
    { name: 'All', icon: '🍽️' },
    { name: 'Burgers', icon: '🍔' },
    { name: 'Sandwiches', icon: '🥪' },
    { name: 'Fries', icon: '🍟' },
    { name: 'Combos', icon: '🎁' },
    { name: 'Drinks', icon: '🥤' }
  ];

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[var(--background)] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--secondary)] mb-4">
            Our Menu
          </h1>
          <p className="text-lg text-[var(--text-secondary)]">
            Explore our delicious selection of burgers, sandwiches, and more
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
            <input
              type="search"
              placeholder="Search for your favorite food..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-[var(--border)] bg-[var(--card)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-all"
              aria-label="Search menu items"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-8 overflow-x-auto pb-4">
          <div className="flex gap-3 min-w-max md:justify-center">
            {categories.map((category) => (
              <CategoryTab
                key={category.name}
                category={category.name}
                icon={category.icon}
                isActive={activeCategory === category.name}
                onClick={() => setActiveCategory(category.name)}
              />
            ))}
          </div>
        </div>

        {/* Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <FoodCard
                key={item.id}
                {...item}
                onAddToCart={() => addToCart(item)}
                onClick={() => window.location.href = `/product/${item.id}`}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-[var(--text-secondary)] mb-4">
              No items found matching your search
            </p>
            <p className="text-[var(--text-secondary)]">
              Try searching for something else or browse all categories
            </p>
          </div>
        )}

        {/* Items Count */}
        <div className="text-center mt-12">
          <p className="text-[var(--text-secondary)]">
            Showing {filteredItems.length} of {menuItems.length} items
          </p>
        </div>
      </div>
    </main>
  );
}
