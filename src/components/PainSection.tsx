import React from 'react';

export const PainSection: React.FC = () => {
  const silentPains = [
    'culpa',
    'sobrecarga',
    'cansaço invisível',
    'distância de si mesma',
    'peso espiritual',
    'continuar cercada de gente… e ainda assim sentir que ninguém percebe como você está.'
  ];

  const motherThoughts = [
    '“Eu não posso parar.”',
    '“Tenho que dar conta.”',
    '“Depois eu cuido de mim.”',
    '“Uma mãe boa aguenta.”',
    '“Deus sabe que preciso ser forte.”'
  ];

  return (
    <section style={styles.sectionWrapper} className="section-padding">
      <div className="container" style={styles.containerStyle}>
        
        {/* Centered Header */}
        <div style={styles.headerBlock}>
          <span style={styles.kicker}>BLOCO 2 — A DOR QUE NINGUÉM VÊ</span>
          <h2 className="headline-serif" style={styles.sectionTitle}>
            Enquanto todos enxergam “uma boa mãe”…
          </h2>
          <p style={styles.sectionSubtitle}>por dentro, você sente que está apenas sobrevivendo.</p>
          <span style={styles.headerHeart}>🌿</span>
        </div>

        {/* Large Pure White Premium Card */}
        <div className="premium-card pain-card-wrapper">
          
          {/* Watermarked decorative leaves */}
          <div style={styles.watermarkLeft}>🌿</div>
          <div style={styles.watermarkRight}>🌿</div>

          {/* Intro text */}
          <p style={styles.cardIntro}>
            Você continua forte. Continua servindo. Continua resolvendo tudo.<br />
            Mas em silêncio… vai acumulando:
          </p>

          {/* List of Silent Pains */}
          <div style={styles.silentPainsGrid}>
            {silentPains.map((pain, idx) => (
              <div key={idx} style={styles.painBullet}>
                <span style={styles.goldBullet}>▪</span>
                <span style={styles.painText}>{pain}</span>
              </div>
            ))}
          </div>

          <div style={styles.middleDivider}></div>

          {/* Emotional footer quote */}
          <div style={styles.quoteBlock}>
            <p style={styles.quoteText}>
              E chega uma hora em que…<br />
              <strong style={styles.quoteHighlight}>a mulher dentro da mãe começa a desaparecer.</strong>
            </p>
          </div>

          {/* Split block: Thoughts vs. Contrast */}
          <div style={styles.detailsGrid}>
            
            {/* Left side: Thoughts */}
            <div style={styles.detailsColLeft}>
              <span style={styles.colTitle}>Talvez você já tenha pensado:</span>
              <ul style={styles.thoughtsList}>
                {motherThoughts.map((thought, idx) => (
                  <li key={idx} style={styles.thoughtItem}>
                    <span style={styles.thoughtQuote}>{thought}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right side: Contrast */}
            <div style={styles.detailsColRight}>
              <span style={styles.colTitleGold}>Mas existe uma diferença entre:</span>
              <div style={styles.contrastContainer}>
                <div style={styles.contrastBox}>
                  <span style={styles.contrastLabel}>servir com amor</span>
                </div>
                <span style={styles.contrastVersus}>e</span>
                <div style={styles.contrastBoxDark}>
                  <span style={styles.contrastLabelLight}>viver em autoabandono.</span>
                </div>
              </div>
            </div>

          </div>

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
    paddingTop: '6rem',
    paddingBottom: '6rem',
  },
  containerStyle: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 10,
  },
  headerBlock: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  kicker: {
    fontSize: '0.72rem',
    fontWeight: 700,
    color: '#C8A95B',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: '0.75rem',
  },
  sectionTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)',
    color: '#0B1220',
    fontWeight: 500,
    marginBottom: '0.5rem',
  },
  sectionSubtitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.25rem',
    color: '#C8A95B',
    fontStyle: 'italic',
    fontWeight: 400,
  },
  headerHeart: {
    display: 'block',
    color: '#C8A95B',
    fontSize: '1rem',
    marginTop: '0.5rem',
  },
  watermarkLeft: {
    position: 'absolute',
    left: '-15px',
    top: '30%',
    fontSize: '8rem',
    color: 'rgba(200, 169, 91, 0.02)',
    pointerEvents: 'none',
    userSelect: 'none',
    transform: 'rotate(25deg)',
  },
  watermarkRight: {
    position: 'absolute',
    right: '-15px',
    bottom: '25%',
    fontSize: '8rem',
    color: 'rgba(200, 169, 91, 0.02)',
    pointerEvents: 'none',
    userSelect: 'none',
    transform: 'rotate(-25deg)',
  },
  cardIntro: {
    fontSize: '1.05rem',
    color: '#4B5563',
    lineHeight: 1.6,
    fontWeight: 300,
    textAlign: 'center',
    marginBottom: '2rem',
  },
  silentPainsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    width: '100%',
    maxWidth: '700px',
    margin: '0 auto 2.5rem auto',
  },
  painBullet: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    justifyContent: 'center',
  },
  goldBullet: {
    color: '#C8A95B',
    fontSize: '0.6rem',
  },
  painText: {
    fontSize: '1rem',
    color: '#0B1220',
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  middleDivider: {
    width: '60px',
    height: '1px',
    backgroundColor: 'rgba(200, 169, 91, 0.2)',
    margin: '2rem auto',
  },
  quoteBlock: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  quoteText: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.25rem',
    color: '#4B5563',
    lineHeight: 1.5,
    fontStyle: 'italic',
  },
  quoteHighlight: {
    color: '#0B1220',
    fontWeight: 600,
    fontSize: '1.45rem',
    fontStyle: 'normal',
    display: 'block',
    marginTop: '0.5rem',
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '3rem',
    width: '100%',
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
    paddingTop: '2.5rem',
  },
  detailsColLeft: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    textAlign: 'left',
  },
  colTitle: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#0B1220',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '1rem',
  },
  colTitleGold: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#C8A95B',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '1rem',
  },
  thoughtsList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    paddingLeft: 0,
  },
  thoughtItem: {
    fontSize: '0.94rem',
    color: '#4B5563',
    fontStyle: 'italic',
    lineHeight: 1.4,
  },
  thoughtQuote: {
    position: 'relative',
    paddingLeft: '0.75rem',
    borderLeft: '2px solid rgba(200, 169, 91, 0.3)',
  },
  detailsColRight: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contrastContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
    width: '100%',
    maxWidth: '240px',
  },
  contrastBox: {
    width: '100%',
    padding: '0.75rem 1rem',
    backgroundColor: '#FAF6F0',
    border: '1px dashed rgba(200, 169, 91, 0.3)',
    borderRadius: '10px',
    textAlign: 'center',
  },
  contrastBoxDark: {
    width: '100%',
    padding: '0.75rem 1rem',
    backgroundColor: '#0B1220',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    borderRadius: '10px',
    textAlign: 'center',
    boxShadow: '0 8px 20px rgba(11, 18, 32, 0.12)',
  },
  contrastLabel: {
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#C8A95B',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  contrastLabelLight: {
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  contrastVersus: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1rem',
    color: '#9CA3AF',
    fontStyle: 'italic',
  },
};
