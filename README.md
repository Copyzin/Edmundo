# Edmundo Nejm Jr. Advocacia — site

Landing estática (HTML5 + Tailwind + Vanilla JS + GSAP) do escritório Edmundo Nejm Jr. Advocacia.
Site bilíngue (PT/EN), deploy estático (Vercel / Hostinger).

> ⚠️ **Mudança importante de fluxo (jun/2026):** o Tailwind **deixou de ser carregado via CDN** e passou a ser **pré-compilado** para `assets/css/tw.css`. Isso exige um passo de build local (veja abaixo). O motivo foi performance: o CDN baixava ~127 KB de JS e compilava o CSS no navegador a cada visita, o que travava o carregamento no mobile.

---

## Comandos

### Build (obrigatório após mexer em classes Tailwind)

```bash
npm install        # só na primeira vez (ou após clonar / dar pull)
npm run build:css  # gera assets/css/tw.css (minificado)
```

`build:css` roda o Tailwind CLI varrendo todo `**/*.html` e `assets/js/**/*.js`, e regenera o `tw.css` com apenas as classes realmente usadas.

| Comando | O que faz |
|---|---|
| `npm install` | Instala o Tailwind (devDependency, fixado em `3.4.17`). Uma vez por máquina/clone. |
| `npm run build:css` | **Gera/atualiza `assets/css/tw.css`.** Rode sempre que adicionar ou mudar uma classe Tailwind no HTML/JS. |
| `npm run watch:css` | Modo desenvolvimento: reconstrói o `tw.css` automaticamente a cada salvamento. |
| `npm run serve` | Sobe um servidor estático local em `http://localhost:9123` (via `npx serve`). |

> Alternativa de servidor local sem Node: `python -m http.server 9123 --directory .`

### Quando rodar o build

- **Adicionou/alterou uma classe Tailwind** (`flex`, `grid`, `md:...`, `bg-ink`, etc.) em qualquer HTML ou JS → rode `npm run build:css`.
- **Só mexeu em `assets/css/styles.css`, conteúdo de texto, ou JS sem classe nova** → **não** precisa rebuildar o CSS (mas veja cache-busting abaixo).

Por que isso importa: não existe mais compilação no navegador. Se a classe nova não estiver no `tw.css` gerado, ela **simplesmente não aplica**. Classes montadas dinamicamente por concatenação de string no JS não são detectadas pelo scanner — prefira classes literais.

---

## Cache-busting (obrigatório a cada edição de CSS/JS)

O `.htaccess`/host cacheia CSS/JS por 1 ano (`immutable`). Para o browser pegar a versão nova, **bumpe o `?v=N`** no `<link>`/`<script>` correspondente, em **todos** os HTML que o referenciam:

```html
<link rel="stylesheet" href="/assets/css/tw.css?v=2">
<link rel="stylesheet" href="assets/css/styles.css?v=26">
<script src="assets/js/main.js?v=24" defer></script>
```

São 17 arquivos HTML (home + `/blog` + 14 artigos PT/EN + `404.html`). Mantenha os números consistentes por arquivo.

---

## Deploy

O host (Vercel/Hostinger) **serve arquivos estáticos e NÃO roda build**. Portanto:

1. Rode `npm run build:css` **localmente**.
2. Faça commit/upload do `assets/css/tw.css` **já gerado** junto com o resto.
3. `node_modules/` é ignorado (`.gitignore`) e não vai para produção.

Config de URLs limpas (`/blog/` em vez de `/blog/index.html`) e `404.html` ficam em `vercel.json` (Vercel) e `.htaccess` (Apache/Hostinger).

### Estrutura no Hostinger (`public_html/`)

O domínio de produção é **`nejmadvocacia.com.br`**. No Hostinger, o site é servido de Apache e a raiz pública do domínio principal é a pasta **`public_html/`**. O conteúdo da pasta local do projeto é copiado **1:1 para dentro de `public_html/`** — sem subpasta. Isso é obrigatório: o site usa caminhos absolutos (`/assets/...`, `/blog/...`), então ele **precisa** estar na raiz do domínio, não em `public_html/algum-subdiretorio/`.

Como fica no servidor:

```
public_html/                     ← raiz do dominio (https://nejmadvocacia.com.br/)
├── .htaccess                    ← redirect HTTPS, cache, gzip, ErrorDocument 404 (arquivo OCULTO)
├── index.html
├── 404.html
├── site.webmanifest, favicon.*, apple-touch-icon.png, icon-*.png
├── blog/
│   ├── index.html               ← /blog/  (URL limpa via DirectoryIndex do Apache)
│   ├── <slug>/index.html        ← /blog/<slug>/   (artigos PT)
│   └── en/<slug>/index.html     ← /blog/en/<slug>/ (artigos EN)
└── assets/
    ├── css/  → tw.css (gerado), styles.css
    ├── js/   → main.js, posts.js, blog-render.js, i18n.*.js
    └── images/ → logo-full.png, icones, etc.
```

