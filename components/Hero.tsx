'use client';

import Button from './ui/Button';

export default function Hero() {
  const handleScrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section-shell flex min-h-[88vh] items-center">
      <div className="max-w-3xl space-y-6">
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
