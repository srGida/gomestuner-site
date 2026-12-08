import React, { useState, useRef, useEffect } from 'react';
import { theme } from '../utils/theme';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

// Lista das imagens carregadas da Galeria Principal em ordem numérica
const GALLERY_IMAGES = [
  '/gallery/main/000a.jpeg', // Afinação no teatro
  '/gallery/main/000b.jpeg', // Atendimento a Caetano Veloso
  '/gallery/main/000c.jpeg', // Regulagem da mecânica
  '/gallery/main/001.jpeg',
  '/gallery/main/002.jpeg',
  '/gallery/main/003.jpg',
  '/gallery/main/004.jpeg',
  '/gallery/main/005.jpg',
  '/gallery/main/006.jpeg',
  '/gallery/main/007.jpg',
  '/gallery/main/008.jpeg',
  '/gallery/main/009.jpeg',
  '/gallery/main/010.jpeg',
  '/gallery/main/011.jpeg',
  '/gallery/main/012.jpeg',
  '/gallery/main/013.jpeg',
  '/gallery/main/014.jpeg',
  '/gallery/main/015.jpeg',
  '/gallery/main/016.jpeg',
  '/gallery/main/017.jpeg',
  '/gallery/main/018.jpeg',
  '/gallery/main/019.jpeg',
  '/gallery/main/020.jpeg',
  '/gallery/main/021.jpeg',
  '/gallery/main/022.jpeg',
  '/gallery/main/023.jpeg',
  '/gallery/main/024.jpeg',
  '/gallery/main/025.jpeg',
  '/gallery/main/026.jpeg',
  '/gallery/main/027.jpeg',
  '/gallery/main/028.jpeg',
  '/gallery/main/029.jpeg',
  '/gallery/main/030.jpeg',
  '/gallery/main/031.jpeg',
  '/gallery/main/032.jpeg',
  '/gallery/main/033.jpeg',
  '/gallery/main/034.jpeg'
];

