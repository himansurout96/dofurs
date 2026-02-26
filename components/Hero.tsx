'use client';

import BrandLogo from './BrandLogo';
import Button from './ui/Button';

export default function Hero() {
  const handleScrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section-shell relative flex min-h-[88vh] items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[url('/dofurs-pattern.svg')] bg-cover bg-center opacity-95" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-cream via-brand-cream/80 to-transparent" />
      </div>

      <div className="relative max-w-3xl space-y-6">
        <BrandLogo compact className="h-auto w-[220px] sm:w-[260px]" />
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-700">Where Pets Come First</p>
        <h1 className="text-5xl font-semibold leading-tight tracking-tight text-ink md:text-7xl">
          Premium Pet Services. Simplified.
        </h1>
        <p className="max-w-2xl text-lg text-slate md:text-xl">
          We connect pet owners with trusted service providers.
        </p>
        <Button onClick={handleScrollToBooking}>Book a Service</Button>
      </div>
    </section>
  );
}
