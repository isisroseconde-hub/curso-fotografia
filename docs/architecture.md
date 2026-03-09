# Landing Page — Curso de Fotografia
## Fullstack Architecture Document

---

## Introduction

### Starter Template

N/A — Greenfield project. Usaremos `create-next-app` com o template padrao do Next.js 14+ (App Router).

### Technical Summary

Esta landing page utiliza arquitetura Jamstack com SSG (Static Site Generation) via Next.js 14+. Toda a pagina e pre-renderizada em build time e servida via CDN global da Vercel. O unico componente server-side e uma API Route (`/api/subscribe`) para captura de emails via Resend. O frontend e construido com React Server Components + Client Components (para interatividade), estilizado com Tailwind CSS e animado com Framer Motion. A arquitetura e intencionalmente simples — sem banco de dados, sem autenticacao, sem microservicos.

### Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2026-03-09 | 0.1 | Initial architecture document | Aria (Architect) |

---

## High Level Architecture

### Platform and Infrastructure

- **Platform:** Vercel (free tier)
- **Key Services:** Vercel Edge Network (CDN), Vercel Serverless Functions, Vercel Analytics, Vercel Speed Insights
- **Deployment Region:** gru1 (Sao Paulo) para serverless, Edge Network global para static

### Repository Structure

- **Structure:** Single Next.js app (sem monorepo)
- **Monorepo Tool:** N/A
- **Package Organization:** Flat, tudo dentro de `src/`

### Architecture Diagram

```mermaid
graph TB
    User[Visitante] -->|HTTPS| CDN[Vercel Edge Network / CDN]
    CDN -->|Static HTML/CSS/JS| SSG[Next.js SSG Pages]
    CDN -->|/api/subscribe| SF[Serverless Function]
    SF -->|POST /emails| Resend[Resend API]
    Resend -->|Email de boas-vindas| User
    SSG -->|next/image| ImgOpt[Vercel Image Optimization]
    SSG -->|next/font| Fonts[Google Fonts CDN]
    CDN -->|Analytics| VA[Vercel Analytics]
```

### Architectural Patterns

- **Jamstack (SSG):** Paginas pre-renderizadas em build time, servidas via CDN — Performance maxima, zero custo de servidor
- **Component-Based UI:** Componentes React com TypeScript strict — Reutilizacao e tipagem
- **Server Components + Client Islands:** RSC por padrao, Client Components apenas onde ha interatividade — Menos JS no browser
- **API Route Pattern:** Serverless function unica para `/api/subscribe` — Escala automaticamente, custo zero
- **Validation Sharing:** Schema Zod compartilhado entre client e server — Single source of truth

---

## Tech Stack

| Category | Technology | Version | Purpose | Rationale |
|----------|-----------|---------|---------|-----------|
| Frontend Language | TypeScript | 5.3+ | Tipagem estatica | Previne bugs, autocompletion |
| Frontend Framework | Next.js | 14.2+ | App Router, SSG, API Routes | Framework unificado, Vercel-native |
| UI Styling | Tailwind CSS | 3.4+ | Utility-first CSS | Responsivo rapido, dark theme facil |
| Animations | Framer Motion | 11+ | Scroll animations | API declarativa, tree-shakeable |
| Form Handling | React Hook Form | 7.5+ | Validacao de formulario | Performante, minimal re-renders |
| Schema Validation | Zod | 3.22+ | Validacao client + server | Compartilhavel, TypeScript-first |
| Email Service | Resend | SDK 3+ | Captura de leads | API moderna, free tier 100/dia |
| Hosting/CDN | Vercel | — | Deploy, CDN, serverless | Zero config para Next.js |
| Analytics | Vercel Analytics | — | Metricas de visitacao | Integrado, sem impacto em performance |
| Performance | Vercel Speed Insights | — | Core Web Vitals | RUM monitoring |
| Unit Testing | Vitest | 1.6+ | Testes de componentes | Mais rapido que Jest |
| Component Testing | Testing Library | 14+ | Testes de integracao React | Testa comportamento do usuario |
| Linting | ESLint | 8+ | Qualidade de codigo | Padrao do ecossistema |
| Formatting | Prettier | 3+ | Formatacao consistente | Elimina debates de estilo |
| Fonts | Google Fonts (next/font) | — | Playfair Display + Inter | Otimizadas automaticamente |

