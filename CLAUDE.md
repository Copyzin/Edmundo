# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Antes de qualquer ação em cada sessão: leia `landing-patterns.md` e `design.md` integralmente. Toda resposta ao operador deve ser em **português do Brasil**, mesmo que o prompt chegue em inglês.

---

## Comandos

**Servidor local de desenvolvimento:**
```
python -m http.server 9123 --directory .
```
Acesse em `http://localhost:9123/index.html`. Não há build — servir os arquivos estáticos é suficiente.

**Validação de viewport** (Playwright ou DevTools responsive):
Testar em: 320, 360, 390, 414, 480px (mobile) e 1280, 1440px (desktop).
Checar: ausência de overflow horizontal, menu mobile com clip-path splash, FAB não sobrepõe sticky bar, text-trace dispara uma vez por sessão.

**Cache busting obrigatório a cada edição de CSS/JS:**
```html
<link rel="stylesheet" href="assets/css/styles.css?v=N">
<script src="assets/js/main.js?v=N" defer></script>
```
Bumpe `N` a cada mudança. Sem isso, o browser reutiliza versão antiga.

---

## Stack e estrutura

Sem build. Sem Node. Sem framework.

| Camada | Escolha |
|---|---|
| HTML | HTML5 estático (`index.html`, `404.html`) |
| CSS | Tailwind via CDN + `tailwind.config` inline + `assets/css/styles.css` |
| JS | Vanilla + GSAP 3 + ScrollTrigger via CDN |
| Deploy | Vercel / Netlify (drag-and-drop da pasta) |

Estrutura de arquivos:
```
<projeto>/
├── index.html
├── 404.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   └── images/        ← logos, ícones, fotos do cliente
├── images/            ← assets originais entregues pelo cliente
├── landing-patterns.md
├── design.md
└── CLAUDE.md
```

---

## Arquitetura big picture

### Separação de responsabilidades

- **`landing-patterns.md`** — padrões reutilizáveis da agência (comportamentos, animações, mecânicas). Não mexer sem razão: é o DNA do produto.
- **`design.md`** — identidade visual do cliente atual (paleta, tipografia, logos, tom). Tudo que muda por cliente vive aqui.
- **`index.html`** — o `tailwind.config` inline registra os tokens do `design.md`; substituir cores e fontes aqui ao trocar de cliente.
- **`assets/css/styles.css`** — extensões do Tailwind e estados iniciais das animações. A regra global `[data-anim] { opacity: 0 }` torna todos os elementos animáveis invisíveis até o GSAP agir. Qualquer novo valor `data-anim` precisa de um override explícito de `opacity: 1` neste arquivo.
- **`assets/js/main.js`** — inicialização GSAP + ScrollTrigger, comportamento do header (exit zone + threshold reveal), menu mobile, sticky bar, FAB, text-trace engine, galeria com loop infinito.

### Sistema de animação

Os elementos entram via `[data-anim="nome"]`. O estado inicial (translate + opacity 0) fica em `styles.css`; o reveal é disparado por GSAP ScrollTrigger com `start: 'top 85%'`. Fallback global: se GSAP não estiver disponível ou `prefers-reduced-motion` for ativo, a classe `reveal-immediate` é adicionada ao `<html>` e todos os `[data-anim]` aparecem imediatamente.

O **Text Trace** é um engine separado dentro do `main.js` que fragmenta parágrafos `[data-anim="text-trace"]` em `<span>` por caractere e anima via CSS keyframes com `IntersectionObserver`. Dispara uma única vez por sessão (para após o primeiro trigger).

### Header scroll-linked

Duas fases controladas por `scroll` listener no `main.js`:
- **Dentro da hero** (últimos `EXIT_ZONE = 220px`): exit proporcional sem CSS transition — o scroll é a animação.
- **Fora da hero**: header oculta com CSS transition. Só reaparece após `UP_REVEAL_THRESHOLD = 60px` acumulados de scroll-up contínuo.

### Mobile: sticky bar + FAB

A sticky bar aparece quando `scrollY > 55% da altura da hero`. O FAB aparece junto. Ambos somem quando o menu mobile abre (`body.menu-open`). Posicionamento do FAB: no mobile, `bottom = altura_sticky_bar + right` (referência é o topo da sticky bar, não a borda da tela).

**Nunca** use `gsap yoyo: true, repeat: -1` em `transform` no FAB — captura o `translateY(120%)` inicial como inline style e trava o elemento deslocado.

---

## Regras que não mudam por cliente

1. WhatsApp é o canal primário. Sem formulário (a não ser que o cliente peça explicitamente).
2. Crédito "Site desenvolvido por Almeida Escala Digital" no rodapé é obrigatório — link `https://almeidaescaladigital.com/`.
3. Comportamento do header (exit zone + threshold reveal) e animação do menu mobile (clip-path circle splash) são assinatura da agência — não alterar.
4. `html, body { overflow-x: clip }` sempre presente para conter transforms iniciais do GSAP.
5. Comentários CSS: ASCII puro, uma linha. Caracteres acentuados ou em-dashes em comentários multilinha quebram o parser silenciosamente.

---

## O que muda por cliente

Paleta e tipografia (`design.md` + `tailwind.config` inline), logos, conteúdo textual, URLs de WhatsApp/redes sociais, endereço, mapa embed, quais seções incluir. Detalhes completos em `landing-patterns.md §4`.

---

## Referência de padrões reutilizáveis

Ver `landing-patterns.md` para snippets prontos de: text-trace engine, header scroll behavior, menu splash CSS/JS, sticky bar + FAB, galeria com loop infinito, social masks CSS, frame editorial grid (Titan-style), página 404, e checklist completo de substituições por projeto (`§18`).

Ver `whatsapp-bubble-button.md` para o componente FAB verde com chat de FAQ e teaser de 10s.

Ver `noise effect.md` para o efeito film grain via `feTurbulence` SVG inline.
