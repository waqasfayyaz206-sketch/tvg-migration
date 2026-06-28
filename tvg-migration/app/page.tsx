import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { HeroMarquee } from '@/components/home/HeroMarquee';
import { TrustBar } from '@/components/home/TrustBar';
import { CountryGrid } from '@/components/home/CountryGrid';
import { HowItWorks } from '@/components/home/HowItWorks';
import { WhyTVG } from '@/components/home/WhyTVG';
import { Reviews } from '@/components/home/Reviews';
import { Team } from '@/components/home/Team';
import { ContactSection } from '@/components/home/ContactSection';

export default function HomePage() {
  return (
    <>
      <Nav overHero />
      <main>
        <Hero />
        <section className="border-y bg-surface py-10">
          <p className="mb-6 text-center text-sm font-medium uppercase tracking-widest text-muted">
            40+ destinations we file for
          </p>
          <HeroMarquee />
        </section>
        <TrustBar />
        <CountryGrid />
        <HowItWorks />
        <WhyTVG />
        <Reviews />
        <Team />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