---

## Data Models

### Lead

**Purpose:** Visitante que informou seu email para receber novidades do curso.

```typescript
// src/lib/types/index.ts

interface LeadInput {
  email: string;
  source: 'hero-cta' | 'footer-cta';
}

interface LeadResponse {
  success: boolean;
  message: string;
}
```

**Storage:** Resend Audiences (sem banco de dados).

---

## API Specification

### POST /api/subscribe

**Request:**
```json
{
  "email": "visitante@email.com",
  "source": "hero-cta"
}
```

**Responses:**

| Status | Body | Quando |
|--------|------|--------|
| 201 | `{ "success": true, "message": "Inscrito com sucesso!" }` | Email registrado |
| 400 | `{ "success": false, "message": "Email invalido" }` | Validacao falhou |
| 409 | `{ "success": false, "message": "Email ja cadastrado" }` | Duplicata |
| 429 | `{ "success": false, "message": "Muitas tentativas" }` | Rate limit (5/min/IP) |
| 500 | `{ "success": false, "message": "Erro interno" }` | Falha no Resend |

---

## Components

### Component List

| # | Component | Type | Responsibility |
|---|-----------|------|---------------|
| 1 | Layout Shell | Server | Wrapper global (Header + content + Footer) |
| 2 | Header | Client | Navegacao sticky, links ancora, CTA, menu mobile |
| 3 | HeroSection | Client | Impacto visual + primeiro CTA |
| 4 | ProblemSection | Server+Client | Pain points do publico |
| 5 | SolutionSection | Server+Client | Beneficios do curso |
| 6 | ModulesSection | Server+Client | Grid de modulos |
| 7 | InstructorSection | Server+Client | Bio e credenciais |
| 8 | TestimonialsSection | Client | Cards de depoimentos |
| 9 | FAQSection | Client | Accordion de perguntas |
| 10 | EmailForm | Client | Captura de email (reutilizavel) |
| 11 | ScrollAnimation | Client | Fade-in ao entrar no viewport |
| 12 | CTASection | Client | CTA final com EmailForm |
| 13 | Footer | Server | Copyright, links sociais |

### Component Diagram

```mermaid
graph TD
    Layout[Layout Shell - Server]
    Layout --> Header[Header - Client]
    Layout --> Main[Main Content]
    Layout --> Footer[Footer - Server]

    Main --> Hero[HeroSection]
    Main --> Problem[ProblemSection]
    Main --> Solution[SolutionSection]
    Main --> Modules[ModulesSection]
    Main --> Instructor[InstructorSection]
    Main --> Testimonials[TestimonialsSection]
    Main --> FAQ[FAQSection]
    Main --> CTA[CTASection]

    Hero --> EmailForm1[EmailForm source=hero]
    CTA --> EmailForm2[EmailForm source=footer]

    EmailForm1 --> API["/api/subscribe"]
    EmailForm2 --> API
    API --> Resend[Resend API]
```

---

## External APIs

### Resend API

- **Purpose:** Armazenar contatos e enviar email de boas-vindas
- **Base URL:** `https://api.resend.com`
- **Authentication:** API Key via header `Authorization: Bearer re_xxxxx`
- **Rate Limits:** Free tier: 100 emails/dia, 10 emails/segundo

**Key Endpoints:**
- `POST /contacts` — Adicionar email a audience
- `POST /emails` — Enviar email de boas-vindas

**Environment Variables:**
- `RESEND_API_KEY` — API Key (server-side only)
- `RESEND_AUDIENCE_ID` — ID da lista de contatos

---

## Core Workflows

### Captura de Lead (Happy Path)

```mermaid
sequenceDiagram
    participant V as Visitante
    participant LP as Landing Page
    participant API as /api/subscribe
    participant R as Resend API

    V->>LP: Preenche email + clica CTA
    LP->>LP: Validacao client-side (Zod)
    LP->>API: POST { email, source }
    API->>API: Validacao server-side (Zod)
    API->>API: Rate limit check
    API->>R: contacts.create()
    R-->>API: 200 OK
    API->>R: emails.send()
    R-->>API: 200 OK
    API-->>LP: 201 { success: true }
    LP->>V: "Voce esta na lista VIP!"
```

