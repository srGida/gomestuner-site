import React, { useState, useEffect, useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import StatsCounter from './StatsCounter';

// === CONFIGURAÇÃO DOS VÍDEOS ===
// Para alterar os vídeos que tocam no fundo do site, basta mudar os nomes abaixo.
// Certifique-se de que os arquivos estejam dentro da pasta public/videos/
const BACKGROUND_VIDEOS = [
  '/videos/tom_jobim.mp4' // Vídeo principal escolhido
];

const Hero = () => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [bioRef, isBioVisible] = useIntersectionObserver({ threshold: 0.1 }); // Dispara mais cedo
  const [isMobile, setIsMobile] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleVideoEnd = () => {
    // Passa para o próximo vídeo da lista; se for o último, volta para o primeiro
    setCurrentVideoIndex((prev) => (prev + 1) % BACKGROUND_VIDEOS.length);
  };

  const handlePressStart = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handlePressEnd = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log(e));
    }
  };

  return (
    <section style={styles.wrapper}>
      {/* ── PARTE 1: VIDEO ── */}
      <div 
        style={styles.videoSection}
        onMouseDown={handlePressStart}
        onMouseUp={handlePressEnd}
        onMouseLeave={handlePressEnd}
        onTouchStart={handlePressStart}
        onTouchEnd={handlePressEnd}
      >
        {/* Background Overlay escuro para dar contraste ao texto */}
        <div style={styles.videoOverlay}></div>
        
        <video 
          ref={videoRef}
          key={BACKGROUND_VIDEOS[currentVideoIndex]} // Força o React a recarregar o player quando a source muda
          style={styles.videoBg} 
          autoPlay 
          muted 
          playsInline 
          loop
          onEnded={handleVideoEnd}
          poster="/hero-bg-new.jpeg"
        >
          <source src={BACKGROUND_VIDEOS[currentVideoIndex]} type="video/mp4" />
        </video>

        {/* Seta indicando que há conteúdo abaixo */}
        <div style={styles.scrollHint}>
          <div style={styles.scrollArrow}>↓</div>
        </div>
      </div>

      {/* ── PARTE 2: QUEM EU SOU ── */}
      <div style={styles.bioSection}>
        <div 
          ref={bioRef}
          style={{
            ...styles.bioContainer,
            opacity: isBioVisible ? 1 : 0,
            transform: isBioVisible 
              ? 'scale(1) translateY(0)' 
              : (isMobile ? 'scale(0.95) translateY(40px)' : 'scale(0.85) translateY(100px)'),
            transition: 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            background: 'rgba(20, 20, 20, 0.5)',
            backdropFilter: isMobile ? 'none' : 'blur(15px)',
            WebkitBackdropFilter: isMobile ? 'none' : 'blur(15px)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '24px',
            padding: 'clamp(25px, 5vw, 50px)',
            boxShadow: isBioVisible ? '0 40px 80px rgba(0,0,0,0.8)' : 'none'
          }}
        >

          {/* Tag decorativa */}
          <span style={styles.bioTag}>Quem eu sou?</span>

          {/* Headline */}
          <h1 style={styles.bioHeadline}>
            Técnica e <span style={styles.bronzeText}>Sensibilidade</span>
          </h1>
          <p style={styles.bioTagline}>
            Gomes Tuner é mais que um serviço técnico, é herança, arte e precisão.
          </p>

          {/* Divider */}
          <div style={styles.divider}></div>

          {/* Bio text */}
          <div style={styles.bioText}>
            <p>
              À frente da <strong style={styles.highlight}>Gomes Tuner</strong> está <strong style={styles.highlight}>Lucas Gomes</strong>, afinador e técnico de pianos com mais de sete anos de atuação especializada, formado na prática com seu maior mestre: o próprio avô, <em>José Gomes</em>, afinador dedicado por toda a vida. Dele, Lucas herdou não só o ofício, mas também o respeito pelo piano como instrumento vivo, sensível e expressivo.
            </p>
            <p>
              Atendendo em todo o estado do Rio de Janeiro e Brasil, oferece atendimento personalizado e criterioso para pianos acústicos, sejam de cauda ou verticais (de armário), em ambientes diversos: residências, escolas de música, professores particulares, teatros, estúdios e onde mais houver um piano precisando de atenção e afinação.
            </p>
            <p>
              A abordagem vai além da técnica: combina escuta sensível, cuidado artesanal e precisão mecânica. Cada piano é tratado de forma única, respeitando sua história, construção e sonoridade.
            </p>
            <p>
              Apaixonado pela música, Lucas também é cantor, compositor e instrumentista, o que contribui diretamente para sua afinação refinada e sensibilidade artística. Ele entende que cada nota precisa não só soar certa, mas <em>vibrar com alma</em>.
            </p>
            <p style={styles.closingLine}>
              Na Gomes Tuner, afinar um piano é mais que alinhar frequências: é reviver sua voz, é honrar sua estrutura, é entregar harmonia tecla por tecla, <strong style={styles.highlight}>com coração e técnica</strong>.
            </p>
          </div>

          {/* === BARRINHA DE NÚMEROS E CREDENCIAIS === */}
          <StatsCounter />

        </div>
      </div>
    </section>
  );
};

