import React, { useState } from 'react';

const CaudaIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 3h14v2c0 4-4 7-9 7-2 0-5 2-5 5v4" />
    <rect x="3" y="17" width="18" height="4" rx="1" />
    <path d="M7 17v4" />
    <path d="M11 17v4" />
    <path d="M15 17v4" />
    <path d="M19 17v4" />
    <path d="M5 3v14" />
  </svg>
);

const VerticalIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M4 14h16" />
    <path d="M4 18h16" />
    <path d="M8 14v4" />
    <path d="M12 14v4" />
    <path d="M16 14v4" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const ClockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const AlertTriangleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const HelpCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const MusicIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18V5l12-2v13"></path>
    <circle cx="6" cy="18" r="3"></circle>
    <circle cx="18" cy="16" r="3"></circle>
  </svg>
);

const LockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const GearIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
  </svg>
);

const BugIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="6" width="8" height="14" rx="4"></rect>
    <path d="M12 2v4"></path>
    <path d="M16 6h4"></path>
    <path d="M4 6h4"></path>
    <path d="M16 13h4"></path>
    <path d="M4 13h4"></path>
    <path d="M16 20h4"></path>
    <path d="M4 20h4"></path>
  </svg>
);

const ScissorsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="6" r="3"></circle>
    <circle cx="6" cy="18" r="3"></circle>
    <line x1="20" y1="4" x2="8.12" y2="15.88"></line>
    <line x1="14.47" y1="14.48" x2="20" y2="20"></line>
    <line x1="8.12" y1="8.12" x2="12" y2="12"></line>
  </svg>
);

const ThumbsUpIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
  </svg>
);

const RefreshIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"></polyline>
    <polyline points="1 20 1 14 7 14"></polyline>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
  </svg>
);

const MicIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
    <line x1="12" y1="19" x2="12" y2="23"></line>
    <line x1="8" y1="23" x2="16" y2="23"></line>
  </svg>
);

const CartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"></circle>
    <circle cx="20" cy="21" r="1"></circle>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
  </svg>
);

const WrenchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
  </svg>
);

const MessageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const STEPS = [
  {
    id: 'piano_type',
    question: 'Que tipo de piano você tem?',
    subtitle: 'Isso nos ajuda a entender melhor o seu instrumento.',
    icon: '🎹',
    type: 'single',
    options: [
      { label: 'Piano de Cauda', value: 'Cauda', icon: <CaudaIcon /> },
      { label: 'Piano Vertical', value: 'Vertical', icon: <VerticalIcon /> },
    ]
  },
  {
    id: 'last_tuning',
    question: 'Quando foi a última afinação?',
    subtitle: 'A frequência de afinação impacta diretamente a saúde do instrumento.',
    icon: '🔧',
    type: 'single',
    options: [
      { label: 'Menos de 6 meses', value: 'Menos de 6 meses', icon: <CheckCircleIcon /> },
      { label: 'Entre 6 meses e 1 ano', value: '6 meses a 1 ano', icon: <ClockIcon /> },
      { label: 'Mais de 1 ano', value: 'Mais de 1 ano', icon: <AlertTriangleIcon /> },
      { label: 'Nunca afinei / Não sei', value: 'Nunca/Não sei', icon: <HelpCircleIcon /> },
    ]
  },
  {
    id: 'symptoms',
    question: 'Você percebe algum desses sintomas?',
    subtitle: 'Selecione todos que se aplicam ao seu piano.',
    icon: '🩺',
    type: 'multi',
    options: [
      { label: 'Som desafinado ou "estranho"', value: 'Som desafinado', icon: <MusicIcon /> },
      { label: 'Teclas pesadas ou travando', value: 'Teclas pesadas/travando', icon: <LockIcon /> },
      { label: 'Barulhos mecânicos ao tocar', value: 'Barulhos mecânicos', icon: <GearIcon /> },
      { label: 'Sinais de insetos ou pragas', value: 'Insetos/pragas', icon: <BugIcon /> },
      { label: 'Cordas arrebentadas ou oxidadas', value: 'Cordas danificadas', icon: <ScissorsIcon /> },
      { label: 'Nenhum sintoma aparente', value: 'Nenhum', icon: <ThumbsUpIcon /> },
    ]
  },
  {
    id: 'goal',
    question: 'Qual o seu objetivo principal?',
    subtitle: 'Entender sua necessidade nos permite recomendar o serviço ideal.',
    icon: '🎯',
    type: 'single',
    options: [
      { label: 'Manutenção de rotina', value: 'Manutenção de rotina', icon: <RefreshIcon /> },
      { label: 'Preparação para evento ou recital', value: 'Evento/recital', icon: <MicIcon /> },
      { label: 'Avaliar piano antes de comprar', value: 'Avaliação para compra', icon: <CartIcon /> },
      { label: 'Restaurar piano antigo ou herdado', value: 'Restauração', icon: <WrenchIcon /> },
      { label: 'Outro / Quero orientação', value: 'Outro', icon: <MessageIcon /> },
    ]
  },
];

