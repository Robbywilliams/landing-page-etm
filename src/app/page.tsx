import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FolkCtaSection from '@/components/FolkCtaSection';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0F0D15] text-white overflow-x-hidden w-full">
      <Preloader />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <FolkCtaSection />
      </main>
      <Footer />
    </div>
  );
}
