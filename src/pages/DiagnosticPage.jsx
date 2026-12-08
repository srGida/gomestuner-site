import React, { useEffect } from 'react';
import DiagnosticForm from '../components/DiagnosticForm';
import SEO from '../components/SEO';

const DiagnosticPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Diagnóstico Online de Pianos — Gomes Tuner" 
        description="Descubra se o seu piano precisa de afinação, reparo ou regulagem através do nosso diagnóstico rápido e online."
        url="/diagnostico"
      />
      <DiagnosticForm />
    </>
  );
};

export default DiagnosticPage;