---

## Frontend Architecture

### Component Organization

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── not-found.tsx
│   ├── robots.ts
│   ├── sitemap.ts
│   └── api/subscribe/route.ts
├── components/
│   ├── layout/        # Header, Footer
│   ├── sections/      # HeroSection, ProblemSection, etc.
│   ├── ui/            # EmailForm, ScrollAnimation, Button, cards
│   └── icons/         # SVG icons
├── hooks/
│   └── useScrollSpy.ts
└── lib/
    ├── schemas/       # Zod schemas
    ├── types/         # TypeScript interfaces
    ├── constants/     # Textos placeholder
    └── utils/         # Rate limiter
```

### State Management

Sem state management global. Estado local apenas:

| Estado | Componente | Mecanismo |
|--------|-----------|-----------|
| Form (email, errors, loading) | EmailForm | React Hook Form |
| Accordion open/close | FAQSection | useState |
| Mobile menu | Header | useState |
| Active section | Header | useScrollSpy (IntersectionObserver) |

### Routing

```
/                → Landing page (SSG)
/api/subscribe   → API Route (serverless)
```

### Tailwind Design Tokens

```typescript
// tailwind.config.ts
colors: {
  brand: {
    black: '#0A0A0A',
    dark: '#1A1A1A',
    gold: '#C9A84C',
    white: '#FAFAFA',
  }
},
fontFamily: {
  playfair: ['var(--font-playfair)'],
  inter: ['var(--font-inter)'],
}
```

---

## Backend Architecture

### API Route Implementation

```typescript
// src/app/api/subscribe/route.ts
// Single file: validation → rate limit → Resend contact → Resend email → response
// ~40 lines of logic, no abstraction layers needed
```

### Rate Limiting

- 5 requests por IP por minuto
- Map in-memory (resets on cold start — acceptable for MVP)
- Resend free tier (100/day) as secondary safety net

### Database

Sem banco de dados. Resend Audiences como storage.

**Migration path:**
```
MVP: Resend Audiences
 → >500 leads: Supabase + Resend (envio)
 → >10k leads: Supabase + Resend + analytics
```

### Authentication

Sem autenticacao. Protecao via: rate limiting, input validation, CORS, server-side API key.

---

## Unified Project Structure

```
curso-fotografia/
├── public/
│   ├── images/            # hero-bg.jpg, instructor.jpg, og-image.jpg
│   ├── favicon.ico
│   └── apple-touch-icon.png
├── src/
│   ├── app/               # Next.js App Router + API Route
│   ├── components/        # layout/, sections/, ui/, icons/
│   ├── hooks/             # useScrollSpy
│   └── lib/               # schemas/, types/, constants/, utils/
├── tests/                 # components/, api/, lib/, setup.ts
├── docs/                  # prd.md, architecture.md
├── .env.example
├── .eslintrc.json
├── .prettierrc
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── vitest.config.ts
└── package.json
```

---

## Development Workflow

### Setup

```bash
npx create-next-app@latest curso-fotografia --typescript --tailwind --eslint --app --src-dir --no-import-alias
cd curso-fotografia
npm install framer-motion react-hook-form zod resend
npm install -D vitest @testing-library/react @testing-library/jest-dom @vitejs/plugin-react jsdom prettier
```

### Commands

```bash
npm run dev              # Dev server (localhost:3000)
npm run build            # Build SSG
npm run lint             # ESLint
npx vitest run           # Testes
npx tsc --noEmit         # Type check
```

### Environment Variables

```bash
# .env.local (gitignored)
RESEND_API_KEY=re_xxxxxxxxxxxx
RESEND_AUDIENCE_ID=aud_xxxxxxxxxxxx
```

---

## Deployment Architecture

### Strategy

```
git push → Vercel auto-detect → Build SSG → Deploy CDN + Serverless
```

| Environment | URL | Purpose |
|-------------|-----|---------|
| Development | localhost:3000 | Dev local |
| Preview | curso-*-{hash}.vercel.app | Preview por branch |
| Production | curso-fotografia.vercel.app | Live |

### Serverless Region

`gru1` (Sao Paulo) — audiencia brasileira.

---

## Security

### Frontend

- CSP Headers via `next.config.js`
- React XSS prevention (escape por padrao)
- Sem dados sensiveis no client

### Backend

- Input validation (Zod strict)
- Rate limiting (5 req/min/IP)
- CORS same-origin
- API Key server-side only
- Security headers: X-Content-Type-Options, X-Frame-Options, Referrer-Policy

### LGPD

- Texto de consentimento no formulario
- Link para politica de privacidade no Footer
- Unsubscribe link no email via Resend

### next.config.js

```javascript
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
  ],
};
```

---

## Performance

### Targets

| Metrica | Target |
|---------|--------|
| LCP | < 2.5s |
| INP | < 100ms |
| CLS | < 0.1 |
| Bundle (gzipped) | < 100KB |
| Lighthouse Score | >= 90 (all categories) |

### Strategies

- `next/image` com AVIF/WebP, `priority` no hero
- `next/font` com `display: swap` e preload
- Server Components por padrao (menos JS)
- Code splitting automatico do Next.js
- Framer Motion tree-shaking

---

## Testing Strategy

### Pyramid

```
         Manual (Lighthouse)
        Integration (EmailForm + API)
     Unit (Components, schemas, rate-limit)
