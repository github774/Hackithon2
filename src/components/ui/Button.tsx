import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent-teal' | 'accent-purple' | 'accent-pink';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-white text-galaxy-900 hover:bg-white/90',
      secondary: 'bg-galaxy-800 text-white hover:bg-galaxy-700 border border-white/10',
      outline: 'bg-transparent border border-white/20 text-white hover:bg-white/5',
      ghost: 'bg-transparent text-white hover:bg-white/5',
      'accent-teal': 'bg-galaxy-accent-teal text-white hover:opacity-90 galaxy-glow-teal',
      'accent-purple': 'bg-galaxy-accent-purple text-white hover:opacity-90 galaxy-glow-purple',
      'accent-pink': 'bg-galaxy-accent-pink text-white hover:opacity-90 galaxy-glow-pink',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2',
      lg: 'px-6 py-3 text-lg',
      icon: 'p-2',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-xl font-medium transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { Button };
