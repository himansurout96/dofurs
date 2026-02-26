import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export default function Button({ children, className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`rounded-full border border-brand-700/40 bg-brand-600 px-6 py-3 text-sm font-medium text-brand-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
