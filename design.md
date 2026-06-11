# Identidade Visual — Marca Jurídica

Cliente: **Edmundo Nejm Jr. Advocacia**  
Área de atuação: **Jurídica / Advocacia / Consultoria Legal**  
Objetivo do projeto: **Transmitir confiança, sobriedade e identidade visual de forma orgânica, para que possíveis clientes se sintam seguros em entrar em contato e confiar no trabalho do profissional.**

Tom geral: **jurídico institucional premium**. A marca deve comunicar elegância, seriedade e confiabilidade sem parecer distante ou excessivamente tradicional. A estética deve equilibrar presença clássica, organização visual e minimalismo contemporâneo, criando uma experiência sólida, limpa e profissional.

Descrição da marca: **uma marca jurídica elegante, sóbria e confiável, com estética clássica, minimalista e institucional.**

---

## 1. Paleta

Paleta oficial informada pelo cliente:

| Token | Hex | Uso recomendado |
|---|---:|---|
| `black-institutional` | `#171617` | Fundo principal escuro, header, footer, áreas de autoridade e contraste máximo |
| `gray-graphite` | `#404040` | Textos secundários, bordas discretas, cards escuros, estados neutros |
| `blue-legal` | `#04576E` | Cor institucional principal, CTAs, links, ícones, destaques de confiança |
| `ivory-light` | `#E2EBD3` | Fundo claro, textos sobre escuro, superfícies suaves e áreas de respiro |
| `red-accent` | `#C4081A` | Destaques pontuais, alertas, microdetalhes e marcações de ação com alta hierarquia |

### Direção de uso da paleta

A composição visual deve priorizar uma sensação **orgânica, confiável e institucional**:

| Proporção | Cores | Função |
|---|---|---|
| 60% | `#171617` + `#E2EBD3` | Base visual: contraste, legibilidade, elegância e sobriedade |
| 30% | `#04576E` + `#404040` | Identidade institucional, estrutura, navegação, cards e elementos de apoio |
| 10% | `#C4081A` | Ênfase controlada, detalhes estratégicos e chamadas de atenção |

O azul `#04576E` deve ser a cor de maior protagonismo depois da base escura/clara. Ele transmite confiança, estabilidade e profissionalismo.  
O vermelho `#C4081A` não deve competir com o azul. Usar apenas em detalhes, separadores, hover states discretos, pequenas linhas, marcadores ou pontos de destaque.

### Aplicações práticas

| Elemento | Cor principal | Observação |
|---|---:|---|
| Background escuro | `#171617` | Usar em hero, header, footer e seções de autoridade |
| Background claro | `#E2EBD3` | Usar em blocos institucionais, sobre, cards e leitura longa |
| Títulos em fundo claro | `#171617` | Garantir contraste forte e aparência premium |
| Títulos em fundo escuro | `#E2EBD3` | Manter elegância e alta legibilidade |
| Texto secundário | `#404040` | Usar para descrições e informações complementares |
| Botões principais | `#04576E` | CTA institucional, confiável e discreto |
| Botões secundários | Transparente com borda `#E2EBD3` ou `#04576E` | Evitar excesso de botões preenchidos |
| Detalhes e acentos | `#C4081A` | Usar com muita moderação |

---

## 2. Tipografia

A tipografia oficial deve unir a personalidade clássica da logo com uma base moderna, legível e institucional. A logo anexada apresenta uma construção **serifada clássica, elegante, com alto contraste entre hastes grossas e finas, uso de caixa alta/versalete e espaçamento amplo entre letras**. Essa característica deve ser preservada como assinatura visual da marca.

### Fontes principais definidas

| Família | Uso recomendado | Direção visual |
|---|---|---|
| **Fonte da logo / Serifada institucional** | Nome da marca, hero display, títulos especiais e citações institucionais | Clássica, jurídica, elegante, com alto contraste e espaçamento refinado |
| **TT Firs Neue** | Títulos de seção, subtítulos fortes, navegação e botões | Moderna, geométrica, firme e sofisticada |
| **TT Interphases** | Texto corrido, descrições, cards, labels, formulários e microcopy | Neutra, limpa, legível e funcional |

