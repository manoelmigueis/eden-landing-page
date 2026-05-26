import React, { useState } from 'react';

export const MethodSection: React.FC = () => {
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  const handleImageError = (idx: number) => {
    setBrokenImages(prev => ({ ...prev, [idx]: true }));
  };

  const stages = [
    {
      stageNum: 'primeiro, ela desacelera…',
      title: 'Silenciar',
      subtitle: 'Quando o caos está alto demais.',
      desc: 'Você finalmente consegue desacelerar o ruído que nunca desliga. A culpa começa a diminuir. A pressão desacelera. Seu coração volta a respirar.',
      label: 'Práticas de silêncio:',
      items: [
        'Orações para Mães Cansadas',
        'Devocional Noturno',
        'Experiências de desaceleração e descanso'
      ],
      photoUrl: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=400&h=250&q=80',
      icon: (
        <svg style={styles.nodeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
        </svg>
      )
    },
    {
      stageNum: 'depois, ela volta a respirar…',
      title: 'Respirar',
      subtitle: 'Quando a culpa começa a sufocar.',
      desc: 'Você volta a sentir presença. Não aquela sobrevivência automática… Mas a sensação de estar viva outra vez.',
      label: 'Práticas de presença:',
      items: [
        'Quando Acho Que Não Sou Uma Boa Mãe',
        'Gratidão Que Restaura',
        'Leituras silenciosas para os dias difíceis'
      ],
      photoUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=400&h=250&q=80',
      icon: (
        <svg style={styles.nodeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      stageNum: 'depois, ela reaparece emocionalmente…',
      title: 'Restaurar',
      subtitle: 'Quando você precisa voltar a sentir Deus perto de si.',
      desc: 'A mulher que ficou esquecida atrás da função materna começa a reaparecer. Você volta a sentir paz, clareza, reencontrar leveza em quem você é, sentir esperança novamente e conexão com Deus sem cobrança.',
      label: 'Práticas de restauração:',
      items: [
        'ÉDEN™ — Seu espaço guiado de acolhimento diário',
        'Reflexões restauradoras',
        'Presença diária de direção e cuidado',
        'Um ambiente seguro para respirar em silêncio'
      ],
      photoUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=400&h=250&q=80',
      icon: (
        <svg style={styles.nodeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.518.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    {
      stageNum: 'e finalmente, ela volta inteira…',
      title: 'Florescer',
      subtitle: 'Quando a maternidade deixa de ser apenas sobrevivência.',
      desc: 'E então algo muda. Você percebe que cuidar de si… não afastou você da sua família. Na verdade… fez você voltar inteira para ela.',
      label: 'Práticas de florescimento:',
      items: [
        'O Dia Que Deus Me Chamou Pra Ser Mãe',
        'Momento com Deus Antes de Dormir',
        'Quando a Maternidade Afasta o Casal'
      ],
      photoUrl: 'https://images.unsplash.com/photo-1508847154043-be12a26c86c1?auto=format&fit=crop&w=400&h=250&q=80',
      icon: (
        <svg style={styles.nodeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
        </svg>
      ),
      extraNotes: [
        'acordar com mais leveza',
        'sentir calma dentro da própria casa',
        'abraçar seus filhos sem estar vazia por dentro',
        'descansar sem culpa',
        'perceber que ainda existe uma mulher viva dentro de você'
      ]
    }
  ];

  return (
    <section style={styles.sectionWrapper} className="section-padding">
      <div className="container" style={styles.containerStyle}>
        
        {/* Header Block */}
        <div style={styles.headerBlock}>
          <span style={styles.kicker}>BLOCO 5 — O MÉTODO ÉDEN™</span>
          <h2 className="headline-serif" style={styles.headline}>
            <span style={styles.branchIcon}>🌿</span>
            <span>O Método ÉDEN™</span>
            <span style={styles.branchIcon}>🌿</span>
          </h2>
          <p style={styles.subheadline}>
            Uma jornada de transição e acolhimento para restaurar sua alma com leveza, presença e fé.
          </p>
        </div>

        {/* Timeline Stage Cards */}
        <div className="method-timeline-list">
          
          {/* Vertical central connector line */}
          <div className="method-vertical-line"></div>

          {stages.map((stage, idx) => (
            <div key={idx} className="method-card">
              
              {/* Column 1: Cozy photo with custom error fallback */}
              <div className="method-photo-col">
                {brokenImages[idx] ? (
                  <div style={styles.fallbackPhotoBox}>
                    <span style={styles.fallbackPhotoSymbol}>🌿</span>
                    <span style={styles.fallbackPhotoLabel}>{stage.title}</span>
                  </div>
                ) : (
                  <img 
                    src={stage.photoUrl} 
                    alt={`Fotografia representativa ${stage.title}`} 
                    style={styles.stagePhoto}
                    onError={() => handleImageError(idx)}
                    loading="lazy"
                  />
                )}
              </div>

              {/* Central Connector Node */}
              <div className="method-node-circle">
                {stage.icon}
              </div>

              {/* Column 2: Details & Copy */}
              <div className="method-detail-col">
                <span style={styles.stageNumber}>{stage.stageNum} <strong style={styles.stageTitle}>({stage.title})</strong></span>
                <h4 className="headline-serif" style={styles.stageSubtitle}>{stage.subtitle}</h4>
                <p style={styles.stageDesc}>{stage.desc}</p>
                
                {stage.extraNotes && (
                  <div style={styles.extraBlock}>
                    <span style={styles.extraTitle}>Você começa a:</span>
                    <ul style={styles.extraList}>
                      {stage.extraNotes.map((note, noteIdx) => (
                        <li key={noteIdx} style={styles.extraItem}>
                          <span style={styles.extraLeaf}>✦</span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Column 3: Included ebooks list */}
              <div className="method-inclusion-col">
                <span style={styles.inclusionLabel}>{stage.label}</span>
                <ul style={styles.inclusionList}>
                  {stage.items.map((item, itemIdx) => (
                    <li key={itemIdx} style={styles.inclusionItem}>
                      <span style={styles.goldBullet}>▪</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Elegant navigation arrow */}
              <div className="method-arrow-col">
                <span style={styles.arrowIcon}>›</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  sectionWrapper: {
    backgroundColor: '#0B1220', // Brand Navy
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    paddingTop: '6.5rem',
    paddingBottom: '6.5rem',
  },
  containerStyle: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 10,
  },
  headerBlock: {
    textAlign: 'center',
    maxWidth: '750px',
    marginBottom: '4.5rem',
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
  headline: {
    fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)',
    color: '#FFFFFF',
    fontWeight: 500,
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
  },
  branchIcon: {
    color: '#C8A95B',
    fontSize: '1.25rem',
  },
  subheadline: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.25rem',
    fontStyle: 'italic',
    lineHeight: 1.6,
    color: '#CBD5E1',
    fontWeight: 300,
  },
  stagePhoto: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  fallbackPhotoBox: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F3ECE3',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.25rem',
    border: '1px dashed rgba(200, 169, 91, 0.3)',
  },
  fallbackPhotoSymbol: {
    fontSize: '1.5rem',
    color: '#C8A95B',
  },
  fallbackPhotoLabel: {
    fontSize: '0.62rem',
    fontWeight: 700,
    letterSpacing: '0.1em',
    color: '#0B1220',
  },
  nodeIcon: {
    width: '14px',
    height: '14px',
  },
  stageNumber: {
    fontSize: '0.72rem',
    fontWeight: 600,
    color: '#C8A95B',
    letterSpacing: '0.12em',
    marginBottom: '0.35rem',
  },
  stageTitle: {
    fontSize: '0.78rem',
    color: '#0B1220',
    letterSpacing: '0.08em',
  },
  stageSubtitle: {
    fontSize: '1.05rem',
    color: '#0B1220',
    fontWeight: 600,
    marginBottom: '0.5rem',
    lineHeight: 1.4,
  },
  stageDesc: {
    fontSize: '0.86rem',
    color: '#4B5563',
    lineHeight: 1.5,
    fontWeight: 300,
  },
  extraBlock: {
    marginTop: '0.85rem',
    borderTop: '1px dashed rgba(200, 169, 91, 0.15)',
    paddingTop: '0.75rem',
  },
  extraTitle: {
    fontSize: '0.75rem',
    fontWeight: 700,
    color: '#C8A95B',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    display: 'block',
    marginBottom: '0.45rem',
  },
  extraList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    paddingLeft: 0,
  },
  extraItem: {
    fontSize: '0.82rem',
    color: '#4B5563',
    fontWeight: 450,
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
  },
  extraLeaf: {
    color: '#C8A95B',
    fontSize: '0.75rem',
  },
  inclusionLabel: {
    fontSize: '0.72rem',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    fontWeight: 600,
    marginBottom: '0.35rem',
  },
  inclusionList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    paddingLeft: 0,
  },
  inclusionItem: {
    fontSize: '0.82rem',
    color: '#4B5563',
    fontWeight: 400,
    lineHeight: 1.3,
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.4rem',
  },
  goldBullet: {
    color: '#C8A95B',
    fontSize: '0.6rem',
    marginTop: '0.15rem',
  },
  arrowIcon: {
    fontSize: '1.75rem',
    fontWeight: 300,
    lineHeight: 1,
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
  },
};
