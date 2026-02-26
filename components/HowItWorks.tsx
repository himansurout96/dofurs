import FadeInSection from './FadeInSection';

const steps = ['Choose Service', 'Book Appointment', 'Enjoy Trusted Care'];

export default function HowItWorks() {
  return (
    <section className="separator relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute inset-0 bg-cover"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1800&q=80)',
            backgroundPosition: 'center 40%',
          }}
        />
        <div className="absolute inset-0 bg-brand-cream/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,246,232,0.3),rgba(247,236,220,0.96)_62%)]" />
      </div>
      <div className="section-shell relative space-y-12">
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">How It Works</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <FadeInSection key={step} className="rounded-3xl border border-brand-300/70 bg-brand-cream/90 p-6 shadow-soft backdrop-blur-sm">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate">Step {index + 1}</p>
              <h3 className="mt-4 text-2xl font-semibold">{step}</h3>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
