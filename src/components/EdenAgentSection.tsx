import React from 'react';

export const EdenAgentSection: React.FC = () => {
  const highlights = [
    'Reflexões diárias suaves',
    'Pausas emocionais guiadas',
    'Acolhimento imediato e leve',
    'Conforto espiritual contínuo',
    'Momentos de presença real',
    'Descanso emocional sem culpa'
  ];

  return (
    <section style={styles.sectionWrapper} className="section-padding">
      {/* "Capela Silenciosa" Cathedral light effect */}
      <div style={styles.cathedralLightRay}></div>
      <div style={styles.ambientGlow}></div>

      <div className="container" style={styles.containerStyle}>
        {/* Visual Side / Column 1 */}
        <div style={styles.visualCol}>
          <div style={styles.compositedCard} className="premium-card">
            {/* Soft gold glow behind the main image */}
            <div style={styles.imageBackingGlow}></div>
            
            {/* The main Agent Portrait */}
            <div style={styles.agentImageWrapper}>
              <img 
                src="https://trilha.futureadsdigital.com.br/wp-content/uploads/Eden-Agente-de-IA.png" 
                alt="Agente ÉDEN AI" 
                style={styles.agentImage}
                loading="lazy"
              />
            </div>

            {/* Float Badge with the Agent Logo */}
            <div className="float-slow" style={styles.agentLogoBadge}>
              <img 
                src="https://trilha.futureadsdigital.com.br/wp-content/uploads/logo-do-agente-Editado.png" 
                alt="Logo do Agente Éden" 
                style={styles.agentLogo}
                className="img-contain-premium"
              />
              <span style={styles.agentLogoText}>Tecnologia Humanizada</span>
            </div>
          </div>
        </div>

        {/* Content Side / Column 2 */}
        <div style={styles.contentCol}>
          <div style={styles.logoHeader}>
            <img 
              src="https://trilha.futureadsdigital.com.br/wp-content/uploads/logo-simbolo-apenas.png" 
              alt="Éden Símbolo" 
              style={styles.symbolLogo}
              className="img-contain-premium"
            />
            <span style={styles.brandSubtitle}>O Mecanismo ÉDEN™</span>
          </div>

          <h2 className="headline-serif" style={styles.headline}>
            ÉDEN — a presença que te lembra que você não está sozinha.
          </h2>

          {/* Strong emotional quote */}
          <div style={styles.emotionalQuoteBox}>
            <p style={styles.emotionalQuote}>
              “Nos dias em que ninguém percebe seu cansaço… o ÉDEN lembra que Deus percebe.”
            </p>
          </div>

          <p style={styles.paragraph}>
            Um ambiente emocional criado para acolher mães emocionalmente cansadas através de pausas suaves, reflexões oportunas e presença espiritual. Ele não pede nada de você, apenas te oferece abrigo.
          </p>

          {/* Elegant checklist with bullet descriptions */}
          <div style={styles.highlightsGrid}>
            {highlights.map((item, idx) => (
              <div key={idx} style={styles.highlightItem}>
                <div style={styles.goldBulletNode}></div>
                <span style={styles.highlightText}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  sectionWrapper: {
    position: 'relative',
    backgroundColor: '#FAF6F0', // Warm marfim
    width: '100%',
    overflow: 'hidden',
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
  },
  cathedralLightRay: {
    position: 'absolute',
    top: '0',
    left: '30%',
    width: '180px',
    height: '100%',
    background: 'linear-gradient(105deg, rgba(200, 169, 91, 0.03) 0%, rgba(200, 169, 91, 0.008) 50%, transparent 100%)',
    pointerEvents: 'none',
    zIndex: 1,
    transform: 'skewX(-15deg)',
  },
  ambientGlow: {
    position: 'absolute',
    top: '40%',
    left: '20%',
    width: '600px',
    height: '600px',
    background: 'radial-gradient(circle, rgba(200, 169, 91, 0.04) 0%, rgba(250, 246, 240, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  containerStyle: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '5rem',
    zIndex: 2,
  },
  visualCol: {
    flex: '1 1 400px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  compositedCard: {
    position: 'relative',
    width: '100%',
    maxWidth: '380px',
    borderRadius: '24px',
    padding: '12px',
    backgroundColor: '#FFFFFF', // Pure white card
    border: '1px solid rgba(200, 169, 91, 0.15)',
    boxShadow: '0 12px 30px rgba(11, 18, 32, 0.03)',
  },
  imageBackingGlow: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '120%',
    height: '120%',
    background: 'radial-gradient(circle, rgba(200, 169, 91, 0.04) 0%, rgba(250, 246, 240, 0) 70%)',
    pointerEvents: 'none',
    zIndex: -1,
  },
  agentImageWrapper: {
    width: '100%',
    borderRadius: '16px',
    overflow: 'hidden',
    border: '1px solid rgba(200, 169, 91, 0.08)',
  },
  agentImage: {
    width: '100%',
    height: 'auto',
    display: 'block',
    transition: 'transform 0.8s ease',
  },
  agentLogoBadge: {
    position: 'absolute',
    bottom: '-25px',
    right: '20px',
    background: '#0B1220', // Brand Navy
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(200, 169, 91, 0.3)',
    borderRadius: '50px',
    padding: '0.6rem 1.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    boxShadow: '0 8px 25px rgba(11, 18, 32, 0.15), 0 0 15px rgba(200, 169, 91, 0.08)',
  },
  agentLogo: {
    height: '24px',
    width: 'auto',
  },
  agentLogoText: {
    fontSize: '0.7rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#F5EBDD',
    fontWeight: 500,
  },
  contentCol: {
    flex: '1.2 1 450px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    textAlign: 'left',
  },
  logoHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '1.5rem',
  },
  symbolLogo: {
    height: '32px',
    width: 'auto',
  },
  brandSubtitle: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.2em',
    color: '#C8A95B', // Gold
    fontWeight: 600,
  },
  headline: {
    fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
    color: '#0B1220', // Brand Navy
    marginBottom: '1.5rem',
    lineHeight: 1.35,
  },
  emotionalQuoteBox: {
    borderLeft: '2px solid rgba(200, 169, 91, 0.4)',
    paddingLeft: '1.25rem',
    marginBottom: '1.5rem',
  },
  emotionalQuote: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.15rem',
    color: '#C8A95B', // Gold
    fontStyle: 'italic',
    lineHeight: 1.6,
  },
  paragraph: {
    fontSize: '1rem',
    color: '#4B5563', // Charcoal
    lineHeight: 1.7,
    fontWeight: 300,
    marginBottom: '2.5rem',
  },
  highlightsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.25rem',
    width: '100%',
  },
  highlightItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  goldBulletNode: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#D4AF37',
    boxShadow: '0 0 6px rgba(200, 169, 91, 0.4)',
    flexShrink: 0,
  },
  highlightText: {
    fontSize: '0.92rem',
    color: '#4B5563', // Charcoal
    fontWeight: 300,
  },
};
