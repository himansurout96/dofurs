import FadeInSection from './FadeInSection';

type Service = {
  icon: string;
  title: string;
  description: string;
  image: string;
  imagePosition: string;
};

const services: Service[] = [
  {
    icon: '✂️',
    title: 'Grooming',
    description: 'Professional grooming with comfort-first handling.',
    image:
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1200&q=80',
    imagePosition: 'center 45%',
  },
  {
    icon: '🩺',
    title: 'Veterinary Assistance',
    description: 'Verified experts for proactive and urgent support.',
    image:
      'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1200&q=80',
    imagePosition: 'center 38%',
  },
  {
    icon: '🏡',
    title: 'Pet Boarding',
    description: 'Safe and loving short- and long-term pet stays.',
    image:
      'https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=1200&q=80',
    imagePosition: 'center 52%',
  },
  {
    icon: '🎾',
    title: 'Training',
    description: 'Personalized behavior and obedience programs.',
    image:
      'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=1200&q=80',
    imagePosition: 'center 45%',
  },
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
              className="overflow-hidden rounded-3xl border border-brand-300/60 bg-brand-cream shadow-soft transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative h-44 w-full overflow-hidden" aria-hidden>
                <div
                  className="absolute inset-0 scale-[1.02] bg-cover"
                  style={{ backgroundImage: `url(${service.image})`, backgroundPosition: service.imagePosition }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/25 via-transparent to-brand-cream/40" />
              </div>
              <div className="p-6">
                <span className="text-3xl" aria-hidden>
                  {service.icon}
                </span>
                <h3 className="mt-4 text-2xl font-semibold">{service.title}</h3>
                <p className="mt-2 text-slate">{service.description}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
