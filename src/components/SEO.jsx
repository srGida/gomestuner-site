import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, url, isHome }) => {
  const defaultTitle = 'Gomes Tuner — Especialista em Afinação de Pianos RJ';
  const defaultDesc = 'Afinação, regulagem e manutenção de pianos no Rio de Janeiro. Agende uma visita técnica com o técnico Lucas Gomes.';
  const siteUrl = 'https://gomestuner.com'; // Substituir pelo URL real

  const seo = {
    title: title || defaultTitle,
    description: description || defaultDesc,
    url: url ? `${siteUrl}${url}` : siteUrl,
  };

  const schemaOrgJSONLD = [
    {
      '@context': 'http://schema.org',
      '@type': 'LocalBusiness',
      name: 'Gomes Tuner',
      description: seo.description,
      url: seo.url,
      telephone: '+5521998841406',
      priceRange: '$$',
      image: `${siteUrl}/logo-gomes-tuner.jpeg`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Rio de Janeiro',
        addressRegion: 'RJ',
        addressCountry: 'BR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '-22.9068',
        longitude: '-43.1729'
      },
      areaServed: {
        '@type': 'City',
        name: 'Rio de Janeiro'
      },
      sameAs: [
        'https://wa.me/5521998841406'
      ],
      knowsAbout: [
        'Afinação de Pianos',
        'Regulagem de Pianos',
        'Conserto de Pianos',
        'Manutenção de Pianos'
      ]
    },
  ];

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{seo.title}</title>
      <meta name="title" content={seo.title} />
      <meta name="description" content={seo.description} />
      <meta name="keywords" content="afinar piano rj, afinador de piano rio de janeiro, conserto de piano, regulagem de piano, gomes tuner" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={isHome ? 'website' : 'article'} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={`${siteUrl}/logo-gomes-tuner.jpeg`} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={seo.url} />
      <meta property="twitter:title" content={seo.title} />
      <meta property="twitter:description" content={seo.description} />
      <meta property="twitter:image" content={`${siteUrl}/logo-gomes-tuner.jpeg`} />

      {/* Schema.org */}
      <script type="application/ld+json">
        {JSON.stringify(schemaOrgJSONLD)}
      </script>
    </Helmet>
  );
};

export default SEO;
