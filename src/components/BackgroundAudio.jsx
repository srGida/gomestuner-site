import React, { useEffect, useRef, useState } from 'react';
import { theme } from '../utils/theme';

const BackgroundAudio = () => {
  const [isMuted, setIsMuted] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const audioRef = useRef(null);
  const fadeIntervalRef = useRef(null);

  useEffect(() => {
    const handleMenuState = (e) => setIsMenuOpen(e.detail.isOpen);
    window.addEventListener('menuStateChange', handleMenuState);
    return () => window.removeEventListener('menuStateChange', handleMenuState);
  }, []);

  const fadeAudio = (direction, duration = 5000) => {
    if (!audioRef.current) return;
    clearInterval(fadeIntervalRef.current);

    const maxVolume = 0.3; // Volume máximo fixado em 30%
    const steps = 20;
    const intervalTime = duration / steps;
    const volumeStep = maxVolume / steps;

    if (direction === 'in') {
      audioRef.current.volume = 0;
      audioRef.current.play().catch(e => console.log(e));
      
      let vol = 0;
      fadeIntervalRef.current = setInterval(() => {
        vol += volumeStep;
        if (vol >= maxVolume) {
          vol = maxVolume;
          clearInterval(fadeIntervalRef.current);
        }
        try { audioRef.current.volume = vol; } catch(e) { clearInterval(fadeIntervalRef.current); }
      }, intervalTime);
    } else if (direction === 'out') {
      let vol = audioRef.current.volume;
      fadeIntervalRef.current = setInterval(() => {
        vol -= volumeStep;
        if (vol <= 0) {
          vol = 0;
          clearInterval(fadeIntervalRef.current);
          audioRef.current.pause();
        }
        try { audioRef.current.volume = vol; } catch(e) { 
          audioRef.current.pause();
          clearInterval(fadeIntervalRef.current); 
        }
      }, intervalTime);
    }
  };

  // Inicializa o áudio
  useEffect(() => {
    const audio = new Audio('./bg-audio.mp3');
    audio.loop = true;
    audioRef.current = audio;

    const handleFirstInteraction = () => {
      setHasStarted(true);
      setIsMuted(false);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 6000);
      
      // Primeira interação sempre começa com fade in de 5 segundos
      fadeAudio('in', 5000);

      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('scroll', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
      document.removeEventListener('touchend', handleFirstInteraction);
    };

    document.addEventListener('click', handleFirstInteraction);
    document.addEventListener('scroll', handleFirstInteraction, { once: true });
    document.addEventListener('touchstart', handleFirstInteraction, { once: true });
    document.addEventListener('touchend', handleFirstInteraction, { once: true });

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('scroll', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
      document.removeEventListener('touchend', handleFirstInteraction);
      clearInterval(fadeIntervalRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  // Lógica de Mute e "Pause" (Ducking) via Fade
  useEffect(() => {
    if (!audioRef.current || !hasStarted) return;
    
    if (isMuted) {
      // Silencia instantaneamente ao clicar no botão de Mute
      clearInterval(fadeIntervalRef.current);
      audioRef.current.volume = 0;
      audioRef.current.pause();
    } else {
      if (isMenuOpen) {
        // Abriu o menu? Fade out rápido de 500ms para não atrapalhar a leitura
        fadeAudio('out', 500);
      } else {
        // Desmutou ou fechou o menu? Fade in ÉPICO de 5 segundos
        fadeAudio('in', 5000);
      }
    }
  }, [isMuted, isMenuOpen, hasStarted]);

  const toggleMute = () => {
    if (!hasStarted && audioRef.current) {
      setHasStarted(true);
      setIsMuted(false);
      // Se era a primeira vez, o useEffect vai lidar com o fade in de 5s automaticamente 
      // ao perceber que isMuted virou false
    } else {
      setIsMuted(!isMuted);
    }
  };

  return (
    <div style={styles.container}>
      <button onClick={toggleMute} style={styles.button} aria-label="Toggle Music">
        {isMuted || (isMenuOpen && !isMuted) ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <line x1="23" y1="9" x2="17" y2="15"></line>
            <line x1="17" y1="9" x2="23" y2="15"></line>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          </svg>
        )}
      </button>

      <div style={{
        ...styles.notification,
        opacity: showNotification ? 1 : 0,
        transform: showNotification ? 'translateY(0)' : 'translateY(10px)',
        pointerEvents: showNotification ? 'auto' : 'none',
      }}>
        Aumente o volume e desfrute da experiência
      </div>
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    bottom: '25px', // Distância padrão
    left: '25px', // Movido para a ESQUERDA para não brigar com whatsapp/menu/dots
    zIndex: 99999,
    display: 'flex',
    flexDirection: 'row', // Botão e texto alinhados
    alignItems: 'center',
    gap: '15px'
  },
  notification: {
    background: 'rgba(30, 30, 30, 0.4)',
    backdropFilter: 'blur(5px)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: 'rgba(255,255,255,0.8)',
    padding: '10px 15px',
    borderRadius: '20px',
    fontSize: '0.85rem',
    transition: 'all 0.5s ease',
    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
    whiteSpace: 'nowrap'
  },
  button: {
    background: 'rgba(197, 160, 89, 0.1)',
    border: '1px solid rgba(197, 160, 89, 0.2)',
    color: theme.colors.bronze,
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    backdropFilter: 'blur(5px)',
    opacity: 0.8,
    flexShrink: 0
  }
};

export default BackgroundAudio;
