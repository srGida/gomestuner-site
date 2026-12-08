# Gomes Tuner — Site institucional

Site desenvolvido sob medida para a **Gomes Tuner**, empresa de afinação, regulagem e restauração de pianos no Rio de Janeiro. É uma landing page em React com navegação por telas inteiras e diagnóstico guiado do piano. O contato acontece direto pelo WhatsApp.

🌐 **Site no ar:** [gomestuner.com](https://gomestuner.com)

![Seção "Quem eu sou"](docs/inicio.jpg)

---

## Destaques

- **Navegação em tela cheia no computador:** a roda do mouse, o teclado, o toque e os pontos laterais passam de uma seção para a outra, com transição de fade e deslize. No celular, a rolagem é livre e contínua, mais confortável para ler.
- **Diagnóstico guiado** (`/diagnostico`): questionário em 4 etapas que recomenda os serviços conforme os sintomas e o objetivo. O resumo vai para o WhatsApp, com uma saudação que muda conforme a hora do dia.
- **WhatsApp por contexto:** a mensagem pronta muda conforme a seção que o visitante está vendo e conforme o serviço escolhido.
- **Galeria em carrossel:** passagem automática, visualização ampliada e pausa enquanto uma foto está aberta.
- **Painel de serviços:** passa de um serviço para o outro com as setas ou arrastando com o dedo.
- **SEO local:** metatags e Open Graph, sitemap e robots, e dados estruturados Schema.org (`LocalBusiness` e `FAQPage`) gerados pelo próprio código.
- **Música ambiente:** começa com aumento gradual do volume. Baixa sozinha quando o menu abre e para na hora ao tocar no botão de mudo.
- **Sem custo de servidor:** site 100% estático, hospedado no Netlify com CDN e HTTPS.

| Serviços | Galeria |
|---|---|
| ![Serviços](docs/servicos.jpg) | ![Galeria](docs/portfolio.jpg) |

| Diagnóstico | Celular |
|---|---|
| ![Diagnóstico](docs/diagnostico.jpg) | <img src="docs/celular.jpg" alt="Versão para celular" width="260"> |

---

## Tecnologia

| | |
|---|---|
| Base | React 19 · Vite 8 |
| Rotas | React Router 7 |
| SEO | react-helmet-async · Schema.org (JSON-LD) |
| Estilo | CSS puro + estilos inline, sem framework de UI |
| Hospedagem | Netlify (`_redirects` para as rotas do site) |
| Métricas | Google Analytics 4 |

## Estrutura

```text
src/
├── components/     # Seções da página (Hero, ServicesGrid, GallerySection, QASection…)
│                   # e peças fixas (Header, MobileMenu, FloatingWhatsApp, BackgroundAudio)
├── hooks/          # useIntersectionObserver (animações ao rolar) e useTransparentLogo
├── pages/          # HomePage (telas inteiras) e DiagnosticPage
└── utils/theme.js  # Cores, fontes e efeitos
```

## Como rodar

```bash
npm install
npm run dev       # ambiente de desenvolvimento
npm run build     # gera o site final em dist/
npm run preview   # abre o site gerado
```

> **Arquivos não incluídos:** este repositório não traz o vídeo de fundo nem a música do site original, por direitos autorais de terceiros. Sem esses arquivos, o site roda normalmente: a tela inicial mostra a imagem estática no lugar do vídeo, e o botão de música fica sem som.

---

## Créditos

- **Projeto e desenvolvimento:** [srGida](https://github.com/srGida)
- **Cliente:** Gomes Tuner — Lucas Gomes, técnico afinador de pianos

Fotos, textos, nome e marca **Gomes Tuner** pertencem ao cliente. Foram usados aqui com autorização, apenas para demonstrar o projeto. O código é publicado para fins de portfólio. **Todos os direitos reservados**: copiar ou reutilizar o código, as imagens ou a identidade visual exige autorização.
