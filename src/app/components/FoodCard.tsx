import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { Button } from './Button';

interface FoodCardProps {
  id: string;
  name: string;
  description?: string;
  price: number;
  image: string;
  category?: string;
  badge?: 'Bestseller' | 'New' | 'Veg';
  onAddToCart?: (id: string) => void;
  onClick?: () => void;
}

export function FoodCard({
  id,
  name,
  description,
  price,
  image,
  badge,
  onAddToCart,
  onClick
}: FoodCardProps) {
  const badgeColors = {
    Bestseller: 'bg-[var(--tomato-red)] text-white',
    New: 'bg-[var(--accent)] text-white',
    Veg: 'bg-[var(--success)] text-white'
  };

  return (
    <motion.article
      whileHover={{ y: -8, boxShadow: 'var(--shadow-hover)' }}
      transition={{ duration: 0.2 }}
      className="bg-[var(--card)] rounded-[var(--radius-md)] overflow-hidden shadow-[var(--shadow-light)] cursor-pointer"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      aria-label={`${name}, ₹${price}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          loading="lazy"
        />
        {badge && (
          <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${badgeColors[badge]}`}>
            {badge}
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1">{name}</h3>
        {description && (
          <p className="text-[var(--text-secondary)] text-sm mb-3 line-clamp-2">{description}</p>
        )}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-[var(--primary)]">₹{price}</span>
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart?.(id);
            }}
            aria-label={`Add ${name} to cart`}
          >
            <ShoppingCart size={16} className="mr-2" />
            Add
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
