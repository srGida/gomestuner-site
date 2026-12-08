import React, { useState, useEffect, useRef, useCallback } from 'react';

const FullPageScroll = ({ children, sectionNames = [] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const touchStartY = useRef(0);
  const mobileIndexRef = useRef(0);
  const sections = React.Children.toArray(children);
  const transitionDuration = 700;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const goToSection = useCallback((index) => {
    if (isTransitioning) return;
    if (index < 0 || index >= sections.length) return;
    
    if (isMobile) {
      const sectionEl = document.getElementById(`mobile-section-${index}`);
      if (sectionEl) {
        sectionEl.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (index === activeIndex) return;

    setIsTransitioning(true);
    setActiveIndex(index);

    window.dispatchEvent(new CustomEvent('sectionChange', { detail: { index } }));

    setTimeout(() => {
      setIsTransitioning(false);
    }, transitionDuration);
  }, [activeIndex, isTransitioning, sections.length, isMobile]);

  // Wheel handler — respects inner scroll of the active section
  useEffect(() => {
    const handleWheel = (e) => {
      if (isTransitioning || isMobile) return;
      if (Math.abs(e.deltaY) < 30) return;

      const container = containerRef.current;
      if (!container) return;
      const activeSectionEl = container.querySelectorAll(':scope > div[data-section]')[activeIndex];
      const innerScroll = activeSectionEl?.querySelector('[data-inner-scroll]');

      if (innerScroll) {
        const { scrollTop, scrollHeight, clientHeight } = innerScroll;
        const atBottom = scrollHeight - scrollTop - clientHeight < 5;
        const atTop = scrollTop < 5;

        if (e.deltaY > 0 && !atBottom) return;
        if (e.deltaY < 0 && !atTop) return;
      }

      e.preventDefault();
      if (e.deltaY > 0) {
        goToSection(activeIndex + 1);
      } else {
        goToSection(activeIndex - 1);
      }
    };

    const el = containerRef.current;
    if (el) {
      el.addEventListener('wheel', handleWheel, { passive: false });
    }
    return () => {
      if (el) el.removeEventListener('wheel', handleWheel);
    };
  }, [activeIndex, isTransitioning, goToSection, isMobile]);

  // Keyboard handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isTransitioning || isMobile) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToSection(activeIndex + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToSection(activeIndex - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSection(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSection(sections.length - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, isTransitioning, goToSection, sections.length, isMobile]);

  // Touch handler (mobile swipe) - Desabilitado se isMobile for true (nativo)
  useEffect(() => {
    const container = containerRef.current;
    if (!container || isMobile) return;

    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      if (isTransitioning) return;
      const deltaY = touchStartY.current - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 40) return;

      const activeSectionEl = container.querySelectorAll(':scope > div[data-section]')[activeIndex];
      const innerScroll = activeSectionEl?.querySelector('[data-inner-scroll]');

      if (innerScroll) {
        const { scrollTop, scrollHeight, clientHeight } = innerScroll;
        const atBottom = scrollHeight - scrollTop - clientHeight < 5;
        const atTop = scrollTop < 5;

        if (deltaY > 0 && !atBottom) return;
        if (deltaY < 0 && !atTop) return;
      }

      if (deltaY > 0) {
        goToSection(activeIndex + 1);
      } else {
        goToSection(activeIndex - 1);
      }
    };

    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [activeIndex, isTransitioning, goToSection, isMobile]);

  // Listen for navigation events from Header
  useEffect(() => {
    const handleNavigateEvent = (e) => {
      const { index } = e.detail;
      if (typeof index === 'number') {
        goToSection(index);
      }
    };
    window.addEventListener('navigateToSection', handleNavigateEvent);
    return () => window.removeEventListener('navigateToSection', handleNavigateEvent);
  }, [goToSection]);

  // Notify initial section on mount
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('sectionChange', { detail: { index: 0 } }));
  }, []);

  const getTransformForIndex = (index) => {
    if (index === activeIndex) return 'translateY(0) scale(1)';
    if (index < activeIndex) return 'translateY(-60px) scale(0.96)';
    return 'translateY(60px) scale(0.96)';
  };

  // ========== LAYOUT MOBILE NATIVO (SCROLL CONTÍNUO) ==========
  // O efeito "Snap" (imã) é incompatível com seções maiores que a tela (como o FAQ).
  // Quando ativado, ele "briga" com o usuário, forçando paradas bruscas e dificultando a leitura.
  // A solução padrão-ouro do mercado para mobile web é o scroll livre e fluido.
  if (isMobile) {
    return (
      <div 
        id="mobile-snap-wrapper"
        onScroll={(e) => {
          const wrapper = e.target;
          window.dispatchEvent(new CustomEvent('mobileScroll', { detail: { scrollY: wrapper.scrollTop } }));

          // Descobre qual seção está no meio da tela e avisa (ex.: botão flutuante do WhatsApp)
          const middle = wrapper.scrollTop + wrapper.clientHeight / 2;
          let current = 0;
          for (let i = 0; i < sections.length; i++) {
            const el = document.getElementById(`mobile-section-${i}`);
            if (el && el.offsetTop <= middle) current = i;
          }
          if (current !== mobileIndexRef.current) {
            mobileIndexRef.current = current;
            window.dispatchEvent(new CustomEvent('sectionChange', { detail: { index: current } }));
          }
        }}
        style={{ 
          width: '100%', 
          height: '100dvh',
          overflowY: 'auto',
          overflowX: 'hidden',
          scrollBehavior: 'smooth'
        }}
      >
        {sections.map((child, index) => (
          <div key={index} id={`mobile-section-${index}`} style={{ 
            minHeight: '100dvh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative' 
          }}>
            {child}
          </div>
        ))}
      </div>
    );
  }
  // ==========================================

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      {/* Sections */}
      {sections.map((child, index) => (
        <div
          key={index}
          data-section={index}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: index === activeIndex ? 1 : 0,
            transform: getTransformForIndex(index),
            transition: `all ${transitionDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
            pointerEvents: index === activeIndex ? 'auto' : 'none',
            zIndex: index === activeIndex ? 10 : 1,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            data-inner-scroll
            style={{
              width: '100%',
              height: '100%',
              overflowY: 'auto',
              overflowX: 'hidden',
            }}
          >
            {child}
          </div>
        </div>
      ))}

      {/* Dot Navigation */}
      <div style={{
        position: 'fixed',
        right: '24px',
        top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        zIndex: 500,
      }}>
        {sections.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSection(idx)}
            title={sectionNames[idx] || `Seção ${idx + 1}`}
            style={{
              width: idx === activeIndex ? '12px' : '8px',
              height: idx === activeIndex ? '12px' : '8px',
              borderRadius: '50%',
              border: 'none',
              background: idx === activeIndex
                ? 'var(--color-bronze)'
                : 'rgba(255,255,255,0.25)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              padding: 0,
              boxShadow: idx === activeIndex
                ? '0 0 10px rgba(197, 160, 89, 0.4)'
                : 'none',
            }}
            onMouseOver={(e) => {
              if (idx !== activeIndex) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.5)';
                e.currentTarget.style.transform = 'scale(1.3)';
              }
            }}
            onMouseOut={(e) => {
              if (idx !== activeIndex) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.25)';
                e.currentTarget.style.transform = 'scale(1)';
              }
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default FullPageScroll;