const GALLERY_SECTION_INDEX = 2; // posição da galeria em HomePage.jsx

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 });
  const carouselRef = useRef(null);

  const activeImages = GALLERY_IMAGES;

  const scrollCarousel = React.useCallback((direction, isAutoPlay = false) => {
    if (isAutoPlay && selectedImage) return; // Failsafe: não avança automaticamente se uma foto estiver aberta
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    
    const items = Array.from(container.children);
    if (items.length === 0) return;

    // Como as imagens têm largura fixa de 300px e o gap é de 20px, cada passo é exatamente 320px
    const stepWidth = 320;
    const closestIndex = Math.round(container.scrollLeft / stepWidth);

    const maxScroll = container.scrollWidth - container.clientWidth;
    const noFim = container.scrollLeft >= maxScroll - 5;
    const noInicio = container.scrollLeft <= 5;

    // Loop: do fim volta ao começo e vice-versa. Usa os limites reais da rolagem, porque
    // as últimas fotos não conseguem chegar à esquerda (não há fotos depois delas).
    let targetScrollLeft;
    if (direction === 'right' && noFim) {
      targetScrollLeft = 0;
    } else if (direction === 'left' && noInicio) {
      targetScrollLeft = maxScroll;
    } else {
      const nextIndex = direction === 'left' ? closestIndex - 1 : closestIndex + 1;
      targetScrollLeft = Math.min(Math.max(nextIndex * stepWidth, 0), maxScroll);
    }
    container.scrollTo({
      left: targetScrollLeft,
      behavior: 'smooth'
    });
  }, [selectedImage]);

  // A galeria é a seção 2 da HomePage (Início, Serviços, Portfólio…). No computador todas as seções
  // ficam montadas umas sobre as outras, então o IntersectionObserver sozinho acha que ela está na
  // tela e o carrossel andava enquanto o visitante ainda estava no Início. Por isso também ouvimos
  // o aviso de seção (sectionChange), que funciona no computador e no celular.
  const [isSecaoAtual, setIsSecaoAtual] = useState(false);
  useEffect(() => {
    const handleSectionChange = (e) => {
      const ativa = e.detail?.index === GALLERY_SECTION_INDEX;
      setIsSecaoAtual(ativa);
      // Ao entrar na galeria, começa sempre da primeira foto
      if (ativa && carouselRef.current) {
        carouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('sectionChange', handleSectionChange);
    return () => window.removeEventListener('sectionChange', handleSectionChange);
  }, []);

  useEffect(() => {
    // Só roda o carrossel automático se o Lightbox estiver fechado E o usuário estiver vendo a seção
    if (selectedImage || !isIntersecting || !isSecaoAtual) return;
    
    const interval = setInterval(() => {
      scrollCarousel('right', true);
    }, 5000);

    return () => clearInterval(interval);
  }, [selectedImage, isIntersecting, isSecaoAtual, scrollCarousel]);

  const currentImageIndex = activeImages.indexOf(selectedImage);

  const handleLightboxNav = (e, direction) => {
    if (e) e.stopPropagation();
    if (currentImageIndex === -1) return;
    let nextIndex = direction === 'prev' ? currentImageIndex - 1 : currentImageIndex + 1;
    // Loop
    if (nextIndex < 0) nextIndex = activeImages.length - 1;
    if (nextIndex >= activeImages.length) nextIndex = 0;
    setSelectedImage(activeImages[nextIndex]);
  };

  // Suporte a teclado no Lightbox
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === 'Escape') setSelectedImage(null);
      if (e.key === 'ArrowLeft') handleLightboxNav(null, 'prev');
      if (e.key === 'ArrowRight') handleLightboxNav(null, 'next');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, activeImages]);

  // Suporte a swipe no mobile para o Lightbox
  const lightboxTouchStartX = useRef(0);
  const handleLightboxTouchStart = (e) => {
    lightboxTouchStartX.current = e.touches[0].clientX;
  };
  const handleLightboxTouchEnd = (e) => {
    if (!selectedImage) return;
    const touchEndX = e.changedTouches[0].clientX;
    const deltaX = lightboxTouchStartX.current - touchEndX;

    if (Math.abs(deltaX) > 50) {
      if (deltaX > 0) {
        handleLightboxNav(null, 'next');
      } else {
        handleLightboxNav(null, 'prev');
      }
    }
  };

  return (
    <>
      <section ref={ref} style={styles.section} id="galeria">
        <div style={styles.header}>
           <h2 style={styles.title}>
             Galeria <span style={{ color: theme.colors.bronze }}>de Trabalhos</span>
           </h2>
           <p style={styles.subtitle}>
             Acompanhe o nosso dia a dia, tanto na oficina técnica quanto nos pianos prontos pelo Brasil.
           </p>
        </div>

        {/* Carousel / Horizontal Scroll */}
        <div className="no-scrollbar" style={styles.carouselContainer} ref={carouselRef}>
          {activeImages.map((src, idx) => {
            const isVideo = src.endsWith('.mp4');
            return (
              <div key={`gallery-${idx}`} style={styles.carouselItem}>
                {isVideo ? (
                  <video 
                    src={src} 
                    style={styles.imgStyle} 
                    onClick={() => setSelectedImage(src)}
                    muted 
                    loop 
                    playsInline
                    preload="metadata"
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                      e.currentTarget.style.borderColor = theme.colors.bronze;
                      e.currentTarget.play();
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                      e.currentTarget.pause();
                    }}
                  />
                ) : (
                  <img 
                    src={src} 
                    alt={`Afinação e Conserto de Piano no Rio de Janeiro - Gomes Tuner ${idx + 1}`} 
                    style={styles.imgStyle} 
                    onClick={() => setSelectedImage(src)}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                      e.currentTarget.style.borderColor = theme.colors.bronze;
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                    }}
                    loading="lazy"
                  />
                )}
              </div>
            );
          })}
        </div>
        
        {/* Helper texto / Botões deslizar */}
        <div style={styles.navContainer}>
          <button style={styles.navButton} onClick={() => scrollCarousel('left')} aria-label="Anterior">
            <svg style={{ pointerEvents: 'none' }} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <span style={styles.swipeHintText}>Deslize ou clique nas setas</span>
          <button style={styles.navButton} onClick={() => scrollCarousel('right')} aria-label="Próximo">
            <svg style={{ pointerEvents: 'none' }} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>

        {/* Botão do Instagram CTA */}
        <div style={styles.instagramBtnContainer}>
          <a 
            href="https://instagram.com/gomestuner" 
            target="_blank" 
            rel="noreferrer" 
            className="btn-instagram"
            style={styles.instagramBtn}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            Veja mais nos destaques do Instagram
          </a>
        </div>
      </section>

      {/* Lightbox Modal (Fundo Escuro e Foto Tela Cheia) */}
      {selectedImage && (
        <div 
          onClick={() => setSelectedImage(null)}
          style={styles.lightboxOverlay}
          onTouchStart={handleLightboxTouchStart}
          onTouchEnd={handleLightboxTouchEnd}
        >
          {/* Botão Anterior (visível principalmente no Desktop) */}
          <button 
            onClick={(e) => handleLightboxNav(e, 'prev')}
            style={{ ...styles.lightboxNavBtn, left: '10px' }}
            className="lightbox-nav-btn"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          {selectedImage.endsWith('.mp4') ? (
            <video 
              src={selectedImage} 
              style={styles.lightboxImage} 
              controls 
              autoPlay 
              onClick={(e) => e.stopPropagation()} 
            />
          ) : (
            <img 
              src={selectedImage} 
              alt="Imagem expandida" 
              style={styles.lightboxImage}
              onClick={(e) => e.stopPropagation()}
            />
          )}

          {/* Botão Próximo (visível principalmente no Desktop) */}
          <button 
            onClick={(e) => handleLightboxNav(e, 'next')}
            style={{ ...styles.lightboxNavBtn, right: '10px' }}
            className="lightbox-nav-btn"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            style={styles.lightboxCloseBtn}
          >
            ✕
          </button>
        </div>
      )}

      {/* Estilos Globais Injetados para o Componente */}
      <style>
        {`
          @keyframes zoomIn {
            from { transform: scale(0.9); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
          /* Ocultar barra de rolagem no carrossel */
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          @media (max-width: 768px) {
            .lightbox-nav-btn {
              display: none !important;
            }
          }
        `}
      </style>
    </>
  );
};