const styles = {
  wrapper: {
    width: '100%',
    // No overflow here — the parent [data-inner-scroll] in FullPageScroll handles it
  },

  // ── Video section ──
  videoSection: {
    position: 'relative',
    height: '85vh', // Diminuído de 100vh para exigir menos zoom e mostrar mais na horizontal
    minHeight: '500px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    
    overflow: 'hidden',
    flexShrink: 0,
  },
  videoBg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 40%', // Centraliza priorizando a parte de cima (rosto/mãos)
    zIndex: 1,
    backgroundColor: '#000',
  },
  videoOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to bottom, rgba(18,18,18,0.55) 0%, rgba(18,18,18,0.88) 100%)',
    zIndex: 2,
  },
  videoContent: {
    position: 'relative',
    zIndex: 3,
    width: '100%',
    maxWidth: '900px',
    padding: '0 40px',
    display: 'flex',
    justifyContent: 'center',
  },
  videoPlaceholder: {
    width: '100%',
    aspectRatio: '16 / 9',
    maxHeight: '460px',
    background: 'rgba(0,0,0,0.45)',
    border: '2px dashed rgba(197, 160, 89, 0.4)',
    borderRadius: '16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    backdropFilter: 'blur(6px)',
  },
  videoPlayer: {
    width: '100%',
    aspectRatio: '16 / 9',
    maxHeight: '460px',
    borderRadius: '16px',
    objectFit: 'cover',
    boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
  },
  playIcon: {
    fontSize: '3rem',
    color: 'var(--color-bronze)',
    opacity: 0.7,
  },
  videoPlaceholderText: {
    color: 'var(--color-ivory)',
    fontSize: '1.1rem',
    fontFamily: 'var(--font-serif)',
    opacity: 0.7,
    margin: 0,
  },
  videoPlaceholderSub: {
    color: 'var(--color-bronze)',
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    opacity: 0.6,
    margin: 0,
  },
  scrollHint: {
    position: 'absolute',
    bottom: '30px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 4,
    animation: 'bounce 2s infinite',
  },
  scrollArrow: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: '1.5rem',
    lineHeight: 1,
  },

  // ── Bio section ──
  bioSection: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(180deg, var(--color-ebony) 0%, #0c0c0c 100%)',
    padding: '80px 20px',
    
    flexShrink: 0,
  },
  bioContainer: {
    maxWidth: '780px',
    width: '100%',
  },
  bioTag: {
    display: 'inline-block',
    color: 'var(--color-bronze)',
    fontSize: '0.8rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '3px',
    border: '1px solid rgba(197, 160, 89, 0.3)',
    padding: '5px 14px',
    borderRadius: '20px',
    marginBottom: '20px',
    background: 'rgba(197, 160, 89, 0.06)',
  },
  bioHeadline: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
    color: 'var(--color-ivory)',
    lineHeight: '1.15',
    marginBottom: '12px',
  },
  bronzeText: {
    color: 'var(--color-bronze)',
  },
  bioTagline: {
    color: 'var(--color-ivory)',
    opacity: 0.65,
    fontSize: '1.05rem',
    fontStyle: 'italic',
    marginBottom: '28px',
    lineHeight: '1.5',
  },
  divider: {
    width: '60px',
    height: '2px',
    background: 'linear-gradient(90deg, var(--color-bronze), transparent)',
    marginBottom: '28px',
    borderRadius: '2px',
  },
  bioText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    color: 'var(--color-ivory)',
    fontSize: '1rem',
    lineHeight: '1.8',
    opacity: 0.82,
  },
  closingLine: {
    borderLeft: '3px solid var(--color-bronze)',
    paddingLeft: '18px',
    fontStyle: 'italic',
    opacity: 1,
    color: 'var(--color-ivory)',
  },
  highlight: {
    color: 'var(--color-bronze-light, #d4a959)',
    fontWeight: '600',
  },
};

export default Hero;
