import React, { useState, useEffect } from 'react';
import { theme } from '../utils/theme';

const SplashScreen = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    // Esmaece após ver a onda tocar
    const fadeTimer = setTimeout(() => {
      setOpacity(0);
    }, 2800);

    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 3800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;


  // Alturas reescalonadas para a montanha nunca ser menor que 50% da altura total
  // Isso permite que as teclas pretas fiquem alinhadas horizontalmente "mais pra cima"
  // sem ultrapassar os vales da montanha.
  const heights = [53, 59, 69, 66, 59, 56, 66, 81, 94, 100, 94, 81, 62, 50];
  
  const whiteKeys = heights.map((h, i) => ({
    height: h,
    delay: i * 0.12
  }));

  const blackKeyIndices = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12];
  
  const blackKeys = blackKeyIndices.map(i => {
    const leftPercent = ((i + 1) * (100 / 14));
    
    return {
      left: `calc(${leftPercent}% - 3%)`,
      delay: (i + 0.5) * 0.12
    };
  });

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      backgroundColor: theme.colors.ebony,
      zIndex: 99999,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      opacity: opacity,
      transition: 'opacity 1s ease-in-out',
      pointerEvents: 'none'
    }}>
      
      {/* Texto Minimalista e Elegante de Boas-vindas */}
      <div style={{ textAlign: 'center', marginBottom: '60px', animation: 'pulseLogo 3s ease-in-out' }}>
        <div style={{
          color: theme.colors.ivory,
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.8rem',
          letterSpacing: '4px',
          textTransform: 'uppercase',
          marginBottom: '8px',
          opacity: 0.7
        }}>
          Bem-vindo à
        </div>
        <div style={{
          color: theme.colors.bronze,
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.8rem',
          letterSpacing: '3px',
          fontWeight: '600'
        }}>
          Gomes Tuner
        </div>
      </div>

      {/* Teclado Pão de Açúcar */}
      <div style={{
        position: 'relative',
        width: '320px',
        height: '140px',
        display: 'flex',
        alignItems: 'flex-end', // Base reta na parte de baixo
        borderBottom: '4px solid #111', 
      }}>
        
        {/* Teclas Brancas */}
        {whiteKeys.map((wk, i) => (
          <div key={`white-${i}`} style={{
            flex: 1,
            height: `${wk.height}%`, 
            backgroundColor: '#FDFCF0',
            margin: '0 1px',
            borderRadius: '4px 4px 2px 2px', 
            border: '1px solid rgba(0,0,0,0.2)',
            borderBottom: 'none',
            boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.8), -2px 0 5px rgba(0,0,0,0.2)',
            animation: `pressWhite 0.5s ease ${wk.delay}s`,
            transformOrigin: 'bottom'
          }} />
        ))}
        
        {/* Teclas Pretas */}
        {blackKeys.map((bk, i) => (
          <div key={`black-${i}`} style={{
            position: 'absolute',
            bottom: '20%', // <-- Alinhamento horizontal perfeito, mais pra cima da base
            left: bk.left,
            width: '6%',
            height: '25%', // Elas vão de 20% até 45% (nunca ultrapassam a montanha que é no mín 50%)
            backgroundColor: '#1a1a1a',
            borderRadius: '4px 4px 2px 2px', // Curvatura em cima (já que estão viradas pra cima)
            boxShadow: '2px 4px 6px rgba(0,0,0,0.6), inset 0 2px 2px rgba(255,255,255,0.1)',
            zIndex: 2,
            animation: `pressBlack 0.5s ease ${bk.delay}s`,
            transformOrigin: 'bottom'
          }} />
        ))}
      </div>

      <style>
        {`
          @keyframes pulseLogo {
            0% { transform: translateY(15px); opacity: 0; }
            40% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(0); opacity: 1; }
          }
          @keyframes pressWhite {
            0% { transform: scaleY(1); filter: brightness(1); }
            50% { transform: scaleY(0.97); filter: brightness(0.8); }
            100% { transform: scaleY(1); filter: brightness(1); }
          }
          @keyframes pressBlack {
            0% { transform: scaleY(1); filter: brightness(1); }
            50% { transform: scaleY(0.95); filter: brightness(0.6); }
            100% { transform: scaleY(1); filter: brightness(1); }
          }
        `}
      </style>
    </div>
  );
};

export default SplashScreen;
