import React, { useState, useEffect } from 'react';
import { theme } from '../utils/theme';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const testimonials = [
  {
    id: 1,
    name: 'Dona Margareth',
    profile: 'Proprietária de piano de família',
    text: '"O piano da família ficou parado por mais de dez anos e eu já achava que não teria conserto. O atendimento foi muito transparente desde o primeiro contato e o resultado superou as expectativas. O som voltou a ter a clareza e afinação de antes."'
  },
  {
    id: 2,
    name: 'Ricardo Mendes',
    profile: 'Diretor de escola de música',
    text: '"Temos três pianos na nossa escola e a manutenção precisa estar sempre em dia. O que mais valorizo no serviço prestado é a pontualidade e o rigor técnico. É um profissional competente que entende as exigências de quem trabalha com música."'
  },
  {
    id: 3,
    name: 'Juliana e André',
    profile: 'Avaliação técnica pré-compra',
    text: '"Contratamos a avaliação técnica antes de fechar a compra de um piano usado. Foi a melhor decisão. O laudo foi detalhado e nos poupou de investir em um instrumento que exigiria uma reforma estrutural cara logo de início."'
  },
  {
    id: 4,
    name: 'Paulo Sérgio',
    profile: 'Músico profissional',
    text: '"A afinação de um piano para apresentações exige um nível de precisão que não aceita margem de erro. O serviço foi excelente, executado no prazo combinado, e o instrumento respondeu com estabilidade durante todo o evento."'
  },
  {
    id: 5,
    name: 'Carolina Bastos',
    profile: 'Manutenção periódica e regulagem',
    text: '"Solicitamos uma revisão porque o mecanismo estava muito pesado e limitando o estudo diário em casa. Além da afinação, foi feita a regulagem completa do teclado. A diferença na resposta tátil e acústica das teclas foi imediata."'
  }
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.2 });

  // Auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  // Variáveis para detectar o gesto de arrastar (swipe) no mobile
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEndEvent = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    
    if (distance > minSwipeDistance) {
      // Arrastou para a esquerda (próximo)
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    } else if (distance < -minSwipeDistance) {
      // Arrastou para a direita (anterior)
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section ref={ref} style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '80px 20px 60px',
      maxWidth: '1000px',
      margin: '0 auto',
      opacity: isIntersecting ? 1 : 0,
      transform: isIntersecting ? 'translateY(0)' : 'translateY(40px)',
      transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    }} id="depoimentos">
      
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h2 style={{ fontSize: '2.4rem', marginBottom: '10px' }}>
          O que dizem os <span style={{ color: theme.colors.bronze }}>Clientes</span>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          Histórias reais de pianos que voltaram à vida.
        </p>
      </div>

      <div 
        style={{
          position: 'relative',
          width: '100%',
          height: '350px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '1000px'
        }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEndEvent}
      >
        {/* Seta Esquerda */}
        <button 
          onClick={handlePrev}
          style={{
            position: 'absolute',
            left: '0px', // Na ponta esquerda da tela
            zIndex: 20,
            color: 'var(--color-bronze)',
            fontSize: '2.5rem',
            opacity: 0.8,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '10px'
          }}
          className="desktop-only" // Opcional, ou deixa para mobile também se quiser
        >
          ‹
        </button>

        {testimonials.map((item, index) => {
          // Calcula a distância do item atual para o centro
          let offset = index - currentIndex;
          // Se for o último e estamos no primeiro, traz pro lado esquerdo para loop suave (opcional, aqui faremos simples)
          if (offset < -2) offset += testimonials.length;
          if (offset > 2) offset -= testimonials.length;

          const isActive = offset === 0;
          const isVisible = Math.abs(offset) <= 1;

          return (
            <div 
              key={item.id}
              style={{
                position: 'absolute',
                width: '100%',
                maxWidth: '600px',
                background: isActive ? theme.colors.ebonyLight : theme.effects.glassBackground,
                border: theme.effects.glassBorder,
                borderRadius: '16px',
                padding: '40px',
                textAlign: 'center',
                boxShadow: isActive ? '0 20px 40px rgba(0,0,0,0.8)' : 'none',
                opacity: isActive ? 1 : 0,
                transform: `translateX(${offset * 100}px) scale(${isActive ? 1 : 0.85}) translateZ(${isActive ? '0px' : '-100px'})`,
                transition: 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                pointerEvents: isActive ? 'auto' : 'none',
                zIndex: isActive ? 10 : 5
              }}
            >
              <div style={{ fontSize: '3rem', color: theme.colors.bronze, lineHeight: '0', marginBottom: '20px', fontFamily: theme.fonts.serif }}>
                "
              </div>
              <p style={{ 
                fontSize: '1.2rem', 
                fontStyle: 'italic', 
                marginBottom: '30px',
                lineHeight: '1.6',
                color: theme.colors.ivory
              }}>
                {item.text}
              </p>
              <div>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '1.1rem', color: theme.colors.bronze }}>
                  {item.name}
                </h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>
                  {item.profile}
                </p>
              </div>
            </div>
          );
        })}

        {/* Seta Direita */}
        <button 
          onClick={handleNext}
          style={{
            position: 'absolute',
            right: '0px',
            zIndex: 20,
            color: 'var(--color-bronze)',
            fontSize: '2.5rem',
            opacity: 0.8,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '10px'
          }}
          className="desktop-only"
        >
          ›
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '40px' }}>
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            style={{
              width: currentIndex === index ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: currentIndex === index ? theme.colors.bronze : 'rgba(255,255,255,0.2)',
              border: 'none',
              cursor: 'pointer',
              transition: theme.effects.transitionSmooth
            }}
            aria-label={`Ir para depoimento ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
