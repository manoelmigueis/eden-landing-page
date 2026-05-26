import React, { useEffect } from 'react';
import { HeroSection } from '../components/HeroSection';
import { PainSection } from '../components/PainSection';
import { BigIdeaSection } from '../components/BigIdeaSection';
import { MethodSection } from '../components/MethodSection';
import { FutureSection } from '../components/FutureSection';
import { OfferSection } from '../components/OfferSection';
import { FinalCTASection } from '../components/FinalCTASection';
import { Footer } from '../components/Footer';

const EdenOfferPage: React.FC = () => {
  
  // Smooth scroll handler to target the purchase offer section
  const handleScrollToOffer = () => {
    const targetElement = document.getElementById('offer-section');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Checkout redirect placeholder (simulates going to Hotmart/Kiwify/Eduzz checkout)
  const handleCheckoutRedirect = () => {
    // In production, replace with actual checkout URL:
    // window.location.href = 'https://pay.kiwify.com.br/YOUR_OFFER_ID';
    alert('Redirecionando para o ambiente seguro de pagamento da Kiwify...');
  };

  useEffect(() => {
    // Elegant reveal animation on scroll using IntersectionObserver
    const revealElements = document.querySelectorAll('.premium-card, .method-card, h2, h3, .float-slow');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
            // Once animated, no need to track it anymore
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px' // Slightly offset trigger point
      }
    );

    revealElements.forEach((el) => {
      // Add initial transition style for smoothness
      (el as HTMLElement).style.opacity = '0';
      (el as HTMLElement).style.transition = 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div style={styles.pageWrapper}>
      {/* Background stars / dust ambiance */}
      <div style={styles.starsAmbiance}></div>

      {/* 1. Hero Section (Warm Ivory split layout) */}
      <HeroSection onCtaClick={handleScrollToOffer} />

      {/* 2. Pain Section (White floating card with bullets) */}
      <PainSection />

      {/* 3. Big Idea Section (Spacious elegant manifesto) */}
      <BigIdeaSection onCtaClick={handleScrollToOffer} />

      {/* 4. Method Section (Experiência & O Futuro) */}
      <MethodSection />

      {/* 4.5. Future Section (Imagine como seria...) */}
      <FutureSection />

      {/* 5. Offer Section (Empathetic card + Navy Guarantee side-by-side) */}
      <OfferSection onCtaClick={handleCheckoutRedirect} />

      {/* 6. Final Closing Emotive CTA Section (Bottom split CTA row) */}
      <FinalCTASection onCtaClick={handleCheckoutRedirect} />

      {/* 7. Minimal Luxury Footer (Brand Navy) */}
      <Footer />
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  pageWrapper: {
    backgroundColor: '#FAF6F0',
    width: '100%',
    minHeight: '100vh',
    position: 'relative',
  },
  starsAmbiance: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `
      radial-gradient(circle at 15% 25%, rgba(200, 169, 91, 0.015) 1px, transparent 1px),
      radial-gradient(circle at 80% 55%, rgba(200, 169, 91, 0.01) 1.5px, transparent 1.5px)
    `,
    backgroundSize: '250px 250px',
    pointerEvents: 'none',
    zIndex: 1,
  }
};

export default EdenOfferPage;