### Fonte extraída visualmente da logo

A imagem da logo **Edmundo Nejm Jr. Advocacia** usa uma fonte com aparência próxima de uma **serifada romana/classicista de alto contraste**, semelhante ao universo de fontes como **Didot, Bodoni, Cormorant Garamond, Cinzel, Trajan-style ou serifas editoriais de luxo**.

Não é possível garantir o nome exato da fonte apenas pela imagem rasterizada, mas a direção visual identificada é clara:

- Letras em caixa alta com presença clássica.
- Alto contraste entre traços finos e grossos.
- Serifas elegantes e discretas.
- Espaçamento largo entre caracteres.
- Sensação institucional, jurídica e premium.
- Excelente compatibilidade com fundo claro `#E2EBD3` e detalhes em azul `#04576E`.

### Hierarquia tipográfica recomendada

| Camada | Fonte | Uso |
|---|---|---|
| **Logo / Marca** | Fonte serifada da logo ou equivalente visual | Aplicação exclusiva da identidade principal |
| **Display institucional** | Serifada da logo, ou alternativa próxima | Frases de impacto no hero e títulos muito especiais |
| **Headlines** | TT Firs Neue | Títulos de seção, chamadas fortes e navegação premium |
| **Body** | TT Interphases | Parágrafos, descrições, textos de apoio e leitura contínua |
| **Labels / Botões** | TT Firs Neue ou TT Interphases Medium | CTAs, menus, categorias e pequenas informações |

### Recomendação de uso entre as fontes

- A **fonte da logo** deve ser usada com moderação, principalmente em momentos de alta hierarquia. Ela cria reconhecimento e transmite tradição.
- A **TT Firs Neue** deve trazer o aspecto contemporâneo e institucional, evitando que o site pareça antigo ou excessivamente clássico.
- A **TT Interphases** deve garantir clareza, conforto de leitura e boa experiência em dispositivos móveis.
- Evitar usar a fonte serifada da logo em textos longos, botões pequenos ou parágrafos.
- Usar tracking maior em textos curtos e institucionais, especialmente em labels e palavras como `ADVOCACIA`, `ATUAÇÃO`, `SOBRE` e `CONTATO`.

### Carregamento recomendado das fontes

Como **TT Interphases** e **TT Firs Neue** são fontes externas/comerciais, o ideal é usar arquivos locais licenciados em `.woff2` dentro do projeto.

Pasta sugerida:

```text
assets/fonts/
```

Exemplo de configuração CSS:

```css
@font-face {
  font-family: 'TT Interphases';
  src: url('/assets/fonts/TT-Interphases-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'TT Interphases';
  src: url('/assets/fonts/TT-Interphases-Medium.woff2') format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'TT Firs Neue';
  src: url('/assets/fonts/TT-Firs-Neue-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'TT Firs Neue';
  src: url('/assets/fonts/TT-Firs-Neue-DemiBold.woff2') format('woff2');
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}
```

> Ajustar os nomes dos arquivos conforme os arquivos reais entregues/licenciados pelo cliente.

### Fallbacks recomendados

```css
:root {
  --font-logo: 'Cormorant Garamond', 'Cinzel', 'Times New Roman', serif;
  --font-heading: 'TT Firs Neue', 'Montserrat', 'Inter', Arial, sans-serif;
  --font-body: 'TT Interphases', 'Inter', 'Montserrat', Arial, sans-serif;
}
```

### Escala recomendada

| Token | Tamanho | Fonte | Uso |
|---|---:|---|---|
| `display-lg` | 68px desktop / 42px mobile | Serifada da logo ou TT Firs Neue | Hero e assinatura institucional |
| `headline-md` | 38px desktop / 30px mobile | TT Firs Neue | Títulos de seção |
| `title-sm` | 20px | TT Firs Neue | Títulos de cards |
| `body-lg` | 18px | TT Interphases | Subtítulos e textos de apoio |
| `body-base` | 16px | TT Interphases | Texto padrão |
| `label-caps` | 12px | TT Firs Neue | Eyebrows, categorias e navegação curta |
| `button-text` | 14px | TT Firs Neue | Botões e links de ação |

