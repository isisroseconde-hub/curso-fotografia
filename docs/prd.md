# Landing Page — Curso de Fotografia
## Product Requirements Document (PRD)

---

## Goals and Background Context

### Goals

- Criar uma landing page de alta conversao para captura de leads interessados em um curso de fotografia
- Estabelecer presenca online profissional para o curso com identidade visual elegante
- Construir uma base de emails qualificados antes do lancamento oficial
- Validar interesse de mercado antes de investir na producao completa do curso

### Background Context

O projeto visa criar uma landing page single-page para um curso de fotografia online, servindo como primeiro ponto de contato com potenciais alunos. A estrategia e captura de leads (email) como etapa inicial, permitindo construir audiencia e validar demanda antes da venda direta. O mercado de cursos online de fotografia e competitivo, mas uma landing page bem executada com boa proposta de valor pode converter visitantes em leads qualificados de forma eficiente.

### KPIs e Metricas de Sucesso

| Metrica | Alvo (30 dias) |
|---------|---------------|
| Taxa de conversao (visitante -> lead) | >= 15% |
| Leads capturados | >= 200 |
| Bounce rate | < 50% |
| Lighthouse Score (Performance) | >= 90 |
| Lighthouse Score (SEO) | >= 90 |

### Out of Scope (MVP)

- Area de membros / login de alunos
- Integracao com gateway de pagamento (Stripe, Hotmart, etc.)
- Player de video embutido
- Blog ou secao de conteudo
- Chat ao vivo ou chatbot
- Integracao com redes sociais (posting)
- Multi-idioma / internacionalizacao
- A/B testing automatizado

### Criterios para Avancar Alem do MVP

- >= 200 leads capturados em 30 dias
- Taxa de conversao >= 15%
- Feedback qualitativo positivo de pelo menos 10 leads
- Instrutor com conteudo do curso pronto para venda

### Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2026-03-09 | 0.1 | Initial PRD draft | Morgan (PM) |

---

## Requirements

### Functional

- **FR1:** A landing page deve exibir uma secao hero com titulo, subtitulo e botao de call-to-action (CTA) principal
- **FR2:** A landing page deve conter um formulario de captura de email com validacao de formato
- **FR3:** O formulario deve armazenar os emails coletados e exibir mensagem de confirmacao ao usuario
- **FR4:** A landing page deve exibir secao de conteudo programatico com os modulos do curso
- **FR5:** A landing page deve exibir secao "Sobre o Instrutor" com foto, bio e credenciais
- **FR6:** A landing page deve exibir secao de depoimentos/prova social (placeholder no MVP)
- **FR7:** A landing page deve conter secao de FAQ com perguntas expansiveis (accordion)
- **FR8:** A landing page deve ter navegacao suave (smooth scroll) entre secoes via menu fixo no topo
- **FR9:** A landing page deve exibir um segundo CTA no final da pagina reforcando a captura de email

### Non Functional

- **NFR1:** A pagina deve ter score Lighthouse >= 90 em Performance, Accessibility e SEO
- **NFR2:** A pagina deve ser totalmente responsiva (mobile-first), funcionando em dispositivos de 320px a 2560px
- **NFR3:** O tempo de carregamento inicial (LCP) deve ser inferior a 2.5 segundos
- **NFR4:** A pagina deve seguir padroes de acessibilidade WCAG 2.1 nivel AA
- **NFR5:** O deploy deve ser automatizado via Vercel com preview por branch
- **NFR6:** Imagens devem ser otimizadas automaticamente (WebP/AVIF com fallback)

---

## User Interface Design Goals

### Overall UX Vision

Uma experiencia imersiva e visualmente rica que transmita a arte da fotografia desde o primeiro scroll. O design deve evocar a sensacao de folhear um portfolio fotografico premium — espacos generosos, imagens impactantes e tipografia elegante. O visitante deve sentir que esta entrando no universo do instrutor.

### Key Interaction Paradigms

- **Single-page scroll:** Navegacao vertical continua com secoes bem delimitadas
- **Sticky header:** Menu fixo no topo com links ancora para cada secao
- **Smooth scroll:** Transicoes suaves entre secoes ao clicar no menu
- **Accordion FAQ:** Perguntas que expandem ao clicar, sem recarregar pagina
- **Micro-interacoes:** Fade-in sutil dos elementos ao entrar no viewport (scroll animations)

### Core Screens and Views

1. **Hero** — Imagem full-width + headline + CTA
2. **Problema/Dor** — Identificacao com o visitante
3. **Solucao/Curso** — Proposta de valor
4. **Modulos** — Grade de conteudo programatico
5. **Instrutor** — Foto + bio + credenciais
6. **Depoimentos** — Cards de prova social
7. **FAQ** — Accordion com perguntas frequentes
8. **CTA Final** — Formulario de captura de email

