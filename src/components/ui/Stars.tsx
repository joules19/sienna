import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarsProps {
  rating: number;
  maxRating?: number;
  className?: string;
}

export function Stars({ rating, maxRating = 5, className }: StarsProps) {
  return (
    <div 
      className={cn("flex items-center gap-0.5", className)} 
      aria-label={`Rating: ${rating} out of ${maxRating} stars`}
    >
      {Array.from({ length: maxRating }).map((_, i) => (
        <Star
          key={i}
          size={12}
          className={cn(
            "fill-current",
            i < Math.round(rating) ? "text-brand" : "text-gray-300"
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