### Direção tipográfica final

A identidade deve parecer **clássica na marca, moderna na interface e clara na leitura**. O resultado esperado é um equilíbrio entre tradição jurídica e experiência digital contemporânea.


---

## 3. Logos e ativos visuais

A logo anexada apresenta a marca **Edmundo Nejm Jr. Advocacia** com uma composição clássica, horizontal e institucional. A assinatura visual é formada por:

- Nome principal em serifada elegante, com letras grandes e espaçadas.
- Palavra `ADVOCACIA` em caixa alta, com tracking amplo e cor azul institucional.
- Elemento gráfico curvo em azul `#04576E`, criando movimento sutil e identidade orgânica.
- Fundo claro próximo de `#E2EBD3`, reforçando sofisticação e sobriedade.

### Direção extraída da logo

A logo transmite uma estética **jurídica clássica, minimalista e confiável**. O desenho curvo inferior deve ser tratado como elemento de identidade, podendo inspirar linhas divisórias, microinterações, separadores de seção e detalhes decorativos no site.

### Arquivos esperados

Pasta sugerida: `assets/images/`

- `logo-full.png` - versão completa com nome, subtítulo e curva institucional.
- `logo-horizontal.png` - versão horizontal otimizada para header.
- `logo-icon.png` - monograma ou símbolo reduzido, caso exista ou seja criado.
- `logo-text.png` - versão somente texto, se necessário.
- `hero-portrait.png` ou `office-visual.png` - imagem principal do profissional, escritório ou elemento institucional.

### Regras de aplicação

- Em fundo claro, priorizar logo com texto em `#171617` e subtítulo/curva em `#04576E`.
- Em fundo escuro, criar versão alternativa em `#E2EBD3` com detalhes em `#04576E`.
- Manter bastante área de respiro, especialmente por ser uma logo horizontal e alongada.
- Não comprimir a logo para caber em espaços pequenos. Em mobile, usar versão simplificada ou apenas monograma.
- A curva azul pode ser reutilizada como inspiração visual, mas nunca deve virar excesso decorativo.
- O vermelho `#C4081A` não deve ser aplicado diretamente na logo, a menos que o cliente solicite uma variação específica.
- Evitar sombras fortes, brilhos exagerados, efeitos metálicos pesados ou contornos desnecessários.

### Uso da curva como assinatura visual

A curva azul da logo pode aparecer em:

- Separadores entre seções.
- Linha inferior de botões ou cards ativos.
- Detalhe sutil no hero.
- Divisor no footer.
- Máscaras ou linhas decorativas em baixa opacidade.

Essa aplicação ajuda a identidade visual aparecer de forma orgânica, sem depender da repetição constante da logo.


---

## 4. Estilo geral

O estilo visual deve ser **sóbrio, clássico, minimalista e institucional**, com acabamento moderno e refinado.

### Princípios visuais

- **Confiança primeiro:** a interface deve transmitir estabilidade antes de chamar atenção.
- **Organicidade:** a identidade visual deve aparecer de forma natural em botões, linhas, bordas, ícones e blocos, sem parecer forçada.
- **Minimalismo jurídico:** poucos elementos por seção, bastante respiro e hierarquia clara.
- **Elegância contida:** detalhes finos, bordas sutis, animações lentas e ausência de excesso visual.
- **Institucional premium:** layout bem alinhado, contraste forte e linguagem visual madura.

### Componentes

- Cards com bordas finas em `rgba(226, 235, 211, 0.12)` sobre fundo escuro.
- Cards claros com fundo `#E2EBD3` e texto `#171617`.
- Glass discreto apenas se não comprometer a leitura.
- Sombras suaves, sem aparência de template genérico.
- Linhas verticais ou horizontais finas em `#04576E` para reforçar estrutura.
- Pequenos detalhes em `#C4081A` para marcação, nunca como base visual.

### Animações

