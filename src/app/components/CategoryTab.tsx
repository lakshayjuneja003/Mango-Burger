import { motion } from 'motion/react';

interface CategoryTabProps {
  category: string;
  isActive: boolean;
  onClick: () => void;
  icon?: string;
}

export function CategoryTab({ category, isActive, onClick, icon }: CategoryTabProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        px-6 py-3 rounded-full font-medium whitespace-nowrap transition-all duration-200
        ${isActive
          ? 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--shadow-medium)]'
          : 'bg-[var(--card)] text-[var(--text-primary)] hover:bg-[var(--background-alt)]'
        }
      `}
      aria-pressed={isActive}
      aria-label={`Filter by ${category}`}
    >
      {icon && <span className="mr-2" aria-hidden="true">{icon}</span>}
      {category}
    </motion.button>
  );
}
