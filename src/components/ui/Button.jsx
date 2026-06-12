import React from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function Button({
  children,
  variant = 'primary',
  className = '',
  onClick,
  href,
  ...props
}) {
  const baseClasses = 'inline-flex items-center justify-center transition-all duration-300 font-sans cursor-pointer focus:outline-none';
  
  let variantClasses = '';
  
  if (variant === 'primary') {
    variantClasses = 'bg-ink-black text-canvas-cream border-[1.5px] border-ink-black rounded-[20px] py-1.5 px-6 font-medium text-base tracking-[-0.32px] hover:scale-[0.98] active:scale-[0.95]';
  } else if (variant === 'secondary') {
    variantClasses = 'bg-white text-ink-black border-[1.5px] border-ink-black rounded-[20px] py-1.5 px-6 font-body-custom text-base tracking-[-0.32px] hover:bg-ink-black hover:text-canvas-cream hover:scale-[1.03] active:scale-[0.97] hover:shadow-level1';
  } else if (variant === 'orange') {
    variantClasses = 'bg-signal-orange text-white border-0 rounded-[24px] py-1 px-8 font-normal text-[13px] tracking-[0.13px] hover:opacity-90 active:scale-[0.98]';
  } else if (variant === 'satellite') {
    variantClasses = 'w-14 h-14 bg-ink-black text-white rounded-full hover:scale-105 active:scale-95 flex items-center justify-center border border-ink-black shadow-sm';
  } else if (variant === 'icon-circle') {
    variantClasses = 'w-10 h-10 rounded-full border border-ink-black bg-transparent text-ink-black hover:bg-ink-black hover:text-canvas-cream active:scale-95 flex items-center justify-center';
  }

  const Tag = href ? 'a' : 'button';
  
  return (
    <Tag
      href={href}
      className={cn(baseClasses, variantClasses, className)}
      onClick={onClick}
      {...props}
    >
      {variant === 'satellite' ? <ArrowRight className="w-5 h-5 stroke-[1.5]" /> : children}
    </Tag>
  );
}
