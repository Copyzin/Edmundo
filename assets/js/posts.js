/* ============================================================
   Edmundo Nejm Jr. Advocacia - posts.js
   Fonte UNICA dos artigos do blog (bilingue PT/EN). So dados.
   Consumido por blog-render.js (board da home + lista /blog).
   - categories: rotulo PT/EN de cada categoria (= areas de atuacao).
   - posts: ordenados/filtrados pelo render. 'featured' marca os destaques da home.
   - excerpt = primeiro paragrafo do artigo (reusado no acordeao da /blog).
   - url: rota do artigo (caminho absoluto, clean URL).
   Convencao ASCII no codigo; acentos so dentro das strings de conteudo (UTF-8).
   ============================================================ */
window.__POSTS = {
  // Ordem de exibicao das categorias na /blog (= ordem da secao de areas)
  categoryOrder: ['societario', 'financeiro', 'ma', 'socios', 'project', 'capitais', 'compliance'],

  categories: {
    societario: { pt: 'Societário empresarial',     en: 'Corporate & business law' },
    financeiro: { pt: 'Financeiro e bancário',       en: 'Banking & finance' },
    ma:         { pt: 'Fusões e aquisições',          en: 'Mergers & acquisitions' },
    socios:     { pt: 'Sócios e acionistas',          en: 'Partners & shareholders' },
    project:    { pt: 'Financiamento de projetos',    en: 'Project finance' },
    capitais:   { pt: 'Mercado de capitais',          en: 'Capital markets' },
    compliance: { pt: 'Compliance e governança',      en: 'Compliance & governance' }
  },

  posts: [
    {
      slug: 'acordo-de-socios-e-acionistas',
      url: '/blog/acordo-de-socios-e-acionistas/',
      category: 'socios',
      date: '2026-06-10',
      featured: true,
      pt: {
        title: 'Acordo de sócios e acionistas: tag along, drag along e a governança da relação',
        read: '7 min',
        excerpt: 'Sociedades bem-sucedidas raramente quebram por falta de lucro — quebram por falta de regras claras entre os sócios. O acordo de sócios (na sociedade limitada) ou de acionistas (na S.A., previsto no art. 118 da Lei das S.A.) é o instrumento que define, antes do conflito, como entram e saem sócios, como se decide e o que acontece quando alguém quer vender sua participação.'
      },
      en: {
        title: "Shareholders' and partners' agreements: tag along, drag along and governance",
        read: '7 min',
        excerpt: 'Successful companies rarely fail for lack of profit — they fail for lack of clear rules among their owners. The partners’ agreement (in a limited company) or shareholders’ agreement (in a corporation, under article 118 of the Brazilian Corporations Act) is the instrument that defines, before any conflict, how partners join and leave, how decisions are made and what happens when someone wants to sell their stake.'
      }
    },
    {
      slug: 'due-diligence-em-m-a',
      url: '/blog/due-diligence-em-m-a/',
      category: 'ma',
      date: '2026-06-05',
      featured: true,
      pt: {
        title: 'Due diligence em M&A: onde as operações travam (e como evitar)',
        read: '8 min',
        excerpt: 'Em uma fusão ou aquisição, o preço é só o começo da conversa. O que decide o sucesso da operação é a due diligence — a investigação detalhada do alvo (societária, contábil, trabalhista, tributária e regulatória) que revela passivos ocultos, contingências e riscos que precisam ser tratados antes da assinatura. É nela que a maioria das operações trava.'
      },
      en: {
        title: 'Due diligence in M&A: where deals get stuck (and how to avoid it)',
        read: '8 min',
        excerpt: 'In a merger or acquisition, price is only the start of the conversation. What decides the success of the deal is due diligence — the detailed investigation of the target (corporate, accounting, labor, tax and regulatory) that surfaces hidden liabilities, contingencies and risks that must be addressed before signing. That is where most deals get stuck.'
      }
    },
    {
      slug: 'programa-de-integridade-lei-anticorrupcao',
      url: '/blog/programa-de-integridade-lei-anticorrupcao/',
      category: 'compliance',
      date: '2026-05-28',
      featured: true,
      pt: {
        title: 'Programa de integridade: o que a Lei Anticorrupção realmente exige',
        read: '7 min',
        excerpt: 'Desde a Lei Anticorrupção (Lei 12.846/2013), a empresa responde objetivamente por atos de corrupção praticados em seu interesse — independentemente de culpa. Ter um programa de integridade efetivo deixou de ser cosmético: o Decreto 11.129/2022 o transformou em fator concreto de redução de penalidade e em condição para contratar com boa parte do poder público.'
      },
      en: {
        title: 'Integrity programs: what the Anti-Corruption Law actually requires',
        read: '7 min',
        excerpt: 'Since the Anti-Corruption Law (Law 12,846/2013), a company is strictly liable for acts of corruption committed in its interest — regardless of fault. Having an effective integrity program is no longer cosmetic: Decree 11,129/2022 turned it into a concrete factor for reducing penalties and a condition for contracting with much of the public sector.'
      }
    },
    {
      slug: 'holding-e-reorganizacao-societaria',
      url: '/blog/holding-e-reorganizacao-societaria/',
      category: 'societario',
      date: '2026-05-20',
      featured: false,
      pt: {
        title: 'Holding e reorganização societária: estruturar para crescer e proteger',
        read: '7 min',
        excerpt: 'Crescimento, entrada de investidor, sucessão familiar ou separação de atividades: em todos esses momentos, a estrutura societária deixa de ser detalhe e passa a definir o resultado. Transformação, incorporação, fusão e cisão (arts. 220 a 234 da Lei das S.A.) e a constituição de holdings são as ferramentas que organizam patrimônio, controle e risco.'
      },
      en: {
        title: 'Holding companies and corporate reorganization: structuring to grow and protect',
        read: '7 min',
        excerpt: 'Growth, the arrival of an investor, family succession or the separation of activities: in all of these moments, the corporate structure stops being a detail and starts defining the outcome. Transformation, merger, consolidation and spin-off (articles 220 to 234 of the Corporations Act) and the creation of holding companies are the tools that organize assets, control and risk.'
      }
    },
    {
      slug: 'cedula-de-credito-bancario-e-garantias',
      url: '/blog/cedula-de-credito-bancario-e-garantias/',
      category: 'financeiro',
      date: '2026-05-12',
      featured: false,
      pt: {
        title: 'Cédula de Crédito Bancário e garantias: o que avaliar antes de assinar',
        read: '6 min',
        excerpt: 'A Cédula de Crédito Bancário (CCB), criada pela Lei 10.931/2004, é hoje um dos títulos mais usados para formalizar crédito no Brasil — e também um dos que mais geram litígio quando assinados sem leitura técnica. Entender o que é título executivo, quais garantias estão sendo dadas e como funciona a alienação fiduciária evita surpresas caras.'
      },
      en: {
        title: 'Bank Credit Notes and collateral: what to assess before signing',
        read: '6 min',
        excerpt: 'The Bank Credit Note (CCB), created by Law 10,931/2004, is today one of the most widely used instruments to formalize credit in Brazil — and also one of the most litigated when signed without technical review. Understanding what an enforceable instrument is, which collateral is being granted and how fiduciary transfer of property works avoids costly surprises.'
      }
    },
    {
      slug: 'project-finance-spe-e-debentures',
      url: '/blog/project-finance-spe-e-debentures/',
      category: 'project',
      date: '2026-05-04',
      featured: false,
      pt: {
        title: 'Project finance no Brasil: SPE, garantias e debêntures de infraestrutura',
        read: '8 min',
        excerpt: 'Grandes projetos de energia, saneamento e infraestrutura raramente são financiados pelo balanço de seus controladores. Usam project finance: uma sociedade de propósito específico (SPE) capta recursos com base no fluxo de caixa do próprio projeto, sustentada por um arranjo de garantias e, com frequência, por debêntures de infraestrutura (Lei 12.431/2011).'
      },
      en: {
        title: 'Project finance in Brazil: SPVs, collateral and infrastructure debentures',
        read: '8 min',
        excerpt: "Large energy, sanitation and infrastructure projects are rarely financed by their sponsors’ balance sheets. They use project finance: a special-purpose vehicle (SPV) raises funds based on the project’s own cash flow, supported by a security package and, frequently, by infrastructure debentures (Law 12,431/2011)."
      }
    },
    {
      slug: 'ofertas-publicas-e-captacao',
      url: '/blog/ofertas-publicas-e-captacao/',
      category: 'capitais',
      date: '2026-04-25',
      featured: false,
      pt: {
        title: 'Ofertas públicas e captação: o que avaliar antes de emitir',
        read: '7 min',
        excerpt: 'Captar recursos no mercado de capitais — por ações, debêntures ou outros valores mobiliários — abriu-se a empresas de portes muito variados. Desde a Resolução CVM 160 (em vigor desde janeiro de 2023), que unificou as antigas Instruções CVM 400 e 476, o caminho da oferta pública ficou mais ágil, mas continua exigindo estrutura jurídica e conformidade regulatória cuidadosas.'
      },
      en: {
        title: 'Public offerings and fundraising: what to assess before issuing',
        read: '7 min',
        excerpt: 'Raising funds in the capital markets — through shares, debentures or other securities — has opened up to companies of very different sizes. Since CVM Resolution 160 (in force since January 2023), which unified the former CVM Instructions 400 and 476, the public-offering path has become faster, but it still demands careful legal structuring and regulatory compliance.'
      }
    }
  ]
};
