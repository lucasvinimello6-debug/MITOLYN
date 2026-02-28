import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustStrip from './components/TrustStrip';
import BenefitsSection from './components/BenefitsSection';
import HowItWorksSection from './components/HowItWorksSection';
import TestimonialsSection from './components/TestimonialsSection';
import IngredientsSection from './components/IngredientsSection';
import FAQSection from './components/FAQSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
function App() {
  return (
    <>
      <Navbar />
      {/* 
        User requested this exact image at the top of the page.
        Rendering it directly here with 100% width and exactly as provided.
      */}
      <div className="w-full pt-[60px] bg-[#0b9ed4]">
        <img src="/banner-mitolyn.png" alt="Mitolyn Banner" className="w-full h-auto block" />
      </div>

      <main>
        <HeroSection />
        <TrustStrip />
        <BenefitsSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <IngredientsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

export default App;
