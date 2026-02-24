'use client';

import Button from './ui/Button';

const heroImageUrl =
  'https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1800&q=80';

export default function Hero() {
  const handleScrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section-shell relative flex min-h-[88vh] items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
        <div
          className="absolute -right-16 top-1/2 h-[82%] w-[58%] -translate-y-1/2 rounded-[2.5rem] bg-cover bg-center opacity-90"
          style={{ backgroundImage: `url(${heroImageUrl})`, backgroundPosition: 'center 42%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_50%,rgba(255,255,255,0.08),rgba(255,255,255,0.95)_58%)]" />
      </div>

      <div className="relative max-w-3xl space-y-6">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate">dofurs</p>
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
