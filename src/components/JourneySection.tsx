import React, { useState } from 'react';

export const JourneySection: React.FC = () => {
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  const handleImageError = (idx: number) => {
    setBrokenImages(prev => ({ ...prev, [idx]: true }));
  };

  const stage1Books = [
    {
      title: 'O Dia Que Deus Me Chamou Pra Ser Mãe',
      desc: 'Um mergulho na identidade espiritual da maternidade.',
      img: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/O-Dia-Que-Deus-Me-Chamou-Pra-Ser-Mae.png',
      rotate: '-6deg',
      translateX: '30px',
      zIndex: 4,
    },
    {
      title: 'Orações Para Mães Cansadas',
      desc: 'Clamores simples para os dias em que faltam palavras.',
      img: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/Oracoes-Para-Maes-Cansadas.png',
      rotate: '-2deg',
      translateX: '0px',
      zIndex: 3,
    },
    {
      title: 'Momentos Com Deus Antes de Dormir',
      desc: 'Declarações bíblicas e sussurros de paz para a noite.',
      img: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/Declaracoes-Biblicas-Para-Dormir.png',
      rotate: '3deg',
      translateX: '-30px',
      zIndex: 2,
    },
    {
      title: '21 Historinhas Bíblicas Para Ler Antes de Dormir',
      desc: 'Um momento de reconexão suave entre você, seus filhos e Deus.',
      img: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/21-Historinhas-Biblicas-Para-Ler-Antes-de-Dormir.png',
      rotate: '8deg',
      translateX: '-60px',
      zIndex: 1,
    }
  ];

  return (
    <section style={styles.sectionWrapper} className="section-padding">
      {/* Background elegant gradient lighting */}
      <div style={styles.bgLightSpot}></div>

      <div className="container" style={styles.containerStyle}>
        {/* Content Side / Column 1 */}
        <div style={styles.contentCol}>
          <div style={styles.badge}>
            <span style={styles.badgeText}>Fase Inicial — Silenciar &amp; Respirar</span>
          </div>
          
          <h2 className="headline-serif" style={styles.headline}>
            Sua jornada começa aqui
          </h2>
          
          <span style={styles.subheadline}>Acesso Imediato</span>
          
          <p style={styles.paragraph}>
            Os primeiros materiais foram criados especificamente para trazer acolhimento imediato, descanso descanso emocional profundo e presença espiritual nos dias mais difíceis da rotina.
          </p>

          {/* Book List with elegant icons */}
          <div style={styles.bookList}>
            {stage1Books.map((book) => (
              <div key={book.title} style={styles.bookListItem}>
                <div style={styles.checkIconWrapper}>
                  <svg style={styles.checkIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 style={styles.bookListTitle}>{book.title}</h4>
                  <p style={styles.bookListDesc}>{book.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <p style={styles.microcopy}>
            Porque mães cansadas não precisam de mais pressão para consumir tudo de uma vez… elas precisam de espaço para respirar.
          </p>
        </div>

        {/* Visual Stack Side / Column 2 */}
        <div style={styles.visualCol}>
          <div style={styles.mockupStack}>
            {stage1Books.map((book, idx) => (
              <div 
                key={`mockup-${idx}`}
                style={{
                  ...styles.bookMockupWrapper,
                  transform: `translateX(${book.translateX}) rotate(${book.rotate})`,
                  zIndex: book.zIndex,
                }}
                className="float-slow"
              >
                {brokenImages[idx] ? (
                  // Custom elegant 3D book cover if the image fails to load
                  <div style={styles.customGoldBook}>
                    <div style={styles.customGoldBookSpine}></div>
                    <img 
                      src="https://trilha.futureadsdigital.com.br/wp-content/uploads/logo-simbolo-apenas.png" 
                      alt="Éden Simbolo" 
                      style={styles.customGoldBookLogo}
                      className="img-contain-premium"
                    />
                    <span style={styles.customGoldBookTitle}>ÉDEN</span>
                    <span style={styles.customGoldBookSubtitle}>{book.title}</span>
                  </div>
                ) : (
                  <img 
                    src={book.img} 
                    alt={book.title} 
                    style={styles.bookCoverImage} 
                    onError={() => handleImageError(idx)}
                    loading="lazy"
                  />
                )}
                <div style={styles.bookShadow}></div>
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
    backgroundColor: '#FAF6F0', // Warm Ivory
    width: '100%',
    overflow: 'hidden',
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
  },
  bgLightSpot: {
    position: 'absolute',
    top: '20%',
    left: '-10%',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(200, 169, 91, 0.04) 0%, rgba(250, 246, 240, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  containerStyle: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '4rem',
    zIndex: 2,
  },
  contentCol: {
    flex: '1.2 1 450px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    textAlign: 'left',
  },
  badge: {
    background: 'rgba(200, 169, 91, 0.05)',
    border: '1px solid rgba(200, 169, 91, 0.2)',
    padding: '0.4rem 1rem',
    borderRadius: '30px',
    marginBottom: '1.5rem',
  },
  badgeText: {
    fontSize: '0.7rem',
    letterSpacing: '0.15em',
    color: '#C8A95B',
    fontWeight: 600,
    textTransform: 'uppercase',
  },
  headline: {
    fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
    color: '#0B1220', // Brand Navy
    marginBottom: '0.5rem',
  },
  subheadline: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.2rem',
    color: '#C8A95B',
    fontStyle: 'italic',
    marginBottom: '1.5rem',
    display: 'block',
  },
  paragraph: {
    fontSize: '1rem',
    color: '#4B5563', // Charcoal
    lineHeight: 1.7,
    fontWeight: 300,
    marginBottom: '2.5rem',
  },
  bookList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    width: '100%',
    marginBottom: '2.5rem',
  },
  bookListItem: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-start',
  },
  checkIconWrapper: {
    backgroundColor: '#FFFFFF',
    border: '1.5px solid rgba(200, 169, 91, 0.3)',
    borderRadius: '50%',
    width: '26px',
    height: '26px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    color: '#D4AF37',
    marginTop: '2px',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.02)',
  },
  checkIcon: {
    width: '14px',
    height: '14px',
  },
  bookListTitle: {
    fontSize: '1.02rem',
    color: '#0B1220', // Brand Navy
    fontWeight: 500,
    marginBottom: '0.25rem',
  },
  bookListDesc: {
    fontSize: '0.88rem',
    color: '#4B5563', // Charcoal
    fontWeight: 300,
  },
  microcopy: {
    fontFamily: 'var(--font-serif)',
    fontSize: '0.98rem',
    color: '#C8A95B',
    fontStyle: 'italic',
    lineHeight: 1.5,
    borderLeft: '1px solid rgba(200, 169, 91, 0.3)',
    paddingLeft: '1rem',
  },
  visualCol: {
    flex: '1 1 350px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mockupStack: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '420px',
    maxWidth: '450px',
  },
  bookMockupWrapper: {
    position: 'absolute',
    width: '180px',
    height: '250px',
    transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
    cursor: 'pointer',
  },
  bookCoverImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '6px',
    boxShadow: '0 15px 35px rgba(11, 18, 32, 0.15), 0 0 10px rgba(0, 0, 0, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  customGoldBook: {
    width: '100%',
    height: '100%',
    backgroundColor: '#0B1220', // Brand Navy Cover!
    border: '1px solid rgba(200, 169, 91, 0.3)',
    borderRadius: '4px 6px 6px 4px',
    boxShadow: '0 15px 35px rgba(11, 18, 32, 0.15), inset -3px 0 10px rgba(0, 0, 0, 0.4)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem 0.5rem',
    position: 'relative',
  },
  customGoldBookSpine: {
    position: 'absolute',
    left: '0',
    top: '0',
    bottom: '0',
    width: '6px',
    background: 'linear-gradient(90deg, rgba(200, 169, 91, 0.4), rgba(11, 18, 32, 0.3))',
    borderRight: '1px solid rgba(0, 0, 0, 0.2)',
  },
  customGoldBookLogo: {
    width: '28px',
    height: '28px',
    filter: 'drop-shadow(0 0 4px rgba(200, 169, 91, 0.4))',
    marginBottom: '0.75rem',
  },
  customGoldBookTitle: {
    fontSize: '0.75rem',
    fontWeight: 700,
    color: '#D4AF37',
    letterSpacing: '0.25em',
    marginBottom: '0.25rem',
  },
  customGoldBookSubtitle: {
    fontSize: '0.55rem',
    color: '#CBD5E1',
    textAlign: 'center',
    lineHeight: 1.3,
    maxWidth: '120px',
  },
  bookShadow: {
    position: 'absolute',
    bottom: '-12px',
    left: '8%',
    right: '8%',
    height: '10px',
    background: 'radial-gradient(ellipse, rgba(11, 18, 32, 0.15) 0%, rgba(11, 18, 32, 0) 80%)',
    zIndex: -1,
  },
};
