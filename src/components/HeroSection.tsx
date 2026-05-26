import React from 'react';
import cozyMotherImage from '../assets/cozy_mother_couch.png';

interface HeroSectionProps {
  onCtaClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onCtaClick }) => {
  return (
    <header className="hero-wrapper" style={styles.heroWrapper}>
      {/* Top Premium Navbar */}
      <nav className="container hero-navbar" style={styles.navbarStyle}>
        <div style={styles.logoGroup}>
          <img 
            src="https://trilha.futureadsdigital.com.br/wp-content/uploads/logo-simbolo-apenas.png" 
            alt="Graça Para Mães Cansadas Símbolo" 
            style={styles.logoSymbol}
            className="img-contain-premium"
          />
          <div style={styles.logoTextGroup}>
            <span style={styles.brandTitle}>GRAÇA PARA MÃES CANSADAS</span>
            <span style={styles.brandSubtitle}>REFÚGIO • FÉ • RESTAURAÇÃO</span>
          </div>
        </div>
      </nav>

      {/* Main Grid Content */}
      <div className="container hero-grid">
        
        {/* Left Column: Copy & Value Proposition */}
        <div className="hero-left-col">
          <span style={styles.topKicker}>Para a mãe cristã que continua cuidando de todos…</span>
          <h1 className="headline-serif" style={styles.headline}>
            enquanto ninguém percebe<br />
            que ela também está<br />
            <span style={styles.highlightText}>desmoronando por dentro.</span>
          </h1>

          <div style={styles.confessionBox}>
            <span style={styles.confessionKicker}>Você não está apenas cansada.</span>
            <p style={styles.confessionText}>
              Você está esgotada de carregar tudo sozinha. E talvez o mais difícil nem seja a rotina. É sentir que:
            </p>
            <ul style={styles.bulletsList}>
              <li style={styles.bulletItem}><span style={styles.goldBullet}>▪</span> sua mente nunca descansa</li>
              <li style={styles.bulletItem}><span style={styles.goldBullet}>▪</span> sua alma vive pesada</li>
              <li style={styles.bulletItem}><span style={styles.goldBullet}>▪</span> você ora… mas continua vazia</li>
              <li style={styles.bulletItem}><span style={styles.goldBullet}>▪</span> você ama sua família… mas está desaparecendo dentro de si mesma</li>
              <li style={styles.bulletItem}><span style={styles.goldBullet}>▪</span> ninguém percebe o quanto você também precisava de cuidado</li>
            </ul>
            <p style={styles.confessionHighlight}>
              🤍 Um espaço de descanso, presença e restauração para mães cristãs cansadas.
            </p>
          </div>

          {/* Action Trigger */}
          <div style={styles.actionBlock}>
            <button onClick={onCtaClick} className="btn-primary" style={styles.ctaBtn}>
              <span className="btn-leaf">🌿</span>
              <span>QUERO ENTRAR NO ÉDEN™</span>
              <span className="btn-leaf">🌿</span>
            </button>
            <p style={styles.microcopy}>
              Acesso imediato • Ambiente seguro • Fé sem cobrança
            </p>
          </div>
        </div>

        {/* Right Column: Premium Fading Photo */}
        <div className="hero-right-col">
          <div style={styles.imageContainer}>
            <img 
              src={cozyMotherImage} 
              alt="Mãe cansada tentando descansar no sofá" 
              style={styles.heroImage}
            />
            {/* Smooth Vignette and Fading Masks to blend with warm beige background */}
            <div style={styles.imageFadeLeft}></div>
            <div style={styles.imageFadeBottom}></div>
            <div style={styles.imageFadeTop}></div>
          </div>
        </div>

      </div>
    </header>
  );
};

const styles: Record<string, React.CSSProperties> = {
  heroWrapper: {
    backgroundColor: '#FAF6F0',
    width: '100%',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
  },
  navbarStyle: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.75rem 1.5rem',
    zIndex: 99,
    width: '100%',
  },
  logoGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
  },
  logoSymbol: {
    height: '42px',
    width: 'auto',
  },
  logoTextGroup: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  brandTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '0.98rem',
    fontWeight: 700,
    color: '#0B1220',
    letterSpacing: '0.08em',
    lineHeight: 1.2,
  },
  brandSubtitle: {
    fontSize: '0.62rem',
    fontWeight: 600,
    color: '#C8A95B',
    letterSpacing: '0.18em',
    marginTop: '0.15rem',
  },
  topKicker: {
    fontFamily: 'var(--font-sans)',
    fontSize: 'clamp(0.85rem, 2vw, 1.05rem)',
    fontWeight: 600,
    color: '#C8A95B',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    marginBottom: '0.5rem',
    display: 'block',
  },
  headline: {
    fontSize: 'clamp(1.95rem, 3.8vw, 2.75rem)',
    color: '#0B1220',
    lineHeight: 1.2,
    fontWeight: 500,
    marginBottom: '1.5rem',
  },
  highlightText: {
    color: '#C8A95B',
    fontStyle: 'italic',
    fontWeight: 400,
    display: 'block',
    marginTop: '0.35rem',
    lineHeight: 1.25,
  },
  confessionBox: {
    borderLeft: '2px solid rgba(200, 169, 91, 0.4)',
    paddingLeft: '1.25rem',
    maxWidth: '500px',
    marginBottom: '1.5rem',
  },
  confessionKicker: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#C8A95B',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    display: 'block',
    marginBottom: '0.5rem',
  },
  confessionText: {
    fontSize: '1rem',
    color: '#4B5563',
    lineHeight: 1.5,
    fontWeight: 300,
  },
  bulletsList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.45rem',
    margin: '1rem 0',
    paddingLeft: 0,
  },
  bulletItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.5rem',
    fontSize: '0.94rem',
    color: '#4B5563',
    lineHeight: 1.4,
  },
  goldBullet: {
    color: '#C8A95B',
    fontSize: '0.65rem',
    marginTop: '0.2rem',
  },
  confessionHighlight: {
    fontSize: '0.98rem',
    fontWeight: 600,
    color: '#0B1220',
    marginTop: '1.25rem',
    lineHeight: 1.4,
  },
  actionBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '0.85rem',
    width: '100%',
  },
  ctaBtn: {
    width: '100%',
    maxWidth: '380px',
    boxShadow: '0 8px 24px rgba(11, 18, 32, 0.15)',
  },
  microcopy: {
    fontFamily: 'var(--font-serif)',
    fontSize: '0.85rem',
    color: '#C8A95B',
    fontStyle: 'italic',
    letterSpacing: '0.02em',
    width: '100%',
    maxWidth: '380px',
    textAlign: 'center',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    maxWidth: '460px',
    borderRadius: '30px',
    overflow: 'hidden',
    boxShadow: '0 15px 35px rgba(11, 18, 32, 0.05)',
  },
  heroImage: {
    width: '100%',
    height: 'auto',
    display: 'block',
  },
  imageFadeLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: '15%',
    background: 'linear-gradient(90deg, #FAF6F0 0%, transparent 100%)',
    pointerEvents: 'none',
  },
  imageFadeBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '15%',
    background: 'linear-gradient(0deg, #FAF6F0 0%, transparent 100%)',
    pointerEvents: 'none',
  },
  imageFadeTop: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '10%',
    background: 'linear-gradient(180deg, #FAF6F0 0%, transparent 100%)',
    pointerEvents: 'none',
  },
};