// Recommendation logic
function getRecommendation(answers) {
  const services = [];
  const safeSymptoms = answers?.symptoms || [];
  const lastTuning = String(answers?.last_tuning || "");
  const goal = String(answers?.goal || "");

  // Always recommend tuning if overdue
  if (['Mais de 1 ano', 'Nunca/Não sei', '6 meses a 1 ano'].includes(lastTuning)) {
    services.push('Afinação');
  }

  // Symptom-based
  if (safeSymptoms.includes('Som desafinado') && !services.includes('Afinação')) {
    services.push('Afinação');
  }
  if (safeSymptoms.includes('Teclas pesadas/travando')) {
    services.push('Regulagem Mecânica');
  }
  if (safeSymptoms.includes('Barulhos mecânicos')) {
    services.push('Consertos Gerais');
  }
  if (safeSymptoms.includes('Insetos/pragas')) {
    services.push('Dedetização Técnica');
  }
  if (safeSymptoms.includes('Cordas danificadas')) {
    services.push('Troca de Cordas');
  }

  // Goal-based
  if (goal === 'Avaliação para compra') {
    services.push('Avaliação Técnica');
  }
  if (goal === 'Restauração') {
    services.push('Restauração');
  }

  // Default if nothing specific
  if (services.length === 0) {
    if (safeSymptoms.includes('Nenhum') || safeSymptoms.length === 0) {
      services.push('Afinação', 'Limpeza Interna');
    } else {
      services.push('Avaliação Técnica');
    }
  }

  // Remove duplicates
  return [...new Set(services)];
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Bom dia, Lucas!';
  if (hour >= 12 && hour < 18) return 'Boa tarde, Lucas!';
  return 'Boa noite, Lucas!';
}

function buildWhatsAppMessage(answers, recommendation) {
  const safeSymptoms = answers?.symptoms || [];
  const symptomsText = safeSymptoms.length > 0
    ? safeSymptoms.join(', ')
    : 'Nenhum informado';

  const greeting = getGreeting();
  const text = `${greeting} Fiz o diagnóstico no site e aqui está o resultado:
🎹 Piano: ${String(answers?.piano_type || 'Não informado')}
⏰ Última afinação: ${String(answers?.last_tuning || 'Não informado')}
⚠️ Sintomas: ${symptomsText}
🎯 Objetivo: ${String(answers?.goal || 'Não informado')}
📋 Recomendação: ${(recommendation || []).join(' + ')}

Gostaria de agendar!`;

  return `https://wa.me/5521998841406?text=${encodeURIComponent(text)}`;
}

const DiagnosticForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [animating, setAnimating] = useState(false);

  const totalSteps = STEPS.length;
  const progress = ((currentStep) / totalSteps) * 100;

  const handleSelect = (stepId, value, isMulti) => {
    if (isMulti) {
      setAnswers(prev => {
        const current = prev[stepId] || [];
        // If "Nenhum" is selected, clear others
        if (value === 'Nenhum') {
          return { ...prev, [stepId]: ['Nenhum'] };
        }
        // If selecting something else, remove "Nenhum"
        const filtered = current.filter(v => v !== 'Nenhum');
        if (filtered.includes(value)) {
          return { ...prev, [stepId]: filtered.filter(v => v !== value) };
        }
        return { ...prev, [stepId]: [...filtered, value] };
      });
    } else {
      setAnswers(prev => ({ ...prev, [stepId]: value }));
      // Auto-advance on single select after a brief delay
      setTimeout(() => goNext(), 400);
    }
  };

  const goNext = () => {
    setAnimating(true);
    setTimeout(() => {
      if (currentStep < totalSteps - 1) {
        setCurrentStep(prev => prev + 1);
      } else {
        setShowResult(true);
      }
      setAnimating(false);
    }, 300);
  };

  const goBack = () => {
    if (showResult) {
      setShowResult(false);
      return;
    }
    setAnimating(true);
    setTimeout(() => {
      setCurrentStep(prev => Math.max(0, prev - 1));
      setAnimating(false);
    }, 300);
  };

  const restart = () => {
    setAnimating(true);
    setTimeout(() => {
      setAnswers({});
      setCurrentStep(0);
      setShowResult(false);
      setAnimating(false);
    }, 300);
  };

  const recommendation = getRecommendation(answers);
  const whatsappUrl = buildWhatsAppMessage(answers, recommendation);

  const step = STEPS[currentStep];
  const isMulti = step?.type === 'multi';
  const currentAnswer = answers[step?.id];
  const hasAnswer = isMulti 
    ? (currentAnswer && currentAnswer.length > 0) 
    : !!currentAnswer;

  if (showResult) {
    return (
      <div style={styles.wrapper}>
        <div style={styles.container}>
          {/* Result */}
          <div className="animate-fade-in" style={styles.resultBox}>
            <div style={styles.resultIcon}>✅</div>
            <h2 style={styles.resultTitle}>Diagnóstico Completo!</h2>
            <p style={styles.resultSubtitle}>
              Com base nas suas respostas, identificamos o que seu piano precisa:
            </p>

            <div style={styles.recommendationGrid}>
              {recommendation.map((svc, idx) => (
                <div key={idx} style={styles.recommendationCard}>
                  <span style={styles.recommendationBadge}>{idx + 1}</span>
                  <span style={styles.recommendationText}>{svc}</span>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div style={styles.summaryBox}>
              <h4 style={styles.summaryTitle}>Resumo do Diagnóstico</h4>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>🎹 Piano:</span>
                <span style={styles.summaryValue}>{answers.piano_type}</span>
              </div>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>⏰ Última afinação:</span>
                <span style={styles.summaryValue}>{answers.last_tuning}</span>
              </div>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>⚠️ Sintomas:</span>
                <span style={styles.summaryValue}>
                  {answers.symptoms?.join(', ') || 'Nenhum'}
                </span>
              </div>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>🎯 Objetivo:</span>
                <span style={styles.summaryValue}>{answers.goal}</span>
              </div>
            </div>

            {/* CTA */}
            <a href={whatsappUrl} target="_blank" rel="noreferrer" style={{ width: '100%' }}>
              <button className="btn-primary" style={styles.ctaButton}>
                📱 Enviar para WhatsApp e Agendar
              </button>
            </a>

            <button onClick={restart} style={styles.restartButton}>
              ↺ Refazer diagnóstico
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        {/* Progress Bar */}
        <div style={styles.progressWrapper}>
          <div style={styles.progressTrack}>
            <div style={{ ...styles.progressFill, width: `${progress}%` }}></div>
          </div>
          <span style={styles.progressText}>
            Etapa {currentStep + 1} de {totalSteps}
          </span>
        </div>

        {/* Question */}
        <div 
          className={animating ? '' : 'animate-fade-in'} 
          style={{ 
            ...styles.questionBlock,
            opacity: animating ? 0 : 1,
            transform: animating ? 'translateY(20px)' : 'translateY(0)',
            transition: 'all 0.3s ease'
          }}
        >
          <div style={styles.questionIcon}>{step.icon}</div>
          <h2 style={styles.questionTitle}>{step.question}</h2>
          <p style={styles.questionSubtitle}>{step.subtitle}</p>

          {isMulti && (
            <div style={{
              fontSize: '0.9rem',
              color: 'var(--color-bronze)',
              marginTop: '12px',
              fontWeight: '600',
              opacity: 0.9,
              letterSpacing: '0.5px'
            }}>
              {(() => {
                const count = (currentAnswer || []).filter(v => v !== 'Nenhum').length;
                const hasNenhum = (currentAnswer || []).includes('Nenhum');
                if (hasNenhum) {
                  return 'Selecionado: Nenhum sintoma aparente';
                }
                return `Selecione 1 (uma) ou mais opções (Selecionado: ${count})`;
              })()}
            </div>
          )}

          {/* Options */}
          <div style={styles.optionsGrid}>
            {step.options.map((opt, idx) => {
              const isSelected = isMulti
                ? (currentAnswer || []).includes(opt.value)
                : currentAnswer === opt.value;

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(step.id, opt.value, isMulti)}
                  style={{
                    ...styles.optionButton,
                    borderColor: isSelected ? 'var(--color-bronze)' : 'rgba(255,255,255,0.08)',
                    background: isSelected ? 'rgba(197, 160, 89, 0.12)' : 'rgba(30, 30, 30, 0.6)',
                    transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                  }}
                  onMouseOver={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = 'rgba(197, 160, 89, 0.4)';
                      e.currentTarget.style.background = 'rgba(197, 160, 89, 0.06)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                      e.currentTarget.style.background = 'rgba(30, 30, 30, 0.6)';
                    }
                  }}
                >
                  <span style={styles.optionIcon}>{opt.icon}</span>
                  <span style={{
                    ...styles.optionLabel,
                    color: isSelected ? 'var(--color-bronze)' : 'var(--color-ivory)',
                  }}>
                    {opt.label}
                  </span>
                  {isSelected && <span style={styles.checkmark}>✓</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div style={styles.navRow}>
          {currentStep > 0 && (
            <button onClick={goBack} style={styles.backButton}>
              ← Voltar
            </button>
          )}
          <div style={{ flex: 1 }}></div>
          {isMulti && hasAnswer && (
            <button onClick={goNext} className="btn-primary" style={styles.nextButton}>
              Continuar →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: '100vh',
    paddingTop: '120px',
    paddingBottom: '80px',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'center',
    background: 'linear-gradient(180deg, var(--color-ebony) 0%, #0a0a0a 100%)',
  },
  container: {
    width: '100%',
    maxWidth: '700px',
    padding: '0 20px',
  },
  // Progress
  progressWrapper: {
    marginBottom: '40px',
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  progressTrack: {
    flex: 1,
    height: '4px',
    borderRadius: '4px',
    background: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, var(--color-bronze), var(--color-bronze-light))',
    borderRadius: '4px',
    transition: 'width 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  },
  progressText: {
    fontSize: '0.8rem',
    color: 'var(--color-ivory)',
    opacity: 0.5,
    whiteSpace: 'nowrap',
    fontWeight: '500',
  },
  // Question
  questionBlock: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  questionIcon: {
    fontSize: '3rem',
    marginBottom: '20px',
  },
  questionTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
    color: 'var(--color-ivory)',
    marginBottom: '10px',
    lineHeight: '1.3',
  },
  questionSubtitle: {
    color: 'var(--color-ivory)',
    opacity: 0.6,
    fontSize: '1rem',
    maxWidth: '500px',
    margin: '0 auto',
  },
  // Options
  optionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '12px',
    marginTop: '35px',
  },
  optionButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '18px 22px',
    borderRadius: '12px',
    border: '1.5px solid rgba(255,255,255,0.08)',
    cursor: 'pointer',
    transition: 'all 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    textAlign: 'left',
    fontFamily: 'var(--font-sans)',
    position: 'relative',
  },
  optionIcon: {
    fontSize: '1.4rem',
    flexShrink: 0,
  },
  optionLabel: {
    fontSize: '0.95rem',
    fontWeight: '500',
    flex: 1,
    transition: 'color 0.2s ease',
  },
  checkmark: {
    color: 'var(--color-bronze)',
    fontSize: '1.1rem',
    fontWeight: '700',
    flexShrink: 0,
  },
  // Navigation
  navRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  backButton: {
    color: 'var(--color-ivory)',
    opacity: 0.6,
    fontSize: '0.9rem',
    fontWeight: '500',
    padding: '10px 20px',
    cursor: 'pointer',
    border: 'none',
    background: 'none',
    fontFamily: 'var(--font-sans)',
    transition: 'opacity 0.2s',
  },
  nextButton: {
    padding: '14px 32px',
    fontSize: '0.95rem',
  },
  // Result
  resultBox: {
    textAlign: 'center',
  },
  resultIcon: {
    fontSize: '4rem',
    marginBottom: '20px',
  },
  resultTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '2.2rem',
    color: 'var(--color-ivory)',
    marginBottom: '10px',
  },
  resultSubtitle: {
    color: 'var(--color-ivory)',
    opacity: 0.7,
    fontSize: '1.05rem',
    marginBottom: '30px',
  },
  recommendationGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '35px',
  },
  recommendationCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '14px 22px',
    background: 'rgba(197, 160, 89, 0.1)',
    border: '1.5px solid var(--color-bronze)',
    borderRadius: '10px',
  },
  recommendationBadge: {
    background: 'var(--color-bronze)',
    color: 'var(--color-ebony)',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.75rem',
    fontWeight: '700',
    flexShrink: 0,
  },
  recommendationText: {
    color: 'var(--color-bronze-light)',
    fontSize: '1rem',
    fontWeight: '600',
  },
  // Summary
  summaryBox: {
    background: 'rgba(30, 30, 30, 0.7)',
    border: '1px solid rgba(255,255,255,0.05)',
    borderRadius: '12px',
    padding: '25px',
    marginBottom: '30px',
    textAlign: 'left',
  },
  summaryTitle: {
    color: 'var(--color-bronze)',
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '15px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '8px 0',
    borderBottom: '1px solid rgba(255,255,255,0.03)',
    gap: '15px',
  },
  summaryLabel: {
    color: 'var(--color-ivory)',
    opacity: 0.6,
    fontSize: '0.9rem',
    flexShrink: 0,
  },
  summaryValue: {
    color: 'var(--color-ivory)',
    fontSize: '0.9rem',
    fontWeight: '500',
    textAlign: 'right',
  },
  // CTA
  ctaButton: {
    width: '100%',
    padding: '18px',
    fontSize: '1.1rem',
    background: '#25D366',
    color: '#ffffff',
    fontWeight: '700',
    borderRadius: '10px',
    letterSpacing: '0.5px',
  },
  restartButton: {
    marginTop: '15px',
    color: 'var(--color-ivory)',
    opacity: 0.5,
    fontSize: '0.85rem',
    fontWeight: '500',
    padding: '8px 16px',
    cursor: 'pointer',
    border: 'none',
    background: 'none',
    fontFamily: 'var(--font-sans)',
    transition: 'opacity 0.2s',
  },
};

export default DiagnosticForm;