- Animações devem ser lentas, discretas e institucionais.
- Evitar movimentos elásticos, exagerados ou com aparência de entretenimento.
- Preferir fade-in, reveal vertical suave, line draw e transições de opacidade.
- Hover de botões deve ser elegante e previsível.
- Não usar partículas, neon intenso ou efeitos chamativos.

---

## 5. Tom de marca

A comunicação deve reforçar **autoridade, clareza e acolhimento profissional**. O visitante precisa sentir que está diante de uma marca confiável e preparada, sem que o texto pareça frio ou impessoal.

### Voz

- Profissional
- Clara
- Segura
- Sóbria
- Institucional
- Humana na medida certa

### Vocabulário

Priorizar palavras como:

- confiança
- segurança jurídica
- estratégia
- defesa
- orientação
- análise técnica
- responsabilidade
- ética
- acompanhamento
- solução
- transparência
- experiência

Evitar termos muito agressivos ou promessas absolutas, como:

- causa ganha
- garantia de resultado
- o melhor advogado
- solução imediata
- vitória certa
- especialista número um

### CTAs

Os CTAs devem ser diretos, mas não apelativos.

Boas opções:

- `Agendar atendimento`
- `Falar com o escritório`
- `Solicitar orientação jurídica`
- `Conhecer áreas de atuação`
- `Entrar em contato`
- `Ver localização`

Evitar:

- `Clique aqui`
- `Garanta agora`
- `Resolva hoje`
- `Não perca tempo`
- `Contrate já`

---

## 6. Regras culturais e de conteúdo

- Sem emojis nos textos institucionais.
- Sem linguagem sensacionalista.
- Sem promessas de resultado jurídico.
- Sem excesso de juridiquês em áreas voltadas ao público leigo.
- Explicar áreas de atuação de forma simples, mas mantendo autoridade técnica.
- Usar frases curtas em CTAs e navegação.
- Manter textos de apresentação com tom humano, confiável e seguro.
- Evitar blocos de texto muito longos na landing page.
- Usar prova de confiança de forma orgânica: experiência, método, áreas de atuação, localização, contato claro e apresentação profissional.

---

## 7. Estrutura visual recomendada para a landing page

### Hero

Objetivo: apresentar a marca com força, confiança e clareza.

Elementos recomendados:

- Logo ou nome da marca no topo.
- Headline forte com foco em confiança e segurança jurídica.
- Subtexto curto explicando atuação e abordagem.
- CTA principal em `#04576E`.
- CTA secundário com borda clara ou azul.
- Imagem institucional do advogado, equipe, escritório ou composição abstrata sóbria.

Direção visual:

- Fundo `#171617`.
- Texto principal `#E2EBD3`.
- Detalhes em `#04576E`.
- Acentos mínimos em `#C4081A`.

### Sobre

Objetivo: humanizar a marca e criar proximidade.

Conteúdo recomendado:

- Breve apresentação do profissional ou escritório.
- Explicação da forma de atendimento.
- Destaque para ética, clareza e acompanhamento.
- Fotografia profissional ou detalhe do ambiente de trabalho.

### Áreas de atuação

Objetivo: mostrar competência sem poluir a página.

Cards recomendados:

- Título da área.
- Descrição curta.
- Ícone linear.
- Pequeno marcador em azul institucional.
- Hover discreto com borda em `#04576E`.

### Método de atendimento

Objetivo: passar organização e previsibilidade.

Etapas sugeridas:

1. Primeiro contato
2. Análise do caso
3. Orientação estratégica
4. Acompanhamento

### Prova institucional

Objetivo: reforçar confiança sem parecer autopromoção exagerada.

Possíveis elementos:

- Registro profissional, se aplicável.
- Anos de experiência, se confirmado.
- Atuação por áreas.
- Localização física.
- Forma de atendimento.
- Links profissionais.

### Contato

Objetivo: facilitar ação sem pressionar.

Elementos recomendados:

- CTA para WhatsApp, telefone ou formulário.
- Endereço, se houver.
- Horário de atendimento, se houver.
- Mapa, se houver.
- Mensagem de reforço: atendimento claro, ético e responsável.

---

## 8. Dados de contato

