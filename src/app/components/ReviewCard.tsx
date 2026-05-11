import { Star } from 'lucide-react';

interface ReviewCardProps {
  name: string;
  rating: number;
  comment: string;
  avatar?: string;
  date?: string;
}

export function ReviewCard({ name, rating, comment, avatar, date }: ReviewCardProps) {
  return (
    <article className="bg-[var(--card)] rounded-[var(--radius-md)] p-6 shadow-[var(--shadow-light)]">
      <div className="flex items-center mb-4">
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            className="w-12 h-12 rounded-full object-cover mr-3"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center font-bold text-lg mr-3" aria-hidden="true">
            {name.charAt(0)}
          </div>
        )}
        <div className="flex-1">
          <h4 className="font-semibold">{name}</h4>
          <div className="flex items-center gap-1" role="img" aria-label={`${rating} out of 5 stars`}>
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={i < rating ? 'fill-[var(--primary)] text-[var(--primary)]' : 'text-gray-300'}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      </div>
      <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{comment}</p>
      {date && (
        <p className="text-xs text-[var(--text-secondary)] mt-3">{date}</p>
      )}
    </article>
  );
}
