import { type HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'glass' | 'outline' | 'ghost';
  glow?: 'teal' | 'purple' | 'pink' | 'none';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'glass', glow = 'none', ...props }, ref) => {
    const variants = {
      glass: 'bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl',
      outline: 'bg-transparent border border-white/10 rounded-2xl',
      ghost: 'bg-white/5 rounded-2xl',
    };

    const glows = {
      teal: 'galaxy-glow-teal',
      purple: 'galaxy-glow-purple',
      pink: 'galaxy-glow-pink',
      none: '',
    };

    return (
      <div
        ref={ref}
        className={cn(variants[variant], glows[glow], className)}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';

export { Card };
