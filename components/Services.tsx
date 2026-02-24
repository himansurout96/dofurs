import FadeInSection from './FadeInSection';

const services = [
  { icon: '✂️', title: 'Grooming', description: 'Professional grooming with comfort-first handling.' },
  { icon: '🩺', title: 'Veterinary Assistance', description: 'Verified experts for proactive and urgent support.' },
  { icon: '🏡', title: 'Pet Boarding', description: 'Safe and loving short- and long-term pet stays.' },
  { icon: '🎾', title: 'Training', description: 'Personalized behavior and obedience programs.' },
];

export default function Services() {
  return (
    <section id="services" className="separator">
      <div className="section-shell space-y-12">
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Services</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <FadeInSection
              key={service.title}
              className="rounded-3xl border border-black/10 bg-white p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="text-3xl" aria-hidden>
                {service.icon}
              </span>
              <h3 className="mt-4 text-2xl font-semibold">{service.title}</h3>
              <p className="mt-2 text-slate">{service.description}</p>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