```

### Coverage Targets

| Area | Target |
|------|--------|
| lib/schemas | 100% |
| lib/utils/rate-limit | 100% |
| api/subscribe | 90%+ |
| components/ui/EmailForm | 90%+ |
| components/ui/FAQSection | 80%+ |
| Global | 75%+ |

### Tools

- Vitest (unit + integration)
- Testing Library (component behavior)
- Sem E2E no MVP

---

## Coding Standards

### Critical Rules

1. Imports absolutos com `@/` — nunca paths relativos
2. `'use client'` apenas no componente que precisa — nunca no pai
3. Env vars apenas no server — nunca no client sem `NEXT_PUBLIC_`
4. Sempre `next/image` e `next/font` — nunca tags HTML diretas
5. Schemas Zod em `lib/schemas/` — nunca duplicar validacao
6. Textos em `lib/constants/content.ts` — nunca hardcoded
7. API sempre retorna `{ success, message }` — formato unico

### Naming Conventions

| Element | Convention | Example |
|---------|-----------|---------|
| Components | PascalCase | `EmailForm.tsx` |
| Sections | PascalCase + Section | `HeroSection.tsx` |
| Hooks | use + camelCase | `useScrollSpy.ts` |
| Types | PascalCase | `LeadInput` |
| Constants | UPPER_SNAKE | `MODULES` |
| CSS | Tailwind tokens | `bg-brand-black` |
| API Routes | kebab-case | `/api/subscribe` |
| Tests | .test suffix | `EmailForm.test.tsx` |

---

## Error Handling

### Response Format

```typescript
interface ApiResponse {
  success: boolean;
  message: string;
}
```

### Frontend

- Exibe mensagem do servidor (ja em portugues)
- Catch de rede: "Sem conexao. Verifique sua internet."

### Backend

- Erros conhecidos: status code especifico + mensagem amigavel
- Erros desconhecidos: `console.error` + resposta generica 500
- Nunca expor stack traces ao client

---

## Monitoring

| Camada | Ferramenta | Custo |
|--------|-----------|-------|
| Frontend Analytics | Vercel Analytics | Free |
| Performance (RUM) | Vercel Speed Insights | Free |
| Error Logging | Vercel Logs | Free |
| Email Metrics | Resend Dashboard | Free |

### Business Metrics

- **Leads capturados:** Resend Dashboard (Audience size)
- **Taxa de conversao:** (leads / page views) x 100
- **Core Web Vitals:** Speed Insights

---

## Next Steps

1. **@sm** `*draft` — Criar stories detalhadas a partir do PRD
2. **@dev** — Implementar Epic 1 (Story 1.1 primeiro)
3. **@devops** — Configurar repositorio Git e deploy Vercel apos Story 1.1
