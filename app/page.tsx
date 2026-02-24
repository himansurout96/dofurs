import BookingForm from '@/components/BookingForm';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import ProviderForm from '@/components/ProviderForm';
import Services from '@/components/Services';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <HowItWorks />
      <BookingForm />
      <ProviderForm />
      <Footer />
    </main>
  );
}
