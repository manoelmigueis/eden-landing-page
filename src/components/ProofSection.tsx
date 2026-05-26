import React from 'react';

export const ProofSection: React.FC = () => {
  const row1Testimonials = [
    {
      text: '“Pela primeira vez em anos, senti minha alma desacelerar.”',
      author: 'Mariana',
      role: 'mãe de 2 filhos',
    },
    {
      text: '“Achei que precisava melhorar minha fé. Mas eu só estava emocionalmente exausta.”',
      author: 'Juliana',
      role: '34 anos',
    },
    {
      text: '“O ÉDEN me lembrou que Deus não espera perfeição de mim. Presença.”',
      author: 'Ana Paula',
      role: 'Mãe da Alice (2 anos)',
    },
    {
      text: '“Fazia meses que eu não conseguia terminar uma oração sem chorar de exaustão.”',
      author: 'Mariana S.',
      role: 'Mãe do Theo (3 anos)',
    },
    {
      text: '“Pela primeira vez em muito tempo, senti que Deus também estava cuidando de mim.”',
      author: 'Juliana F.',
      role: 'Mãe da Clara (1 ano e Lucas 5 anos)',
    }
  ];

  const row2Testimonials = [
    {
      text: '“Li antes de dormir e parecia que alguém tinha escrito exatamente o que eu estava vivendo.”',
      author: 'Carolina M.',
      role: 'Mãe da Alice (2 anos)',
    },
    {
      text: '“Não foi só leitura. Foi um abraço silencioso na hora mais escura da minha noite.”',
      author: 'Patrícia K.',
      role: 'Mãe dos gêmeos Pedro e Sofia',
    },
    {
      text: '“Esse material me lembrou que eu ainda existo além de lavar louça e trocar fraldas.”',
      author: 'Fernanda A.',
      role: 'Mãe da Mel (8 meses)',
    },
    {
      text: '“Minha fé continuava activa, mas eu não tinha energia para orar. Isso me resgatou.”',
      author: 'Beatriz V.',
      role: 'Mãe do Henrique (2 anos e Letícia 7 anos)',
    },
    {
      text: '“Deus usou essas palavras para me lembrar de que Ele me vê nos dias difíceis.”',
      author: 'Gabriela D.',
      role: 'Mãe da Giovanna (3 anos)',
    }
  ];

  return (
    <section style={styles.sectionWrapper} className="section-padding">
      <div style={styles.ambientGlow}></div>

      <div className="container" style={styles.containerStyle}>
        {/* Section Header */}
        <div style={styles.headerBlock}>
          <span style={styles.subtitle}>PROVA / EXPERIÊNCIA</span>
          <h2 className="headline-serif" style={styles.headline}>
            Algumas mulheres chegaram aqui achando que precisavam “ser mais fortes”.
          </h2>
          <p style={styles.headerIntro}>E descobriram que precisavam apenas parar de carregar tudo sozinhas.</p>
          <div style={styles.divider}></div>
        </div>
      </div>

      {/* Infinite Horizontal Carousel (Row 1 - Left) */}
      <div style={styles.carouselContainer}>
        <div style={styles.marqueeRowLeft}>
          {/* Double content to ensure seamless loop */}
          {[...row1Testimonials, ...row1Testimonials].map((item, idx) => (
            <div key={`r1-${idx}`} className="premium-card" style={styles.testimonialCard}>
              <p style={styles.cardText}>{item.text}</p>
              <div style={styles.authorBlock}>
                <span style={styles.authorName}>{item.author}</span>
                <span style={styles.authorRole}>{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Infinite Horizontal Carousel (Row 2 - Right) */}
      <div style={styles.carouselContainer}>
        <div style={styles.marqueeRowRight}>
          {[...row2Testimonials, ...row2Testimonials].map((item, idx) => (
            <div key={`r2-${idx}`} className="premium-card" style={styles.testimonialCard}>
              <p style={styles.cardText}>{item.text}</p>
              <div style={styles.authorBlock}>
                <span style={styles.authorName}>{item.author}</span>
                <span style={styles.authorRole}>{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  sectionWrapper: {
    position: 'relative',
    backgroundColor: '#FAF6F0', // Warm marfim
    width: '100%',
    overflow: 'hidden',
    paddingBottom: '8rem',
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
  },
  ambientGlow: {
    position: 'absolute',
    top: '10%',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '800px',
    height: '400px',
    background: 'radial-gradient(circle, rgba(200, 169, 91, 0.03) 0%, rgba(250, 246, 240, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  containerStyle: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 2,
    marginBottom: '4rem',
  },
  headerBlock: {
    textAlign: 'center',
    maxWidth: '700px',
  },
  subtitle: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.15em',
    color: '#C8A95B', // Gold
    fontWeight: 600,
    display: 'inline-block',
    marginBottom: '0.75rem',
  },
  headline: {
    fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
    color: '#0B1220', // Brand Navy
    lineHeight: 1.3,
    marginBottom: '1rem',
  },
  headerIntro: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.2rem',
    color: '#C8A95B',
    fontStyle: 'italic',
    lineHeight: 1.5,
    fontWeight: 350,
  },
  divider: {
    width: '60px',
    height: '1px',
    background: 'rgba(200, 169, 91, 0.25)',
    margin: '1.5rem auto 0 auto',
  },
  carouselContainer: {
    width: '100%',
    overflow: 'hidden',
    display: 'flex',
    marginBottom: '2rem',
    maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
    WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
  },
  marqueeRowLeft: {
    display: 'flex',
    gap: '2rem',
    width: 'max-content',
    animation: 'marquee-left 45s linear infinite',
  },
  marqueeRowRight: {
    display: 'flex',
    gap: '2rem',
    width: 'max-content',
    animation: 'marquee-right 45s linear infinite',
  },
  testimonialCard: {
    width: '380px',
    padding: '2.25rem 2rem',
    borderRadius: '16px',
    flexShrink: 0,
    backgroundColor: '#FFFFFF', // Clean white
    border: '1px solid rgba(200, 169, 91, 0.12)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '1.5rem',
  },
  cardText: {
    fontSize: '0.96rem',
    lineHeight: 1.6,
    color: '#4B5563', // Charcoal
    fontWeight: 300,
    textAlign: 'left',
  },
  authorBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
    paddingTop: '1rem',
  },
  authorName: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#0B1220', // Brand Navy
    marginBottom: '0.15rem',
  },
  authorRole: {
    fontSize: '0.75rem',
    color: '#9CA3AF', // Gray
    fontWeight: 300,
  },
};