Informações pendentes para preenchimento:

| Campo | Informação |
|---|---|
| Nome do advogado/escritório | Edmundo Nejm Junior Sociedade Individual de Advocacia |
| Número da OAB | `[preencher]` |
| WhatsApp | `(11) 99186-4862` — `https://wa.me/5511991864862` |
| Telefone | `(11) 99186-4862` |
| E-mail | edmundo@nejm.com.br |
| Endereço | Avenida Paulista, 1636, Conjunto 706, CEP 01310-200, São Paulo - SP |
| Instagram | `[preencher]` |
| LinkedIn | https://br.linkedin.com/in/edmundo-nejm-junior-lawyer |
| Google Maps | embed padrão (iframe) — endereço já confirmado |

Todos os CTAs de contato devem usar mensagens profissionais, curtas e respeitosas.

Exemplo de mensagem para WhatsApp:

```text
Olá, gostaria de solicitar uma orientação jurídica e entender melhor como funciona o atendimento.
```

---

## 9. Referências e imagens do cliente

Pasta sugerida: `images/` ou `assets/images/`

Arquivos esperados:

- `assets/images/logo-full.png` — versão completa da logo (footer)
- `assets/images/logo-icon.png` — versão reduzida ou monograma (header)
- `assets/images/logo-dark.png` — variação para fundos escuros `[pendente]`
- `assets/images/hero-portrait.png` — foto profissional do advogado `[pendente]`
- `assets/images/office.png` — foto do escritório `[pendente]`

### Direção para imagens

- Evitar imagens genéricas de martelo, balança ou tribunal usadas de forma clichê.
- Preferir escritório, textura de papel, livros, detalhes arquitetônicos, retratos profissionais e composições abstratas.
- Usar imagens com baixa saturação e contraste controlado.
- Aplicar overlays em `#171617` ou `#04576E` quando necessário para manter unidade visual.
- Garantir que as imagens pareçam reais, profissionais e coerentes com a marca.

---

## 10. Aplicação das assinaturas reutilizáveis

Padrões recomendados para este site:

| Padrão | Onde aplicar |
|---|---|
| **Header fixo com fundo translúcido** | Navegação principal, com transição após scroll |
| **Hero institucional escuro** | Primeira dobra com autoridade e confiança |
| **Botões pill minimalistas** | CTAs principais e secundários |
| **Cards de áreas de atuação** | Seção de serviços jurídicos |
| **Line details** | Separadores, divisores de seção e marcadores visuais |
| **Text reveal suave** | Títulos e blocos de apresentação |
| **Sticky contact bar mobile** | WhatsApp ou contato principal |
| **Footer institucional** | Logo, contato, links e crédito |

Padrões a evitar:

- Blog fake sem conteúdo real.
- Depoimentos fictícios.
- Números de experiência não confirmados.
- Animações chamativas.
- Excesso de vermelho.
- Ícones jurídicos clichês usados em excesso.
- Promessas jurídicas absolutas.

---

## 11. Checklist de coerência visual

Antes de finalizar o layout, validar:

- A marca transmite confiança nos primeiros 5 segundos?
- A paleta está sendo usada com predominância do escuro, off-white e azul?
- O vermelho aparece apenas como acento?
- Os CTAs parecem profissionais, não apelativos?
- A tipografia está elegante e legível?
- A página evita clichês jurídicos visuais?
- O conteúdo não promete resultados?
- O contato está fácil de encontrar?
- A identidade aparece de forma orgânica ao longo da página?
- O design parece institucional, minimalista e confiável?

---

## 12. Observações finais

Este `design.md` foi ajustado para uma marca jurídica com foco em confiança, sobriedade e identidade visual orgânica. A identidade deve convencer pelo equilíbrio: contraste elegante, linguagem clara, organização visual e detalhes institucionais bem distribuídos.

As próximas informações que melhorariam a precisão do arquivo são: área jurídica principal, número da OAB, canais de contato, arquivos oficiais da logo em PNG/SVG, arquivos licenciados das fontes TT Interphases e TT Firs Neue, e imagens reais do profissional ou escritório.