As URLs limpas (`/blog/`, `/blog/<slug>/`) funcionam **nativamente** no Apache porque cada rota é uma pasta com `index.html` (o `DirectoryIndex index.html` do `.htaccess` resolve). Não depende do `vercel.json` — esse é só para o deploy na Vercel.

**O que SOBE para `public_html/`:** todo o HTML, `assets/` (incluindo o `tw.css` **já gerado**), `blog/`, favicons/manifest e o **`.htaccess`**.

**O que NÃO sobe** (são só de build/dev/docs local): `node_modules/`, `package.json`, `package-lock.json`, `tailwind.config.js`, `tailwind.input.css`, `.diagnostics/`, `pagespeed.js`, e os `*.md` (`README.md`, `CLAUDE.md`, `design.md`, `landing-patterns.md`, etc.). Eles não quebram nada se subirem, mas são peso morto e expõem documentação interna — prefira não enviar.

### Como atualizar o site no Hostinger

Sempre rode `npm run build:css` **antes** (e bumpe o `?v=N` se mexeu em CSS/JS). Depois, use um destes métodos:

1. **hPanel → File Manager** (mais simples para poucos arquivos): entre em `public_html/`, faça upload dos arquivos alterados sobrescrevendo. Para uma atualização grande, suba um `.zip` da pasta e use "Extract" dentro de `public_html/`. Ative "mostrar arquivos ocultos" para ver/atualizar o `.htaccess`.
2. **FTP/SFTP** (FileZilla): pegue host/usuário/senha em **hPanel → Files → FTP Accounts**, conecte e arraste os arquivos para `public_html/`. Marque "mostrar arquivos ocultos" no cliente FTP para enviar o `.htaccess`.
3. **Git** (se o repositório estiver conectado em **hPanel → Advanced → GIT**): faça push para o branch configurado e use "Deploy" no painel. Lembre que o `tw.css` precisa estar **commitado já gerado** (o Hostinger não roda `npm run build:css`).

Após o upload, valide acessando uma URL inexistente (deve cair no `404.html` com status 404) e confira o header/dropdown, troca PT/EN e o WhatsApp.

> Observação: o acima descreve o layout padrão do **domínio principal** em `public_html/`. Se em algum momento o site for movido para um **subdomínio** ou **domínio adicional (addon)**, a raiz pode ser outra pasta (ex.: `public_html/<subdominio>/` ou um diretório próprio) — confirme em hPanel → Files antes de subir.

---

## Estrutura

```
Edmundo/
├── index.html, 404.html
├── blog/                      ← lista + artigos (PT em /blog/<slug>/, EN em /blog/en/<slug>/)
├── assets/
│   ├── css/
│   │   ├── tw.css             ← GERADO pelo build (Tailwind). Não editar à mão.
│   │   └── styles.css         ← CSS custom da agência (editar aqui). CSS puro, sem @apply.
│   ├── js/                    ← main.js, posts.js, blog-render.js, i18n.*.js
│   └── images/                ← logos, ícones (logo-full.png otimizado; .original.png = backup)
├── tailwind.config.js         ← config do build (tokens espelham design.md)
├── tailwind.input.css         ← entrada do build (@tailwind base/components/utilities)
├── package.json               ← scripts de build
├── landing-patterns.md, design.md, CLAUDE.md
└── .htaccess, vercel.json
```

`tw.css` (Tailwind base + utilities) carrega **antes** de `styles.css` em todo HTML, então as regras custom do `styles.css` continuam tendo a última palavra na cascata — mesmo comportamento que o CDN tinha.

---

## Otimizações de performance aplicadas (jun/2026)

Estado: feitas e verificadas (sem regressão visual). Pontos de atenção para manutenção:

- **Tailwind pré-compilado** (este README). CDN removido.
- **`logo-full.png`**: reduzido de 1938×724/232 KB para 540×202/14 KB (paleta indexada). O original está em `assets/images/logo-full.original.png` (backup; pode remover).
- **Material Symbols (ícones) com subset por `icon_names`** na URL do Google Fonts (carregava a fonte inteira de ~347 KB; agora ~3 KB). ⚠️ **Ao usar um ícone novo, adicione o nome dele ao parâmetro `icon_names=...`** no `<head>` de todos os HTML, senão o ícone aparece quebrado.
- **Google Fonts de texto não-bloqueante** (`rel="preload"` + `media="print" onload="this.media='all'"` + `<noscript>`). `display=swap` mantém o estado final idêntico.

---

## Idioma e regras da agência

Toda comunicação e documentação em **português do Brasil**. As regras que não mudam por cliente (WhatsApp primário, crédito Almeida Escala Digital no rodapé, comportamento de header/menu, `overflow-x: clip`, comentários CSS em ASCII) estão em `CLAUDE.md` e `landing-patterns.md`. Identidade visual do cliente em `design.md`.
