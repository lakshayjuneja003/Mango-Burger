import { motion } from 'motion/react';
import { Tag } from 'lucide-react';

interface OfferCardProps {
  title: string;
  description: string;
  discount: string;
  image: string;
  validUntil?: string;
  onClick?: () => void;
}

export function OfferCard({ title, description, discount, image, validUntil, onClick }: OfferCardProps) {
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
      aria-label={`${title} - ${discount} off`}
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 bg-[var(--tomato-red)] text-white px-4 py-2 rounded-full font-bold">
          {discount}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-xl flex-1">{title}</h3>
          <Tag className="text-[var(--primary)] flex-shrink-0 ml-2" size={20} aria-hidden="true" />
        </div>
        <p className="text-[var(--text-secondary)] text-sm mb-3">{description}</p>
        {validUntil && (
          <p className="text-xs text-[var(--text-secondary)]">Valid until: {validUntil}</p>
        )}
      </div>
    </motion.article>
  );
}