### Accessibility: WCAG AA

Conformidade com WCAG 2.1 nivel AA: contraste minimo 4.5:1 para texto, navegacao por teclado, alt text em todas as imagens, focus indicators visiveis, formulario com labels acessiveis e mensagens de erro claras.

### Branding

| Elemento | Definicao |
|----------|-----------|
| **Paleta primaria** | Preto (#0A0A0A), Cinza escuro (#1A1A1A), Branco (#FAFAFA) |
| **Cor accent** | Dourado (#C9A84C) para CTAs e destaques |
| **Tipografia titulos** | Playfair Display (serif — elegancia artistica) |
| **Tipografia corpo** | Inter (sans-serif — legibilidade) |
| **Estilo visual** | Dark theme, minimalista, fotografico, premium |

### Target Device and Platforms: Web Responsive

Mobile-first, otimizado para smartphones (320px+), tablets e desktops ate 2560px.

---

## Technical Assumptions

### Repository Structure: Monorepo

```
/
├── src/
│   ├── app/          # Next.js App Router
│   ├── components/   # Componentes React
│   ├── lib/          # Utilitarios e helpers
│   └── styles/       # Configuracao Tailwind
├── public/           # Assets estaticos (imagens, fontes)
├── docs/             # PRD, stories, arquitetura
└── tests/            # Testes
```

### Service Architecture

**Monolito estatico (SSG)** — Next.js com Static Site Generation. A landing page sera pre-renderizada em build time, sem necessidade de servidor. O unico endpoint dinamico sera a API route para captura de emails.

| Componente | Tecnologia | Justificativa |
|-----------|------------|---------------|
| **Framework** | Next.js 14+ (App Router) | SSG nativo, SEO excelente, deploy Vercel zero-config |
| **Styling** | Tailwind CSS 3+ | Utility-first, responsivo rapido, dark theme facil |
| **Animacoes** | Framer Motion | Scroll animations e micro-interacoes com boa DX |
| **Formulario** | React Hook Form + Zod | Validacao leve, tipada, sem dependencia pesada |
| **Email storage** | Resend API (free tier) | Armazenamento + envio de confirmacao, 100 emails/dia gratis |
| **Hospedagem** | Vercel (free tier) | Deploy automatico, preview por branch, SSL, CDN global |
| **Analytics** | Vercel Analytics | Integrado, sem config, sem impacto em performance |
| **Fontes** | Google Fonts (next/font) | Playfair Display + Inter, otimizadas automaticamente |

### Testing Requirements

| Tipo | Ferramenta | Escopo |
|------|-----------|--------|
| **Unit** | Vitest | Componentes, validacao de formulario, utils |
| **Integration** | Testing Library | Formulario de captura end-to-end, navegacao |
| **Lint** | ESLint + Prettier | Consistencia de codigo |
| **Type check** | TypeScript strict | Tipagem completa |

### Additional Technical Assumptions

- TypeScript strict mode habilitado em todo o projeto
- Imagens otimizadas via `next/image` com formatos WebP/AVIF automaticos
- Variaveis de ambiente para API keys (Resend) via `.env.local`
- CI basico via Vercel (build + preview automatico por push)
- Sem banco de dados — emails armazenados via Resend ou exportados via API
- SEO via metadata API do Next.js (Open Graph, Twitter Cards, structured data)
- Conformidade LGPD: texto de consentimento no formulario de captura de email

---

## Epic List

### Epic 1: Fundacao & Landing Page Core
Estabelecer o projeto Next.js com infraestrutura de deploy e implementar todas as secoes visuais da landing page com design responsivo dark theme.

### Epic 2: Captura de Leads & Otimizacao
Implementar o sistema de captura de emails com Resend, SEO completo, analytics e otimizacoes de performance para garantir Lighthouse >= 90.

---

## Epic 1: Fundacao & Landing Page Core

**Goal:** Estabelecer o projeto Next.js com deploy automatizado na Vercel e implementar todas as secoes visuais da landing page com design responsivo dark theme, entregando uma pagina navegavel e visualmente completa.

### Story 1.1: Setup do Projeto e Deploy Inicial

**Como** desenvolvedor,
**Quero** um projeto Next.js configurado com Tailwind, TypeScript e deploy na Vercel,
**Para que** tenhamos a fundacao tecnica com deploy continuo desde o primeiro commit.

**Acceptance Criteria:**
1. Projeto Next.js 14+ (App Router) inicializado com TypeScript strict
2. Tailwind CSS configurado com paleta dark theme (preto, cinza escuro, dourado, branco)
3. Google Fonts configuradas via `next/font` (Playfair Display + Inter)
4. ESLint + Prettier configurados com regras do projeto
5. Vitest configurado com pelo menos 1 teste smoke passando
6. Deploy funcional na Vercel com preview automatico por branch
7. Estrutura de pastas conforme definido nas Technical Assumptions

### Story 1.2: Header com Navegacao Sticky

**Como** visitante,
**Quero** um menu fixo no topo da pagina com links para cada secao,
**Para que** eu possa navegar rapidamente para qualquer parte da landing page.

**Acceptance Criteria:**
1. Header fixo no topo com fundo semi-transparente e blur (glassmorphism)
2. Logo/nome do curso a esquerda
3. Links ancora para secoes: Curso, Modulos, Instrutor, FAQ
4. Botao CTA "Quero Participar" destacado em dourado a direita
5. Smooth scroll ao clicar nos links
6. Menu hamburger funcional em mobile (<768px)
7. Header esconde ao scrollar para baixo e reaparece ao scrollar para cima
8. Testes unitarios para componente Header

### Story 1.3: Secao Hero

**Como** visitante,
**Quero** ver uma secao de impacto visual ao acessar a pagina,
**Para que** eu entenda imediatamente do que se trata e me sinta atraido a continuar.

**Acceptance Criteria:**
1. Secao full-viewport com imagem de fundo otimizada via `next/image`
2. Headline principal em Playfair Display (H1) com texto impactante
3. Subtitulo em Inter descrevendo a proposta de valor do curso
4. Botao CTA primario em dourado ("Quero Participar") com scroll para formulario
5. Overlay gradiente escuro sobre a imagem para garantir contraste de texto
6. Responsivo: texto e CTA ajustam para mobile sem perder legibilidade
7. Animacao de fade-in sutil no carregamento (Framer Motion)

### Story 1.4: Secoes Problema e Solucao

**Como** visitante,
**Quero** me identificar com os desafios da fotografia e entender como o curso resolve isso,
**Para que** eu perceba que esse curso e relevante para mim.

**Acceptance Criteria:**
1. Secao "Problema" com 3-4 pain points em cards ou icones (ex: "Fotos nao ficam como voce imagina?")
2. Secao "Solucao" com 3-4 beneficios do curso em formato visual
3. Transicao visual clara entre problema (tom mais escuro) e solucao (tom com accent dourado)
4. Fade-in dos elementos ao entrar no viewport via scroll animation
5. Responsivo: cards empilham em coluna no mobile
6. Textos placeholder editaveis para o instrutor substituir depois

### Story 1.5: Secao Modulos do Curso

**Como** visitante,
**Quero** ver o conteudo programatico organizado por modulos,
**Para que** eu saiba exatamente o que vou aprender.

**Acceptance Criteria:**
1. Grid de modulos com icone/numero, titulo e descricao curta
2. Minimo de 4 modulos placeholder (ex: "Fundamentos da Luz", "Composicao", "Edicao", "Portfolio")
3. Layout em grid 2 colunas (desktop) e 1 coluna (mobile)
4. Visual consistente com dark theme e detalhes em dourado
5. Scroll animation nos cards ao entrar no viewport

### Story 1.6: Secao Instrutor e Depoimentos

**Como** visitante,
**Quero** conhecer o instrutor e ver provas sociais,
**Para que** eu tenha confianca na qualidade do curso.

**Acceptance Criteria:**
1. Secao Instrutor com foto circular, nome, bio e credenciais
2. Layout lado a lado (foto + texto) no desktop, empilhado no mobile
3. Secao Depoimentos com 3 cards placeholder (foto, nome, texto, avaliacao em estrelas)
4. Cards de depoimentos em layout horizontal scrollavel no mobile
5. Badge "Em breve" sutil nos depoimentos placeholder
6. Scroll animations nos elementos

### Story 1.7: Secao FAQ e Footer

**Como** visitante,
**Quero** encontrar respostas para duvidas comuns e informacoes de contato,
**Para que** eu possa tirar duvidas sem precisar entrar em contato.

**Acceptance Criteria:**
1. Accordion com minimo de 5 perguntas frequentes placeholder
2. Apenas uma pergunta aberta por vez (comportamento exclusivo)
3. Animacao suave ao abrir/fechar
4. Acessivel por teclado (Enter/Space para toggle, setas para navegar)
5. Footer com copyright, links de redes sociais (placeholder) e texto legal
6. Testes unitarios para componente FAQ accordion

---

## Epic 2: Captura de Leads & Otimizacao

**Goal:** Implementar o sistema completo de captura de emails com Resend, configurar SEO e metadata para busca organica, adicionar analytics e otimizar performance para atingir Lighthouse >= 90 em todas as metricas.

### Story 2.1: Formulario de Captura de Email

**Como** visitante,
**Quero** inserir meu email para receber novidades sobre o curso,
**Para que** eu seja notificado quando o curso estiver disponivel.

**Acceptance Criteria:**
1. Componente de formulario reutilizavel usado no Hero (CTA) e no final da pagina (CTA Final)
2. Campo de email com validacao client-side via React Hook Form + Zod
3. Feedback visual: estado de loading, sucesso e erro
4. Mensagem de sucesso personalizada ("Pronto! Voce esta na lista VIP")
5. Prevencao de submissao duplicada (disable botao durante request)
6. Responsivo e acessivel: labels, aria-attributes, focus states visiveis
7. Testes unitarios para validacao e estados do formulario

### Story 2.2: API Route e Integracao com Resend

**Como** dono do curso,
**Quero** que os emails capturados sejam armazenados e recebam um email de confirmacao,
**Para que** eu tenha uma lista de leads e o visitante saiba que foi registrado.

**Acceptance Criteria:**
1. API Route Next.js (`/api/subscribe`) que recebe email via POST
2. Validacao server-side do email com Zod (mesma schema do client)
3. Integracao com Resend API para armazenar contato e enviar email de boas-vindas
4. Rate limiting basico (maximo 5 requests por IP por minuto)
5. Tratamento de erros: email invalido (400), email duplicado (409), erro interno (500)
6. Variaveis de ambiente via `.env.local` (RESEND_API_KEY)
7. Testes unitarios para API route cobrindo happy path e cenarios de erro

### Story 2.3: SEO e Metadata

**Como** dono do curso,
**Quero** que a landing page apareca nos resultados de busca do Google,
**Para que** potenciais alunos encontrem o curso organicamente.

**Acceptance Criteria:**
1. Metadata via Next.js Metadata API: title, description, keywords
2. Open Graph tags para compartilhamento em redes sociais (imagem, titulo, descricao)
3. Twitter Card tags configuradas
4. JSON-LD structured data (tipo: Course + WebPage)
5. `robots.txt` e `sitemap.xml` gerados automaticamente
6. Tag canonical configurada
7. Favicon e apple-touch-icon configurados

### Story 2.4: Analytics e Performance

**Como** dono do curso,
**Quero** acompanhar metricas de visitacao e garantir carregamento rapido,
**Para que** eu tome decisoes baseadas em dados e nao perca visitantes por lentidao.

**Acceptance Criteria:**
1. Vercel Analytics integrado e funcional
2. Vercel Speed Insights habilitado para monitorar Core Web Vitals
3. Todas as imagens otimizadas via `next/image` com formatos WebP/AVIF
4. Fontes com `display: swap` e preload configurado
5. Score Lighthouse >= 90 em Performance, Accessibility, Best Practices e SEO
6. Bundle size otimizado: code splitting automatico, sem dependencias desnecessarias
7. Teste de performance documentado com screenshot do Lighthouse

---

## Checklist Results Report

### Executive Summary

- **Completude do PRD:** ~78%
- **Escopo MVP:** Just Right
- **Prontidao para arquitetura:** Nearly Ready

### Category Statuses

| Categoria | Status | Issues Criticos |
|-----------|--------|----------------|
| 1. Problem Definition & Context | PARTIAL | Sem pesquisa de usuario formal |
| 2. MVP Scope Definition | PASS | Out-of-scope adicionado |
| 3. User Experience Requirements | PASS | Fluxo bem definido |
| 4. Functional Requirements | PASS | FRs claros e testaveis |
| 5. Non-Functional Requirements | PASS | NFRs especificos e mensuraveis |
| 6. Epic & Story Structure | PASS | Sequencia logica, stories bem dimensionadas |
| 7. Technical Guidance | PASS | Stack definido com rationale |
| 8. Cross-Functional Requirements | PARTIAL | Dados e operacoes superficiais |
| 9. Clarity & Communication | PASS | Linguagem clara |

### Decisao Final

**READY FOR ARCHITECT** — O PRD esta completo e estruturado para prosseguir para a fase de arquitetura.

---

## Next Steps

### UX Expert Prompt

> @ux-design-expert — Revisar o PRD em `docs/prd.md` para a landing page do curso de fotografia. Criar wireframes de baixa fidelidade para as 8 secoes definidas, validar a hierarquia visual do dark theme (preto + dourado), e propor o sistema de design (componentes, espacamentos, breakpoints). Atencao especial ao formulario de captura e a experiencia mobile-first.

### Architect Prompt

> @architect — Revisar o PRD em `docs/prd.md` e criar o documento de arquitetura para a landing page Next.js 14+ (App Router, SSG). Definir estrutura de componentes, API route para captura de emails (Resend), estrategia de otimizacao de imagens, e configuracao de deploy na Vercel. Stack: Next.js, Tailwind CSS, Framer Motion, React Hook Form, Zod, Vitest.
