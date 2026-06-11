# Landing Pages — Padrões & Workflow (Almeida Escala Digital)

Documento canônico de padrões reutilizáveis. Atualizado a partir do projeto **Dr. Carlos Nassif** (referência viva e funcional). Use este repositório como template para cada novo cliente: clone, ajuste `design.md`, troque assets, atualize conteúdo. As mecânicas (animações, header, mobile FAB, padrão text-trace etc.) ficam intactas porque elas são o "produto" que diferencia os sites da agência.

---

## 0. Resumo executivo (leia primeiro)

Se você tem 30 segundos, são estas as 15 regras críticas. O resto do documento é referência detalhada.

1. **Idioma:** toda resposta para o operador é em português do Brasil, mesmo se o prompt vier em inglês.
2. **Stack:** HTML estático + Tailwind CDN + Vanilla JS + GSAP/ScrollTrigger. Sem build, sem framework.
3. **Cache busting:** sempre referencie CSS/JS com `?v=N` no `index.html` e bumpe a cada edição.
4. **WhatsApp é o canal primário** — CTA no hero, no footer, FAB verde no mobile, sticky bar branca no rodapé do mobile. Sem formulário (a menos que cliente exija).
5. **Crédito Almeida Escala** no rodapé é obrigatório, link para `https://almeidaescaladigital.com/`.
6. **Header:** scroll-linked exit nos últimos 220px da hero + reveal só após scroll-up cumulativo ≥ 60px. Constantes em `main.js`.
7. **Mobile menu:** splash com `clip-path: circle()` do canto do hambúrguer; sticky bar e FAB somem quando o menu abre. **Alternativa** (hero imersiva, sem header/hambúrguer): lista-trilho wayfinder no canto superior direito — ver §10.
8. **WhatsApp FAB:** redondo, fixo, aparece em desktop e mobile. Posicionamento simétrico: `right` = `bottom` no desktop. No mobile, `right` = folga entre borda inferior do FAB e **topo da sticky bar** (não da tela); logo `bottom = sticky_bar_height + right`. **Nunca** use `gsap yoyo:true` em transform nele — captura o `translateY(120%)` inicial como inline style e segura.
9. **Animações de entrada:** via `[data-anim="..."]` com CSS initial state + GSAP ScrollTrigger `start: 'top 85%'`. Fallback `.reveal-immediate` quando `prefers-reduced-motion`.
10. **Text Trace:** cascata caractere-por-caractere em parágrafos editoriais (bio, quote). Default solid; opt-in outline via `data-trace-end="outline"`. Palavras em `.trace-word` com `white-space: nowrap` para não quebrar no meio.
11. **Comentários CSS:** ASCII puro, uma linha. Caracteres acentuados em comentários multilinha quebram parsing silenciosamente.
12. **`[data-anim] { opacity: 0 }` é regra global** — ao criar um novo valor de `data-anim`, adicione override `[data-anim="seu-valor"] { opacity: 1 }`.
13. **Overflow horizontal mobile:** `html, body { overflow-x: clip }` para conter GSAP initial transforms (`translateX(±40px)`).
14. **`currentColor` auto-referencia** quando estado final é `color: transparent` — capture cor via `getComputedStyle` ANTES de modificar DOM.
15. **`IntersectionObserver` com `ratio >= 0.5` tem zona morta** entre 0 e 0.5 — use `isIntersecting` direto.

Cada regra acima tem uma seção detalhada abaixo com snippets prontos.

---

## Sumário