const styles = {
  section: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: '80px 0 60px', // sem padding lateral no container principal para o carrossel vazar
    maxWidth: '100%',
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
    padding: '0 20px',
  },
  title: {
    fontSize: '2.4rem',
    marginBottom: '10px',
  },
  subtitle: {
    color: theme.colors.ivory,
    opacity: 0.7,
    fontSize: '1rem',
    maxWidth: '600px',
    margin: '0 auto',
  },
  tabsContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
    marginBottom: '40px',
  },
  tabButton: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    padding: '10px 24px',
    borderRadius: '30px',
    color: theme.colors.ivory,
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  tabActive: {
    background: theme.colors.bronze,
    borderColor: theme.colors.bronze,
    color: theme.colors.ebony,
    fontWeight: 'bold',
  },
  carouselContainer: {
    display: 'flex',
    overflowX: 'auto',
    scrollSnapType: 'x mandatory',
    gap: '20px',
    // Fotos alinhadas pelo INÍCIO: a 1ª foto abre inteira na esquerda (com 'center' o navegador
    // puxava a rolagem para centralizar a 2ª e cortava a 1ª). Passo de 320px = foto 300 + gap 20.
    padding: '20px 20px 40px 20px',
    scrollPaddingLeft: '20px',
    scrollBehavior: 'smooth',
  },
  carouselItem: {
    flex: '0 0 auto',
    width: '300px',
    height: '400px',
    scrollSnapAlign: 'start',
    borderRadius: '12px',
    overflow: 'hidden',
  },
  imgStyle: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '12px',
    transition: 'transform 0.4s ease, border-color 0.4s ease',
    cursor: 'zoom-in',
    border: '2px solid rgba(255,255,255,0.05)',
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    marginTop: '10px',
    position: 'relative',
    zIndex: 10,
  },
  navButton: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: theme.colors.bronze,
    width: '45px',
    height: '45px',
    padding: 0,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    position: 'relative',
    zIndex: 15,
  },
  swipeHintText: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: '0.85rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  lightboxOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100vh',
    backgroundColor: 'rgba(10, 10, 10, 0.95)',
    backdropFilter: 'blur(10px)',
    zIndex: 999999,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'zoom-out',
    padding: '20px'
  },
  lightboxImage: {
    maxHeight: '90vh',
    maxWidth: '90vw',
    objectFit: 'contain',
    borderRadius: '8px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
    animation: 'zoomIn 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  },
  lightboxCloseBtn: {
    position: 'absolute',
    top: '30px',
    right: '30px',
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '2rem',
    cursor: 'pointer',
    zIndex: 1000
  },
  lightboxNavBtn: {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'rgba(255,255,255,0.1)',
    border: 'none',
    color: 'white',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    zIndex: 1000
  },
  instagramBtnContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '30px',
    paddingBottom: '80px', // Espaço extra para não conflitar com os botões flutuantes fixos (Mute/WhatsApp)
    width: '100%',
    position: 'relative',
    zIndex: 10
  },
  instagramBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 24px',
    borderRadius: '30px',
    color: 'var(--color-ivory)',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer'
  }
};

export default GallerySection;
