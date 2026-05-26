import React from 'react';

interface FinalCTASectionProps {
  onCtaClick: () => void;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({ onCtaClick }) => {
  return (
    <section style={styles.sectionWrapper} className="section-padding">
      <div className="container final-cta-container" style={styles.containerStyle}>
        
        {/* Left Column: Heartfelt Closing Statement */}
        <div className="final-cta-left-col" style={styles.leftCol}>
          <p style={styles.mainQuote}>
            “talvez você não precise continuar<br />
            tentando ser forte o tempo inteiro.”
          </p>
          <p style={{ ...styles.mainQuote, fontSize: 'clamp(1.15rem, 2.8vw, 1.6rem)', color: '#C8A95B', marginTop: '1rem', display: 'block' }}>
            “talvez você só esteja cansada demais.”
          </p>
        </div>

        {/* Right Column: Checkout CTA Trigger */}
        <div className="final-cta-right-col" style={styles.rightCol}>
          <button onClick={onCtaClick} className="btn-primary" style={styles.ctaBtn}>
            <span className="btn-leaf">🌿</span>
            <span>QUERO ENTRAR NO ÉDEN™</span>
            <span className="btn-leaf">🌿</span>
          </button>
          
          <p style={styles.microcopy}>
            Acesso imediato • Ambiente seguro • Restauração com leveza e fé
          </p>
        </div>

      </div>
    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  sectionWrapper: {
    backgroundColor: '#FAF6F0',
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
    paddingBottom: '8rem',
  },
  containerStyle: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '3rem',
    maxWidth: '920px',
    zIndex: 10,
  },
  leftCol: {
    flex: '1.2 1 420px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    textAlign: 'left',
  },
  introText: {
    fontSize: '0.98rem',
    color: '#C8A95B',
    fontWeight: 600,
    marginBottom: '0.5rem',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  mainQuote: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.25rem, 3.2vw, 1.85rem)',
    color: '#0B1220',
    fontWeight: 500,
    lineHeight: 1.4,
    fontStyle: 'italic',
  },
  heart: {
    color: '#C8A95B',
    fontStyle: 'normal',
  },
  rightCol: {
    flex: '1 1 350px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.85rem',
  },
  ctaBtn: {
    width: '100%',
    maxWidth: '380px',
    boxShadow: '0 8px 24px rgba(11, 18, 32, 0.15)',
  },
  microcopy: {
    fontSize: '0.75rem',
    color: '#9CA3AF',
    letterSpacing: '0.04em',
    width: '100%',
    maxWidth: '380px',
    textAlign: 'center',
    fontWeight: 300,
  },
  microDot: {
    color: '#C8A95B',
    margin: '0 0.25rem',
  },
};