1. [Idioma e comunicação](#1-idioma-e-comunicação)
2. [Stack e build](#2-stack-e-build)
3. [Estrutura de arquivos](#3-estrutura-de-arquivos)
4. [O que se reutiliza vs. o que muda por cliente](#4-o-que-se-reutiliza-vs-o-que-muda-por-cliente)
5. [Seções padrão da landing](#5-seções-padrão-da-landing)
6. [Header — comportamento e variantes](#6-header--comportamento-e-variantes)
7. [Hero — layout, CTA e hover](#7-hero--layout-cta-e-hover)
8. [Animações de entrada (GSAP + ScrollTrigger)](#8-animações-de-entrada-gsap--scrolltrigger)
9. [Padrão Text Trace — cascata de caracteres](#9-padrão-text-trace--cascata-de-caracteres)
10. [Mobile específico (menu splash, sticky bar, FAB)](#10-mobile-específico)
11. [Galeria de imagens com loop infinito](#11-galeria-de-imagens-com-loop-infinito)
12. [WhatsApp e conversão](#12-whatsapp-e-conversão)
13. [Redes sociais — Footer](#13-redes-sociais--footer)
14. [Crédito Almeida Escala (obrigatório)](#14-crédito-almeida-escala-obrigatório)
15. [Identidade visual por cliente (design.md)](#15-identidade-visual-por-cliente)
16. [Performance e acessibilidade](#16-performance-e-acessibilidade)
17. [Gotchas e armadilhas conhecidas](#17-gotchas-e-armadilhas-conhecidas)
18. [Checklist de substituições por projeto](#18-checklist-de-substituições-por-projeto)
19. [Setup de projeto novo — passo a passo](#19-setup-de-projeto-novo--passo-a-passo)
20. [Arquivos .md a manter no template](#20-arquivos-md-a-manter-no-template)

---

## 1. Idioma e comunicação

- **Prompts** podem vir em inglês (transcrição via Wispr, que traduz PT-BR → EN para melhorar o raciocínio do modelo).
- **Respostas do Claude** SEMPRE em português do Brasil, mesmo quando o prompt vier em inglês. Regra prioritária e inegociável.
- Comentários e nomes em código seguem o que já estiver no projeto (geralmente PT-BR descritivo, EN para termos técnicos consagrados).

Por que funciona: raciocínio interno em inglês reduz ambiguidade; resposta em PT-BR garante revisão rápida pelo operador.

---

## 2. Stack e build

Para landings de baixa complexidade (95% dos casos):

| Camada | Escolha |
|---|---|
| HTML | HTML5 estático |
| CSS | Tailwind via CDN com `tailwind.config = { ... }` inline + `assets/css/styles.css` para extensões |
| JS | Vanilla + GSAP 3 + ScrollTrigger via CDN |
| Build | **Nenhum** — sem `package.json`, sem Node, sem framework |
| Deploy | Vercel / Netlify / Cloudflare Pages / GitHub Pages (estático) |
| Versionamento | Git + GitHub |

Para casos com formulário complexo ou CMS, subir para Astro ou Next.js apenas quando justificar.

**Cache busting durante desenvolvimento:** sempre referencie CSS e JS com query string de versão (`?v=N`). Sem ela, o browser segura a versão cached e mudanças não aparecem. Toda alteração em `styles.css` ou `main.js` deve incrementar o número:

```html
<link rel="stylesheet" href="assets/css/styles.css?v=5">
<script src="assets/js/main.js?v=5" defer></script>
```

---

## 3. Estrutura de arquivos

```
<projeto>/
├── index.html
├── 404.html                   ← pagina de erro (criar por ultimo, ver §5)
├── README.md                  ← descritivo do projeto/cliente
├── landing-patterns.md        ← ESTE arquivo (padrões da agência)
├── design.md                  ← identidade visual do cliente
├── CLAUDE.md                  ← uma linha referenciando landing-patterns.md
├── .gitignore
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   └── images/
│       ├── logo-full.png
│       ├── logo-icon.png
│       ├── logo-text.png
│       ├── whatsapp-icon.png
│       ├── instagram-icon.png
│       ├── medicosbrasil-icon.png   (se médico)
│       ├── linkedin-icon.png         (se aplicável)
│       └── ...
└── images/                    ← assets originais entregues pelo cliente (PDFs, fontes, etc.)
```

Opcional: pasta `memory/` (do Claude memory system) com preferências/feedback persistentes do operador. Não obrigatório no commit, mas útil se múltiplos operadores trabalharem.

---

## 4. O que se reutiliza vs. o que muda por cliente

| **Reutilizável (núcleo do template)** | **Customizável por cliente** |
|---|---|
| Idioma PT-BR de comunicação | Paleta de cores (`design.md`) |
| Stack HTML + Tailwind CDN + Vanilla JS + GSAP | Tipografia (display + body em `design.md`) |
| Estrutura de arquivos | Logos (full / icon / text) |
| Comportamento da header (scroll-linked exit + threshold reveal) | Conteúdo (textos, fotos, endereço, contatos) |
| Animações de entrada via `[data-anim="..."]` | Design específico do hero (imagem, headline, layout) |
| Padrão Text Trace (cascata de caracteres) | Variantes de header (cor, tipografia, peso) |
| Menu mobile com clip-path splash | Quais seções extras incluir (blog, depoimentos, newsletter) |
| Sticky bar + WhatsApp FAB no mobile | Quais redes sociais aparecem no footer |
| Carrossel de imagens centrado com loop infinito | Cor de acento secundário (geralmente sand-accent) |
| FAQ accordion com `<details>` nativo | Tom de marca (formal / próximo / técnico) |
| Crédito Almeida Escala obrigatório | Faixa de atendimento, observações culturais |
| Estrutura de WhatsApp (FAB verde, sticky bar, link `wa.me`) | Imagens da galeria, mapa, fotos profissionais |

**Regra:** se você está alterando algo na coluna esquerda, está mexendo no DNA do produto — pense duas vezes. Se está alterando algo na coluna direita, está apenas vestindo o template para o cliente — vai fundo.

---

## 5. Seções padrão da landing

Ordem padrão (corte o que o cliente não pediu):

1. **Hero** — headline grande, eyebrow opcional, CTA primário (WhatsApp) + CTA secundário (rolar para seção interna), imagem de contexto ao lado/atrás.
2. **Credentials bar** — fundo navy ou de acento, 3 colunas com selos (CRM, especialidade, unidade). Opcional mas comum em saúde e direito.
3. **Sobre** — bio do profissional, foto profissional, "trajetória e compromisso", badge de tempo de experiência, observações de escopo (faixa etária, planos, etc.). É aqui que o **Text Trace** geralmente é aplicado (ver §9).
4. **Especialidades / Serviços** — bento grid ou cards com ícones Material Symbols. Geralmente 6 cards; 1º e 5º podem ter span 2 colunas no desktop.
5. **Diferenciais + Quote** — fundo navy ou de contraste, glassmorphism opcional, citação direta do profissional. Quote também pode receber Text Trace (ver §9).
6. **Localização** — endereço, horário, mapa embed (`iframe` do Google Maps), botão "Ver Rotas" com Google Maps Directions, telefone clicável. Quando há galeria do espaço, coluna lateral com mosaico no desktop e carrossel snap no mobile (ver §11).
7. **Blog** — quando o cliente pede. 3-6 cards de posts recentes; layout grid. Surge MUITAS vezes como pedido extra; já considerar grid pronto no design.
8. **FAQ** — accordion nativo `<details>`/`<summary>`, 3-5 perguntas. Animação de expand via CSS keyframe; apenas um item aberto por vez (acordeão clássico controlado em JS).
9. **CTA Final** — chamada forte ("Sua saúde não pode esperar"), botão sand-accent grande.
10. **Footer** — logo full, navegação, legal, card de contatos com redes sociais, copyright do cliente + crédito Almeida.

Seções opcionais comuns: Depoimentos, Newsletter, Galeria separada do espaço.

### Frame editorial (ledger grid estilo Titan) — opt-in

Moldura de alinhamento para clientes que pedem "linhas de alinhamento / grid editorial" (referência: `titan.com`). Estreado no **Arilton Silva**. Aplica-se **só às seções abaixo da hero** (hero e footer ficam fora, full-bleed). **Desktop apenas** (≥768px); no mobile simplifica para só divisores horizontais + padding.

Anatomia:
- **Trilhos verticais contínuos** nas bordas de um wrapper `.frame` que envolve todas as seções de conteúdo abaixo da hero (`width:min(74rem, calc(100% - 4rem))`, centrado, `border-inline`).
- **Fundos contidos:** dentro do `.frame`, os fundos de seção (sunken, CTA escura) deixam de ser full-bleed e preenchem a largura do frame — os trilhos encostam neles. No mobile o frame = viewport, então voltam a full-bleed naturalmente.
- **Divisores horizontais** entre seções: os `border-t` existentes passam a conectar trilho a trilho. Adicione `border-top` na CTA escura (que não tinha).
- **Divisor vertical central** nas seções de 2 colunas: coluna `1px` no grid (`grid-cols-[Afr_1px_Bfr]`) + `<div class="frame-divider hidden md:block self-stretch">`.
- **`+` ticks** nos cruzamentos trilho-externo × divisor-horizontal, via `::before/::after` no topo de cada `section` + base do `.frame`. Densidade decidida com o cliente (aqui: só trilhos externos, ~12).
- **Recuo apertado e uniforme** (`.frame .wrap{padding-inline:16px}`): tudo alinha à mesma guia logo dentro dos trilhos. Remova `max-width` que desalinhem títulos (mantenha só legibilidade em parágrafo, sem afetar a borda esquerda).

Gotchas:
- **Hero e footer ficam fora do frame.** A hero mantém as marcas de canto `+` próprias (não confundir com os ticks do frame); footer dark full-bleed.
- **Trilhos nunca rentes à borda da tela:** `min(74rem, calc(100% - 4rem))` garante ≥2rem de margem de cada lado entre 768px e 74rem.
- **Divisor central preso a `items-center`:** se o grid centraliza, o `.frame-divider` precisa de `self-stretch` pra preencher a altura da linha.
- **Ticks na base (sobre a CTA escura)** usam `rgba(255,255,255,.32)` pra aparecer no bloco escuro; os demais usam `var(--ink-4)`.

```css
.frame{position:relative}
.frame-divider{background:var(--line)}
@media (min-width:768px){
  .frame{width:min(74rem,calc(100% - 4rem));margin-inline:auto;
    border-left:1px solid var(--line);border-right:1px solid var(--line)}
  .frame .wrap{max-width:none;padding-inline:16px}        /* recuo apertado, mesma guia */
  .frame .cta-final{border-top:1px solid var(--line)}     /* divisor antes da CTA escura */
  .frame>section{position:relative}
  .frame>section::before,.frame>section::after{content:"+";position:absolute;top:0;
    font:12px/1 ui-monospace,Menlo,Consolas,monospace;color:var(--ink-4);opacity:.7;pointer-events:none}
  .frame>section::before{left:0;transform:translate(-50%,-50%)}
  .frame>section::after{right:0;transform:translate(50%,-50%)}
  .frame::before,.frame::after{content:"+";position:absolute;bottom:0;
    font:12px/1 ui-monospace,Menlo,Consolas,monospace;color:rgba(255,255,255,.32);pointer-events:none}
  .frame::before{left:0;transform:translate(-50%,50%)}
  .frame::after{right:0;transform:translate(50%,50%)}
}
```

### Página 404 (criar por último) — recomendada

Página de erro com a identidade do cliente. **É o passo final do projeto:** só criar depois de toda a estrutura do site pronta (`index.html`, `styles.css`, `main.js`), reaproveitando a mesma cara. Estreada no **Arilton Silva**.

- **Arquivo `404.html` na raiz.** É o nome que Vercel, Netlify, Cloudflare Pages e GitHub Pages servem automaticamente em qualquer rota inexistente. Inclua `<meta name="robots" content="noindex">`.
- **Standalone, sem o JS da home.** Reusa o `<head>` (preconnect + Google Fonts, **Tailwind CDN + `tailwind.config` inline**, `styles.css`), mas **não** carrega `main.js`/`ascii-hero.js` — eles esperam o DOM da home (hero, seções) e quebram sem ele. Entrada via `@keyframes` CSS simples, com guard de `prefers-reduced-motion`.
- **Layout (estreado no Arilton):** fundo escuro (mesma cor da hero), **imagem temática em destaque ocupando a tela toda** (`object-fit:contain` pra nunca cortar o asset), com texto sobreposto na base sobre um scrim gradiente + `text-shadow` pra legibilidade. Conteúdo mínimo: rótulo **"Erro 404"**, **descrição curta e direta** ("a página não foi encontrada") e **um botão de retorno** (`href="/"`). **Sem CTA de lead/WhatsApp**, a menos que o cliente peça.
- **Crédito Almeida Escala continua obrigatório** (rodapé discreto), mais a **atribuição da imagem** quando vier de banco (Vecteezy etc.).

**Recolorir um SVG colorido para a paleta P&B do projeto:** exports de Illustrator/Vecteezy trazem as cores em classes de fill dentro do `<style>` do próprio SVG (`.st0`, `.st1`, ...), sem `fill` inline nas paths. Dá pra converter pra paleta do cliente editando **só esse bloco `<style>`** numa **cópia** (ex.: `assets/images/lady-justice-bw.svg`) — não precisa tocar nas centenas de paths. Mantenha o original intacto.

```css
/* dentro do <style> do SVG copiado */
.st1{fill:#FAFAFA;}   /* "lua"/disco -> branco do projeto */
.st0{fill:#2A2A2A;}   /* figura -> tinta */
.st5{fill:#111111;}   /* sombras -> mais escuro, contraste */
```

Gotchas:
- **A mesma classe pode pintar fundo e figura ao mesmo tempo** (ex.: um `<rect>` de fundo full-bleed e detalhes internos compartilham `.st0`). Se precisar de cores diferentes, mova o elemento de fundo pra uma classe nova (ex.: `.stbg{fill:none}` pra deixar transparente e a imagem flutuar sobre o fundo da página).
- **Sem o Tailwind CDN + config no `<head>` da 404**, classes como `font-display`, `font-body` e `text-[...]` não aplicam e o título cai no serif default do browser. Inclua o mesmo bloco de `tailwind.config` do `index.html`.

---

## 6. Header — comportamento e variantes

### Comportamento padrão

A header tem duas fases distintas:

- **Fase A (dentro da hero, últimos ~220px antes do fim):** ela se retrai proporcionalmente ao scroll do usuário (`transform: translateY(-progress * 100%)`), **sem transição CSS** — o próprio movimento do scroll é a animação. Sensação: a header "desce" junto com a hero como se fosse parte dela.
- **Fase B (após o fim da hero):** ela fica oculta (`classList.add('is-hidden')` → `transform: translateY(-100%)` via CSS). Só reaparece quando o usuário acumular **scroll-up cumulativo ≥ 60px** em movimento contínuo. Mini-scrolls pra cima não disparam reveal. Qualquer scroll-down significativo (> 6px) zera o acumulado.

Constantes ajustáveis no `main.js`:

```js
const EXIT_ZONE = 220;           // px antes do fim da hero onde acontece a saída
const UP_REVEAL_THRESHOLD = 60;  // px acumulados de scroll-up para revelar
const DOWN_DELTA_THRESHOLD = 6;  // px — ignora jitter de trackpad
```

Sombra sutil (`.is-elevated`) aparece quando `scrollY > 8`.

### O que customiza por cliente

- Cor de fundo da header (`bg-surface/80` no Nassif; pode ser navy puro, vidro, transparente sobre imagem etc.)
- Tipografia da logo + nome (font-display sobre Playfair no Nassif)
- Cor dos links de navegação e do CTA "Agendar Consulta" (no Nassif: `text-secondary` + CTA `bg-blue-muted`)

### O que NÃO muda

- O comportamento de scroll (exit + threshold reveal). É uma assinatura da agência.
- A presença do CTA principal de WhatsApp no canto direito do desktop.
- A presença do hambúrguer mobile que abre o menu splash.

---

## 7. Hero — layout, CTA e hover

### Layout

- Imagem de contexto ocupando metade ou todo o fundo do hero (com overlay gradiente quando ocupa todo).
- Headline em font-display, peso 700, com palavra-chave em destaque (cor de acento ou itálico).
- Subhead em font-body, peso regular, cor `text-secondary` (ou equivalente do design.md).
- Dois CTAs: WhatsApp primário + secundário (rolar para seção interna).

### Hover do CTA WhatsApp (assinatura)

O botão "Falar no WhatsApp" no hero usa um hover effect característico:

- **Desktop hover:** pill permanece pill (`border-radius: 9999px` em todos os estados). No hover, um `outline` semitransparente verde aparece ao redor do botão (ring externo), junto com lift e shadow mais profundo.
- **Mobile:** sem alteração de forma — sempre pill.
- Polimento extra: `translateY(-2px)` no hover, shadow mais profundo, ícone com leve `rotate(-6deg) translateX(2px)`.

```css
.hero-whatsapp-cta {
  border-radius: 9999px;
  outline: 2px solid transparent;
  outline-offset: 3px;
  transition: background-color 0.3s ease,
              box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
              outline-color 0.35s ease;
}
@media (hover: hover) and (min-width: 768px) {
  .hero-whatsapp-cta:hover {
    transform: translateY(-2px);
    background-color: #1FBC59;
    box-shadow: 0 20px 44px rgba(7, 15, 27, 0.38);
    outline-color: rgba(37, 211, 102, 0.55);
  }
  .hero-whatsapp-cta:hover .material-symbols-outlined {
    transform: translateX(2px) rotate(-6deg);
  }
}
```

### O que customiza

- Headline e subhead (conteúdo)
- Imagem de fundo / contexto
- Cores dos botões (alinhadas com a paleta do `design.md`)

### O que NÃO muda

- A presença dos dois CTAs (primário WhatsApp + secundário interno)
- O hover do CTA WhatsApp com cantos transitando
- `whitespace-nowrap` no CTA para evitar quebra de linha em viewports estreitos
- Padding responsivo (`px-lg sm:px-xl`) e letter-spacing responsivo (`tracking-wider sm:tracking-widest`)

---

## 8. Animações de entrada (GSAP + ScrollTrigger)

### Princípios

- GSAP 3 + ScrollTrigger via CDN
- Padrão de entrada: `fade-up` com leve `stagger` por seção, `start: 'top 85%'`
- Estados iniciais aplicados via CSS no atributo `[data-anim="..."]` — evita FOUC e funciona como fallback quando JS está off
- Fallback global: `html.reveal-immediate [data-anim]` força `opacity: 1` e `transform: none`. JS aplica essa classe quando GSAP não está disponível OU quando `prefers-reduced-motion` está ativo.

### Estados iniciais comuns (em `styles.css`)

```css
[data-anim] {
  opacity: 0;
  will-change: transform, opacity;
}

[data-anim="hero-eyebrow"],
[data-anim="hero-title"],
[data-anim="hero-sub"],
[data-anim="hero-cta"]   { transform: translateY(28px); }

[data-anim="cred-item"]   { transform: translateY(20px); }
[data-anim="about-image"] { transform: translateX(-40px); }
[data-anim="about-text"]  { transform: translateX(40px); }
[data-anim="section-title"] { transform: translateY(24px); }
[data-anim="service-card"]  { transform: translateY(30px); }
[data-anim="diff-list"]     { transform: translateX(-40px); }
[data-anim="diff-quote"]    { transform: scale(0.96); }
[data-anim="loc-info"]      { transform: translateX(-30px); }
[data-anim="loc-gallery"]   { transform: translateX(30px); }
[data-anim="loc-map"]       { transform: translateY(30px); }
[data-anim="faq-item"]      { transform: translateY(16px); }
[data-anim="final-cta"]     { transform: translateY(30px); }
```

### Reveals padrão no `main.js`

```js
function reveal(selector, vars) {
  gsap.utils.toArray(selector).forEach((el) => {
    gsap.to(el, {
      opacity: 1, x: 0, y: 0, scale: 1,
      duration: 0.9, ease: 'power3.out',
      ...vars,
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none', ...(vars?.scrollTrigger || {}) },
    });
  });
}
```

Para staggered groups (cards, FAQ items): use `ScrollTrigger.batch` com `start: 'top 88%'` e `stagger: 0.08`.

### Hero timeline (carga inicial, sem ScrollTrigger)

```js
gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } })
  .to('[data-anim="hero-eyebrow"]', { opacity: 1, y: 0 })
  .to('[data-anim="hero-title"]', { opacity: 1, y: 0 }, '-=0.6')
  .to('[data-anim="hero-sub"]', { opacity: 1, y: 0 }, '-=0.55')
  .to('[data-anim="hero-cta"]', { opacity: 1, y: 0 }, '-=0.5');
```

### `prefers-reduced-motion`

Envolver toda a inicialização GSAP em:

```js
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasGSAP = typeof window.gsap !== 'undefined';
const hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';
if (!hasGSAP || !hasScrollTrigger || prefersReduced) {
  document.documentElement.classList.add('reveal-immediate');
}
```

---

## 9. Padrão Text Trace — cascata de caracteres

Animação assinatura para parágrafos chave (bio, manifesto, citação). Cada caractere aparece em cascata da esquerda para a direita; estado final padrão é **solid** (preenchido), com variante opt-in para **outline** (wireframe) em contextos de alto contraste.

### API

```html
<!-- Default: cascata termina em sólido -->
<p data-anim="text-trace">…</p>

<!-- Variante: cascata termina em outline (bom em fundo escuro / texto grande) -->
<p data-anim="text-trace" data-trace-end="outline">…</p>

<!-- Configuração opcional -->
<p data-anim="text-trace" data-trace-stagger-ms="50" data-trace-duration-ms="800">…</p>
```

Defaults: `stagger 35ms` entre caracteres, `duration 600ms` por caractere. Tudo customizável via `data-trace-*-ms`.

### Comportamento

- Dispara via `IntersectionObserver` (threshold 0.1) — **uma única vez por sessão**. Não dispara de novo se o usuário rolar pra fora e voltar.
- Cada caractere passa por: invisível (opacity 0) → solid preenchido → estado final (solid ou outline conforme `data-trace-end`).
- Palavras inteiras viram `<span class="trace-word">` com `white-space: nowrap` para impedir quebra de linha no meio de palavras (ex.: "história" nunca vira "hist" + "ória").
- Caracteres dentro de uma palavra viram `<span class="trace-char">` independentes, com `animation-delay` proporcional ao índice global.
- Sob `prefers-reduced-motion`: pula direto para o estado final (sólido ou outline) sem cascata.

### Captura de cor

O engine captura `getComputedStyle(el).color` **antes** de modificar o DOM e armazena em `--trace-color` no próprio elemento. Isso evita auto-referência (no estado outline, `color: transparent` destruiria o `currentColor` referenciado pelo stroke).

Para usar cor diferente do herdado, basta sobrescrever `color` via classe Tailwind no `<p>`:

```html
<!-- bio com cor primary (mais contraste que secondary) -->
<p data-anim="text-trace" class="text-primary">A medicina, para mim...</p>

<!-- quote em fundo navy, branco itálico, final outline -->
<p data-anim="text-trace" data-trace-end="outline" class="text-clinical-white italic">"Minha missão..."</p>
```

### Engine completo (referência)

CSS (em `styles.css`):

```css
[data-anim="text-trace"] {
  opacity: 1;
  will-change: auto;
  transform: none;
}
.trace-word {
  display: inline-block;
  white-space: nowrap;
}
.trace-char {
  display: inline-block;
  white-space: pre;
  opacity: 0;
}
.trace-char.is-animating {
  animation: traceFadeIn var(--trace-duration, 600ms) var(--trace-delay, 0ms) forwards ease-out;
}
[data-trace-end="outline"] .trace-char.is-animating {
  animation: traceSolidToOutline var(--trace-duration, 600ms) var(--trace-delay, 0ms) forwards ease-out;
}
@keyframes traceFadeIn {
  0%   { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes traceSolidToOutline {
  0%   { opacity: 0; color: var(--trace-color, currentColor); -webkit-text-stroke: 0 transparent; }
  50%  { opacity: 1; color: var(--trace-color, currentColor); -webkit-text-stroke: 0 transparent; }
  100% { opacity: 1; color: transparent; -webkit-text-stroke: 0.04em var(--trace-color, currentColor); }
}
@media (prefers-reduced-motion: reduce) {
  .trace-char { opacity: 1; animation: none; }
  [data-trace-end="outline"] .trace-char {
    color: transparent;
    -webkit-text-stroke: 0.04em var(--trace-color, currentColor);
  }
}
```

JS (em `main.js`, dentro do IIFE principal):

```js
const traceTargets = document.querySelectorAll('[data-anim="text-trace"]');
traceTargets.forEach((el) => {
  const hasInlineChildren = Array.from(el.childNodes).some((n) => n.nodeType === 1);
  if (hasInlineChildren) {
    console.warn('[text-trace] ignorado — elemento contem filhos inline:', el);
    return;
  }
  const traceColor = getComputedStyle(el).color;
  el.style.setProperty('--trace-color', traceColor);

  const rawText = el.textContent;
  el.textContent = '';
  const chars = [];
  rawText.split(/(\s+)/).forEach((tok) => {
    if (tok.length === 0) return;
    if (/^\s+$/.test(tok)) {
      el.appendChild(document.createTextNode(tok));
      return;
    }
    const word = document.createElement('span');
    word.className = 'trace-word';
    for (const ch of tok) {
      const span = document.createElement('span');
      span.className = 'trace-char';
      span.textContent = ch;
      word.appendChild(span);
      chars.push(span);
    }
    el.appendChild(word);
  });
  if (chars.length === 0) return;

  const staggerMs = parseInt(el.dataset.traceStaggerMs, 10) || 35;
  const durationMs = parseInt(el.dataset.traceDurationMs, 10) || 600;
  if (prefersReduced) return;

  chars.forEach((c) => c.style.setProperty('--trace-duration', durationMs + 'ms'));

  let triggered = false;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !triggered) {
          triggered = true;
          io.disconnect();
          chars.forEach((char, i) => {
            char.style.setProperty('--trace-delay', i * staggerMs + 'ms');
            char.classList.add('is-animating');
          });
        }
      });
    },
    { threshold: 0.1 }
  );
  io.observe(el);
});
```

### Quando aplicar

- **Bio** (sobre o profissional) → default solid, cor `text-primary` para contraste sobre fundo claro.
- **Quote** (citação direta) → opt-in outline em fundo navy, mantém italic + clinical-white.
- **CTA final** (opcional) → solid se for tagline curta de 4-5 palavras.

Evite aplicar em mais de 2-3 parágrafos por página — perde impacto e satura a leitura.

---

## 10. Mobile específico

### Menu hambúrguer com splash entry

Animação de entrada característica: o overlay do menu cresce a partir do canto do botão hambúrguer via `clip-path: circle()`, simulando um efeito de tinta espalhando.

```css
#mobileMenu {
  clip-path: circle(0% at calc(100% - 36px) 40px);
  opacity: 0;
  visibility: hidden;
  transition: clip-path 0.55s cubic-bezier(0.4, 0, 0.2, 1),
              opacity 0.3s ease,
              visibility 0s 0.55s;
}
#mobileMenu.is-open {
  pointer-events: auto;
  opacity: 1;
  visibility: visible;
  clip-path: circle(150% at calc(100% - 36px) 40px);
  transition: clip-path 0.65s cubic-bezier(0.4, 0, 0.2, 1),
              opacity 0.3s ease,
              visibility 0s;
}
```

Itens do menu (`[data-menu-item]`) entram com stagger via GSAP após o clip-path abrir (~0.25s de delay). O CTA "Agendar Consulta" (`[data-menu-cta]`) entra por último com easing mais suave (`power2.out`) e duração maior (0.85s) — sem flick no final.

Estados auxiliares enquanto o menu está aberto:
- `body.menu-open` bloqueia scroll com `overflow: hidden`
- A header fica transparente (`background-color: transparent !important`)
- Hambúrguer vira ícone "close" + cor branca
- Sticky bar e FAB ficam escondidos via `translateY(120%)` para não competir

### Lista-trilho wayfinder (alternativa ao menu splash)

Variante de navegação mobile para quando o cliente quer uma **hero 100% imersiva, sem barra de header e sem hambúrguer**. Estreada no projeto **Arilton Silva**. Substitui o menu splash *neste* cliente — o padrão splash continua válido para os demais. Dois componentes:

1. **Wordmark na hero** (canto superior esquerdo): o nome da marca vira a assinatura da hero, em branco suave (`#EDEDED`), `position:absolute`, e **rola junto com a hero** (não é fixo). Entra como primeiro beat da timeline GSAP. `md:hidden` — no desktop o logo do header cumpre o papel.
2. **Lista-trilho** (canto superior direito, `position:fixed`): lista vertical de nomes de seção + um trilho fino estilo scrollbar com um ponto de gradiente preto indicando a seção atual.

Comportamento:
- **Placa de vidro:** a lista fica sobre um painel `backdrop-filter: blur` (aplicado via `::before` pra animar limpo). Garante leitura sobre qualquer conteúdo claro — fotos, FAQ. `top: 56px`, `right: 20px`.
- **Regra geométrica de visibilidade** (não limiar fixo): visível = `hero.getBoundingClientRect().bottom <= topo_do_painel (56px)` **&&** antes da CTA escura. O painel só materializa quando a hero saiu de trás dele — nunca há texto nem vidro sobre a hero escura. Some/aparece simétrico subindo e descendo. **Desacoplado** da sticky bar/FAB (que seguem no limiar `0.55`, pois ficam na base e não conflitam com a hero).
- **Minimiza por direção de scroll:** descer ~48px acumulados colapsa o painel para **só o trilho+ponto** (nomes e vidro somem); subir ~48px expande. Ao entrar na faixa (saindo da hero) aparece **expandido**. Mesma mecânica de acumulador do header (`upAccum`/`downAccum`).
- **Ponto trava nos nomes** (discreto), com easing `cubic-bezier(0.7,0,0.3,1)` a `0.7s` (resistência pra começar, assenta macio). Scroll-spy usa o midpoint `scrollY + innerHeight*0.45`.
- **Clique trava o spy:** posiciona o ponto no alvo **uma vez** e ignora as seções intermediárias até `scrollend` (fallback timeout ~900ms) — senão o ponto pisca passando por cada seção durante o scroll suave. Mantém o painel expandido durante a navegação.
- Inclua um item **"Início"** apontando para `#top`. Como a lista some na hero, o ponto só desliza até lá enquanto o painel esvanece.

Gotchas de implementação:
- **Placa via `::before` com `z-index:-1`**, não background no próprio elemento: assim dá pra animar a opacidade do vidro inteiro (blur + bg + borda + sombra) num só layer ao minimizar, sem o snap feio de `backdrop-filter` (que não é animável direto).
- **Minimizar não pode mover o trilho:** os nomes colapsam com `opacity:0 + translateX` mas **seguem ocupando o layout** (não `display:none`); o trilho fica parado e o ponto não pula.
- **Posição do ponto via `getBoundingClientRect`**, não `offsetTop`: `y = (linkRect.top + linkRect.height/2) - trackRect.top - dot.offsetHeight/2`. Link e trilho no mesmo container → o transform de fade se cancela.
- **Trilho acompanha a altura da lista** via `align-self:stretch` (container `display:flex; align-items:stretch`).
- **Regra geométrica usa `getBoundingClientRect().bottom` da hero** — robusto à hero `100dvh` (que muda quando a toolbar do mobile aparece/some). Leia `railTopPx` via `getComputedStyle` 1x no init + no resize.
- **Gate por `matchMedia('(max-width:767px)')`** no JS para não rodar no desktop (onde a lista é `display:none`).
- **`aria-hidden` alterna** com a visibilidade; nome ativo recebe `aria-current="true"`; trilho/ponto são `aria-hidden`. Sob `prefers-reduced-motion`, a regra global `*{transition-duration:.01ms}` já mata o glide e o fade — sem bloco extra.

```css
.section-rail { display: none; }
@media (max-width: 767px) {
  .section-rail {
    position: fixed; top: 56px; right: 20px; z-index: 44;
    display: flex; align-items: stretch; gap: 14px; padding: 10px 14px;
    opacity: 0; transform: translateY(-6px); pointer-events: none;
    transition: opacity .45s var(--ease), transform .45s var(--ease);
  }
  .section-rail::before {            /* placa de vidro num layer animavel */
    content: ""; position: absolute; inset: 0; z-index: -1; border-radius: 14px;
    background: rgba(250,250,250,.62);
    -webkit-backdrop-filter: blur(14px) saturate(1.2); backdrop-filter: blur(14px) saturate(1.2);
    border: 1px solid rgba(255,255,255,.55); box-shadow: 0 8px 24px rgba(0,0,0,.10);
    transition: opacity .3s var(--ease);
  }
  .section-rail.is-visible { opacity: 1; transform: translateY(0); pointer-events: auto; }
  .section-rail-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; text-align: right; transition: opacity .3s var(--ease), transform .3s var(--ease); }
  .section-rail-link {
    display: flex; align-items: center; justify-content: flex-end; height: 38px;
    font-size: .75rem; font-weight: 500; color: #9A9A9A; text-decoration: none; white-space: nowrap;
  }
  .section-rail-link.is-active { color: #181818; font-weight: 600; }
  .section-rail-track { position: relative; flex: 0 0 2px; width: 2px; align-self: stretch; background: #D8D8D8; border-radius: 2px; }
  .section-rail-dot {
    position: absolute; left: 50%; top: 0; width: 9px; height: 9px; border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #3a3a3a, #000);
    transform: translate(-50%, 0); transition: transform .7s cubic-bezier(0.7,0,0.3,1);
  }
  .section-rail.is-min::before { opacity: 0; }                                  /* minimizado: vidro some */
  .section-rail.is-min .section-rail-list { opacity: 0; transform: translateX(6px); pointer-events: none; }
}
```

```js
// visibilidade geometrica + minimizar por direcao + trava de spy no clique
function updateRail() {
  if (!mqMobile.matches) { rail.classList.remove('is-visible'); railWasVisible = false; return; }
  var heroClear = hero.getBoundingClientRect().bottom <= railTopPx;       // hero fora do painel
  var beforeDark = ctaFinal ? ctaFinal.getBoundingClientRect().top > innerHeight * 0.6 : true;
  var visible = heroClear && beforeDark;
  rail.classList.toggle('is-visible', visible);
  rail.setAttribute('aria-hidden', visible ? 'false' : 'true');
  if (!visible) { railWasVisible = false; return; }
  if (!railWasVisible) { railWasVisible = true; expandRail(); }           // entrou na faixa -> expandido
  if (spyLock) return;                                                    // clique: ponto/estado congelados
  updateMinimize();                                                       // acumula direcao; >=48px alterna is-min
  setActive(activeIndex());
}
// clique: alvo imediato + trava ate o scroll assentar (fallback 900ms)
link.addEventListener('click', function () {
  expandRail(); setActive(i);
  spyLock = true; clearTimeout(spyTimer); spyTimer = setTimeout(releaseSpy, 900);
});
window.addEventListener('scrollend', function () { if (spyLock) releaseSpy(); });
```

### Sticky CTA bar (rodapé)

- Branca, fixed `bottom-0 inset-x-0 z-40`, padding `py-3 px-4`
- Botão pill navy "Agendar Consulta" largura total, abre WhatsApp
- Aparece quando o scroll passa de ~55% da altura do hero
- Some quando o menu mobile abre

### WhatsApp FAB

> Template pronto (FAB verde + chat de FAQ + teaser de 10s): ver `whatsapp-bubble-button.md`.

- Redondo, fixed bottom-right, ícone branco. Cor de fundo conforme `design.md` (padrão de agência: `#25D366`).
- Aparece em **desktop e mobile** (sem `md:hidden`). Tamanho maior no desktop (ex. `68px`) que no mobile (ex. `56px`).
- **Regra de posicionamento simétrico:**
  - **Desktop:** `right` = `bottom` (ambas as distâncias medidas da borda do viewport). Exemplo: `right: 36px; bottom: 36px`.
  - **Mobile:** `right` = folga entre a borda inferior do FAB e o **topo da sticky bar** (não da tela). A referência de fundo é o topo da caixa branca com o botão "Falar no WhatsApp", não a margem da tela. Fórmula: `bottom = altura_sticky_bar + right`. Com sticky bar ≈ 64px e `right: 20px`: `bottom: 84px`.
- **Importante:** NÃO use GSAP pulse loop nele. O `yoyo: true, repeat: -1` captura o `translateY(120%)` do estado inicial como inline style e segura mesmo depois de removida a classe. Resultado: FAB fica deslocado. CSS controla 100% do transform; nada de GSAP repetidor nessa propriedade.

```css
/* Mobile: right = gap ate topo da sticky bar */
#whatsappFab { right: 20px; bottom: 84px; width: 56px; height: 56px; }

/* Desktop: right = bottom (simetrico) */
@media (min-width: 768px) {
  #whatsappFab { right: 36px; bottom: 36px; width: 68px; height: 68px; }
}
```

```css
@media (max-width: 767px) {
  #mobileStickyBar {
    transform: translateY(120%);
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  }
  #mobileStickyBar.is-visible { transform: translateY(0); }

  #whatsappFab {
    transform: translateY(120%) scale(0.6);
    opacity: 0;
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease;
  }
  #whatsappFab.is-visible { transform: translateY(0) scale(1); opacity: 1; }

  body.menu-open #mobileStickyBar.is-visible { transform: translateY(120%); }
  body.menu-open #whatsappFab.is-visible {
    transform: translateY(120%) scale(0.6);
    opacity: 0;
  }
}
```

### Padding-bottom para clearance da sticky bar

O conteúdo precisa de padding extra no mobile para não ficar permanentemente atrás da sticky bar. **Não aplique o padding em `main` se a última seção tiver fundo escuro** — o `body` é claro, e o padding de `main` exporia uma faixa branca entre a última seção escura e o footer escuro (gap visual indesejado).

**Regra:** aplique o padding na **última seção escura antes do footer**, não em `main`.

```css
@media (max-width: 767px) {
  /* Se a ultima secao for escura (ex: cta-final), mova o padding para ela */
  .cta-final    { padding-bottom: 84px; }  /* evita gap branco antes do footer */
  .site-footer  { padding-bottom: 96px; }
}
```

Se a última seção for clara, aplicar em `main` funciona sem problema visual:

```css
@media (max-width: 767px) {
  main   { padding-bottom: 84px; }
  footer { padding-bottom: 100px; }
}
```

---

## 11. Galeria de imagens com loop infinito

Padrão para galerias mobile (fotos do espaço, equipamento, ambientes). No desktop é um mosaico bento em grid; no mobile vira um carrossel horizontal com **centralização snap + loop infinito + indicadores em pontos**.

### Características

- Cada imagem ocupa `w-[78%]` do viewport, com `gap-sm` (16px) entre elas
- `snap-mandatory` + `snap-center`, `scroll-padding-inline: 11%`
- Scrollbar nativa escondida (`scrollbar-width: none`, `::-webkit-scrollbar { display: none }`)
- Pontos abaixo (5 dots para 5 imagens originais) indicam posição; o ativo vira um pill mais largo
- Click no dot rola suavemente para a imagem correspondente
- **Loop infinito:** JS clona o conjunto de imagens nas duas pontas (`[clones-esquerda][originais][clones-direita]`), começa com `scrollLeft` centrado na primeira original, e "teleporta" o scrollLeft quando o usuário cruza para zona de clones — visualmente seamless porque clones são idênticos

### Centralização robusta com ResizeObserver

A largura calculada do carrossel depende de quando o Tailwind CDN aplica `w-[78%]` (que é após o parse inicial). Usar `requestAnimationFrame` duplo + `ResizeObserver` no container garante recálculo correto mesmo em resoluções variadas e rotação de dispositivo:

```js
let firstObservation = true;
if ('ResizeObserver' in window) {
  const ro = new ResizeObserver(() => {
    const w = gallery.clientWidth;
    if (w === 0) return;
    if (firstObservation) {
      firstObservation = false;
      gallery.scrollLeft = centerOn(firstOriginal()); // sempre força fachada na primeira observação válida
      return;
    }
    // observações subsequentes: mantém o item atual centralizado
  });
  ro.observe(gallery);
}
```

Detalhe importante: na **primeira observação válida**, sempre força a primeira imagem original. Sem isso, a heurística "item mais próximo do centro" pega o clone à esquerda (que também é fachada visualmente) mas deixa o scrollLeft em 0 — sem margem pra rolar para trás.

Código completo do engine: ver `assets/js/main.js` no projeto Nassif (seção `3.5. Clinic gallery mobile`).

---

## 12. WhatsApp e conversão

> Componente reutilizável (FAB verde + chat que puxa o FAQ + teaser "Olá, como posso ajudar?" após 10s): ver `whatsapp-bubble-button.md`.

### WhatsApp é o canal primário

**Sempre** a forma principal de contato. Clientes consistentemente reportam que é o que mais converte e fecha negócio.

Implementação mínima:
- Botão "Agendar via WhatsApp" no Hero
- Botão "WhatsApp" no card de Contatos do Footer
- FAB redondo verde `#25D366` fixo no mobile com folga acima da sticky bar
- Sticky CTA bar branca no rodapé do mobile com botão navy "Agendar Consulta" → abre WhatsApp
- Cada link usa formato `https://wa.me/55<DDD><número>` (sem espaços, sem hífens)

### Ícone WhatsApp via CSS mask

PNG silhueta em `assets/images/whatsapp-icon.png` + CSS mask com `background-color` para trocar cor por hover (verde `#25D366`).

### Telefone separado (quando o cliente tem)

Quando há um telefone fixo da clínica/escritório diferente do WhatsApp, **ambos aparecem** no card de Contatos e na seção Localização. Telefone fixo = `tel:+55<DDD><número>`. WhatsApp = `https://wa.me/...`. Apresentar lado a lado com labels claros: "(14) 99703-6702 · WhatsApp" + "(14) 3522-6043 · Telefone".

### Rotas alternativas ao formulário

Clientes valorizam ter rotas diretas além do formulário/lead capturado por LGPD-compliant form. Em especialidades ou no blog, render bem oferecer:
- Link direto pra WhatsApp em cada card
- Telefone clicável
- Botão "Ver Rotas" → Google Maps direto

Forma menos atrito = mais conversão. Não esconda contatos atrás de formulário.

---

## 13. Redes sociais — Footer

Sempre incluir as **redes do cliente** no card "Contatos" do footer, com ícones PNG silhueta + CSS mask. O `<a>` é totalmente transparente (sem borda/bloco); **apenas o ícone troca de cor** no hover.

| Rede | Hover color | Quando incluir |
|---|---|---|
| **WhatsApp** | `#25D366` | Sempre |
| **Instagram** | `#E1306C` | Quase sempre |
| **LinkedIn** | `#0A66C2` | Profissionais B2B, advogados, médicos sênior |
| **Facebook** | `#1877F2` | Comum em saúde, estética, varejo local |
| **Médicos Brasil** | `#1E3A8A` (navy escuro) | Médicos |
| **Nicho específico** | cor temática | Quando o cliente tiver presença ativa lá |

### Redes de nicho — exemplos

| Cliente / nicho | Rede específica | Domínio |
|---|---|---|
| Médico (geral) | **Médicos Brasil** | `medicosbrasil.com` |
| Advogado | Jusbrasil | `jusbrasil.com.br` |
| Arquiteto | Houzz / Behance | `houzz.com` / `behance.net` |
| Restaurante | iFood / Goomer / TripAdvisor | — |
| Profissional fitness | Strava / Gympass | — |

**Sempre perguntar ao cliente quais redes ele mantém ativas** — colocar rede abandonada é pior que não colocar.

### Estrutura técnica

```html
<a href="..." target="_blank" rel="noopener" aria-label="..."
   class="social-link social-link--<nome>">
  <span class="social-mask social-mask--<nome>" aria-hidden="true"></span>
</a>
```

```css
.social-mask {
  display: inline-block;
  width: 28px; height: 28px;
  background-color: #7386a8;
  -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
  -webkit-mask-position: center;
          mask-position: center;
  -webkit-mask-size: contain;
          mask-size: contain;
  transition: background-color 0.25s ease;
}
.social-mask--<nome> {
  -webkit-mask-image: url('../images/<nome>-icon.png');
          mask-image: url('../images/<nome>-icon.png');
}
.social-link--<nome>:hover .social-mask { background-color: <brand>; }
```

---

## 14. Crédito Almeida Escala (obrigatório)

No rodapé, **logo abaixo** do copyright do cliente, incluir SEMPRE:

```
Site desenvolvido por Almeida Escala Digital. Todos os direitos reservados.
```

- Link: `https://almeidaescaladigital.com/` (`target="_blank" rel="noopener"`)
- Estilo: cor de destaque secundária do projeto (no Carlos Nassif: `text-sand-accent`), underline discreto, hover muda para `clinical-white`.

---

## 15. Identidade visual por cliente

Mantida em **`design.md`** na raiz do projeto. Inclui:

- **Paleta** (primary, secondary, accent, neutros, surface variants) com nomes Tailwind-friendly que o `tailwind.config` inline registra
- **Combinação tipográfica** (display + body, com pesos exatos carregados via Google Fonts)
- **Estilo geral** (clinical / premium / playful / institucional / luxo / corporativo etc.)
- **Logo** (variações: full, icon-only, text-only) com regras de uso
- **Tom de marca** (formal, casual, autoridade, próximo, técnico, etc.)
- **Imagens de referência** fornecidas pelo cliente
- **Regras específicas** (ex.: "atende só adultos" — virou nota cultural no Sobre do Carlos Nassif)

`design.md` é por cliente. `landing-patterns.md` (este arquivo) é o padrão da agência. Os dois andam juntos no projeto.

### Template mínimo de `design.md`

```markdown
# Identidade Visual — <Cliente>

## Paleta

| Token | Hex | Uso |
|---|---|---|
| primary | #... | Headlines, textos importantes |
| secondary | #... | Texto body padrão |
| accent | #... | CTAs, highlights, sand/gold tone |
| navy-deep | #... | Backgrounds escuros, header em alguns layouts |
| clinical-white | #ffffff | Texto sobre escuro, surfaces claras |
| surface | #... | Background padrão da página |
| ... | ... | ... |

## Tipografia

- **Display:** <fonte>, pesos <X, Y>
- **Body:** <fonte>, pesos <X, Y, Z>
- Carregamento: Google Fonts com preconnect

## Tom

<frase>...

## Logos

- `logo-full.png` (versão para footer)
- `logo-icon.png` (ícone para header)
- `logo-text.png` (somente texto, raramente usado)

## Regras culturais

- ...
```

---

## 16. Performance e acessibilidade

- Fontes via Google Fonts com `preconnect`
- Iframes (mapa) com `loading="lazy"`; imagens fora do hero também
- Sem build = sem bundle pesado. Tailwind CDN tem overhead aceitável nessa fase
- Alvos Lighthouse: **Performance ≥ 85, Accessibility ≥ 95**
- `alt` text em toda imagem informativa; `aria-hidden="true"` nos decorativos
- Links externos com `target="_blank" rel="noopener"`
- Contraste navy/branco passa AA
- Respeitar `prefers-reduced-motion` em TODAS as animações (GSAP, text-trace, mobile menu)

---

## 17. Gotchas e armadilhas conhecidas

Lições aprendidas que economizam horas em projetos futuros.

### 17.1 Comentários CSS com caracteres especiais quebram parsing

Browsers em alguns contextos (especialmente quando o CSS é servido sem `charset=utf-8` no Content-Type) tratam comentários multilinha com acentos, em-dashes (`—`) e backticks como inválidos e **descartam silenciosamente as regras que seguem**. Sintoma: regras escritas no arquivo, mas `document.styleSheets[...].cssRules` não as contém.

**Solução:** mantenha comentários CSS curtos, em uma única linha, sem caracteres especiais. Use ASCII puro nos comentários (sem `—`, `é`, `ã`, `ç`, backticks).

```css
/* Bom: ASCII puro, uma linha */
.foo { ... }

/* Ruim: pode quebrar parser */
/* Implementacao do efeito X — usando `currentColor` para herança */
```

### 17.2 `[data-anim]` global rule precisa de override pra novos valores

A regra global `[data-anim] { opacity: 0; }` no `styles.css` força invisibilidade a TODOS os `[data-anim="*"]`. Quando adicionar um novo valor (ex.: `[data-anim="text-trace"]`), adicione override:

```css
[data-anim="text-trace"] {
  opacity: 1;
  will-change: auto;
  transform: none;
}
```

Caso contrário o elemento fica permanentemente invisível.

### 17.3 Cache do browser segura .css/.js sem query string

Mesmo durante dev local com Python `http.server`, navegadores cacheiam agressivamente CSS e JS por path. Sem `?v=N` no link, mudanças não aparecem até hard-reload. Bumpe a versão a cada edit em arquivos compartilhados.

### 17.4 GSAP transforms iniciais (`translateX(±40px)`) causam overflow horizontal mobile

Estados iniciais como `[data-anim="about-text"] { transform: translateX(40px); }` empurram conteúdo pra fora do viewport antes da animação rodar. No mobile, isso vira scrollbar horizontal e uma "barra branca" no lado direito do site.

**Solução:** aplique `overflow-x: clip` em `html` e `body`. `clip` é preferível a `hidden` porque não cria contexto de scroll — `position: sticky` da nav continua funcionando.

```css
html, body {
  overflow-x: hidden;
  overflow-x: clip;
}
```

### 17.5 IntersectionObserver com `intersectionRatio >= 0.5` tem zona morta

Se você usa `if (ratio >= 0.5) start(); else if (ratio === 0) stop();`, qualquer valor entre 0 e 0.5 cai num else-if vazio. O sweep/trace não dispara.

**Solução:** use `isIntersecting` direto:

```js
new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) start();
    else stop();
  });
}, { threshold: 0 });
```

### 17.6 GSAP `yoyo: true, repeat: -1` em transform captura o estado inicial

Se você fizer pulse loop com GSAP num elemento que tem `transform: translateY(120%)` no CSS (estado inicial oculto), o GSAP captura esse valor como ponto de partida e segura como inline style. Resultado: o elemento permanece deslocado mesmo depois de adicionar a classe que deveria revelar.

**Solução:** não use GSAP repeating loops em `transform` quando o CSS controla o transform via classe. Mantenha pulse/scale loops em propriedades dedicadas (ex.: box-shadow, filter), ou em elementos sem transform CSS-controlado.

### 17.7 `currentColor` se auto-referencia em `color: transparent` final

Quando o estado final do text-trace outline tem `color: transparent`, qualquer `-webkit-text-stroke: 0.04em currentColor` resolve `currentColor` para `transparent` — stroke some.

**Solução:** capture a cor via `getComputedStyle(el).color` ANTES de modificar o DOM e armazene em CSS variable (`--trace-color`). Use a variable no stroke do estado final.

### 17.8 Cada char em `inline-block` quebra palavras em qualquer ponto

Spans `display: inline-block` são tratados como tokens independentes pelo line-break do browser. Texto cascateado caractere-a-caractere vira "hist | ória" no final da linha.

**Solução:** envolva caracteres em wrappers `.trace-word` (uma por palavra) com `white-space: nowrap`. O browser só quebra no whitespace entre palavras.

---

## 18. Checklist de substituições por projeto

> **Briefing do cliente:** colete dados via `client-briefing-template.md` antes de iniciar. Copie para cada projeto novo.

Marcar com `<!-- TODO -->` no HTML enquanto não estiverem confirmados:

- [ ] Nome completo do profissional
- [ ] Especialidade(s) / serviços
- [ ] CRM / OAB / CAU / registro profissional aplicável
- [ ] Telefone fixo do estabelecimento
- [ ] WhatsApp comercial (verificar número exato)
- [ ] E-mail oficial
- [ ] Endereço completo + CEP
- [ ] Horário de atendimento
- [ ] Fotos profissionais (retrato, espaço, equipamento)
- [ ] Foto de fundo da hero
- [ ] Logos (full, icon, text) em PNG transparente
- [ ] Links sociais reais (`@usuario`)
- [ ] Conteúdo do blog (quando aplicável)
- [ ] Texto de bio + manifesto/quote
- [ ] Coordenadas exatas do mapa (Google Maps embed)
- [ ] Lista de planos / convênios atendidos (se aplicável)
- [ ] Faixa etária / restrições culturais (ex.: "atende só adultos")
- [ ] Página 404 (`404.html`) criada por último, reusando a identidade do site (ver §5)

---

## 19. Setup de projeto novo — passo a passo

1. **Clone do template:** `git clone <repo-template-com-este-arquivo> <novo-cliente>`
2. **Limpe assets:** remova `images/`, `assets/images/*.png` específicos do cliente anterior; mantenha apenas o template do `landing-patterns.md`, `design.md` vazio, `CLAUDE.md`, e os ícones genéricos (`whatsapp-icon.png`, `instagram-icon.png`).
3. **Renomeie / crie:**
   - `README.md` — descritivo do projeto específico
   - `design.md` — preencha conforme §15 com a paleta e tipografia do novo cliente
   - `CLAUDE.md` — uma linha:
     ```
     Siga as regras em landing-patterns.md (importado deste repositório).
     ```
4. **Receba do cliente:** logos em PNG transparente, foto profissional, fotos do espaço, briefing de tom de marca, redes sociais ativas.
5. **Em `index.html`:**
   - Substitua nome, especialidade, CRM/OAB nos selos
   - Troque as cores do `tailwind.config` inline pelas do `design.md`
   - Troque as URLs do Google Fonts pelas tipografias do `design.md`
   - Substitua `assets/images/logo-*.png`
   - Substitua textos de bio, quote, FAQ
   - Atualize todos os `wa.me/55...` para o número certo do cliente
   - Atualize endereço e Maps embed
6. **Em `styles.css`:**
   - Atualize cor de footer-logo, social-mask defaults, sand-accent overrides
   - Não mexa em: `.trace-char`, `.sweep-*` (se houver), comportamento de nav, splash do menu mobile, FAB/sticky bar
7. **Em `main.js`:**
   - Geralmente não precisa mexer. As constantes do nav (`EXIT_ZONE`, `UP_REVEAL_THRESHOLD`) raramente mudam.
8. **Crie a página 404 (`404.html`):** só agora, com toda a estrutura do site pronta. Reusa o `<head>` (fonts, Tailwind CDN + config, `styles.css`), fundo escuro, imagem temática em destaque full-screen, "Erro 404" + descrição curta + botão de retorno (`href="/"`). Sem `main.js`. Crédito Almeida Escala obrigatório. Detalhes e gotchas em §5.
9. **Teste local:** `python -m http.server 9123 --directory .` e abra `http://localhost:9123/index.html` (confira também `/404.html`).
10. **Valide em mobile (320, 360, 390, 414, 480) e desktop (1280, 1440)** com Playwright ou DevTools responsive mode. Confira que não há overflow horizontal, menu mobile abre com clip-path splash, FAB não sobrepõe a sticky bar, text-trace dispara apenas uma vez ao entrar no viewport.
11. **Deploy** em Vercel ou Netlify (drag-and-drop da pasta funciona).

---

## 20. Arquivos `.md` a manter no template

Quando exportar este template para criar um site novo, levar **todos os arquivos abaixo**:

| Arquivo | Propósito | Status no novo projeto |
|---|---|---|
| `landing-patterns.md` | Padrões da agência (este arquivo) | **Copiar igual.** Atualize só se aprender algo novo que mereça virar padrão. |
| `design.md` | Identidade visual do cliente | **Reescrever do zero** com paleta/tipografia/tom novo. |
| `CLAUDE.md` | Carrega o landing-patterns no início da sessão Claude | **Copiar a linha:** `Siga as regras em landing-patterns.md (importado deste repositório).` |
| `README.md` | Descritivo do projeto (objetivo, pastas, contatos, deploy) | **Adaptar** com o nome e particularidades do cliente novo. |
| `.gitignore` | Ignora `.playwright-mcp/`, screenshots de validação, etc. | **Copiar igual.** |

### Memória persistente do Claude (opcional)

Se você quer manter feedback persistente entre projetos (ex.: "respostas em PT-BR"), o Claude tem um sistema de memória em:

```
C:\Users\<user>\.claude\projects\<project-slug>\memory\
├── MEMORY.md
└── feedback_*.md / project_*.md / user_*.md / reference_*.md
```

Esse diretório é **por projeto**. Cada projeto novo começa do zero — se quiser herdar memórias antigas, copie os `.md` desse diretório para o novo projeto manualmente OU mantenha a regra escrita no `landing-patterns.md` (que é lido toda sessão via CLAUDE.md).

### Sobre a regra de idioma persistir entre projetos

**Pergunta:** "Só com o `.md` exportado entre os projetos, a regra de prompts EN → resposta PT-BR passa a ser usada em todos os projetos?"

**Resposta:** Sim, **desde que o `CLAUDE.md` na raiz referencie `landing-patterns.md`**. O Claude lê automaticamente todo `CLAUDE.md` da raiz a cada sessão. A linha:

```
Siga as regras em landing-patterns.md (importado deste repositório).
```

…faz o Claude carregar este arquivo como contexto inicial, incluindo a §1 (Idioma e comunicação). Recomendado para todo projeto novo.
