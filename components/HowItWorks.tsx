import FadeInSection from './FadeInSection';

const steps = ['Choose Service', 'Book Appointment', 'Enjoy Trusted Care'];

export default function HowItWorks() {
  return (
    <section className="separator">
      <div className="section-shell space-y-12">
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">How It Works</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <FadeInSection key={step} className="rounded-3xl border border-black/10 p-6">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate">Step {index + 1}</p>
              <h3 className="mt-4 text-2xl font-semibold">{step}</h3>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
