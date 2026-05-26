import React, { useState, useEffect } from 'react';

interface StickyMobileCTAProps {
  onCtaClick: () => void;
}

export const StickyMobileCTA: React.FC<StickyMobileCTAProps> = ({ onCtaClick }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky mobile CTA after scrolling 500px down (past the hero)
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div style={styles.stickyWrapper} className="mobile-cta-visible">
      <div style={styles.contentBox}>
        {/* Left Side: Small Elegant Info */}
        <div style={styles.infoBox}>
          <span style={styles.productName}>Método ÉDEN™</span>
          <span style={styles.priceText}>R$ 29,90</span>
        </div>

        {/* Right Side: High-contrast gold button */}
        <button 
          onClick={onCtaClick} 
          style={styles.actionButton}
        >
          Entrar
        </button>
      </div>

      <style>{`
        /* Only display on screens below 768px (Mobile & Small Tablets) */
        @media (min-width: 769px) {
          .mobile-cta-visible {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  stickyWrapper: {
    position: 'fixed',
    bottom: '0',
    left: '0',
    right: '0',
    backgroundColor: 'rgba(11, 18, 32, 0.96)', // Deep Navy opaque
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderTop: '1px solid rgba(212, 175, 55, 0.25)',
    padding: '0.75rem 1.25rem',
    zIndex: 9999,
    boxShadow: '0 -8px 30px rgba(11, 18, 32, 0.4), 0 0 15px rgba(212, 175, 55, 0.05)',
    animation: 'fade-reveal 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
  },
  contentBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: '500px',
    margin: '0 auto',
  },
  infoBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '0.1rem',
  },
  productName: {
    fontSize: '0.62rem',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    color: '#C8A95B',
    fontWeight: 600,
  },
  priceText: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.25rem',
    fontWeight: 600,
    color: '#FFFFFF',
    lineHeight: 1.1,
  },
  actionButton: {
    padding: '0.65rem 1.75rem',
    fontSize: '0.8rem',
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#0B1220', // Brand Navy text
    background: 'linear-gradient(135deg, #FFF9F3 0%, #F5EBDD 40%, #D4AF37 100%)', // Elegant gold standing out
    border: 'none',
    borderRadius: '30px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(212, 175, 55, 0.25)',
  },
};
