/**
 * Conteúdo central da área pública — demonstração comercial neutra.
 * Personalize estes campos para cada cliente político.
 * Campos vazios são ocultados automaticamente no site.
 */
export const content = {
  candidate: {
    name: "Seu Nome Completo",
    ballotName: "Seu Nome",
    office: "Pré-candidato(a) a Deputado(a) Federal",
    state: "Seu Estado",
    city: "Sua Cidade",
    region: "Sua Região",
    /** Exibir no hero/footer somente se confirmado */
    party: "",
    partyAcronym: "",
    /** Preencher após registro eleitoral */
    ballotNumber: "",
    slogan: "Escuta, presença e resultado para quem mais precisa.",
    homeLead:
      "Uma plataforma completa de campanha: site público, escuta organizada e painel operacional.",
    shortBio:
      "Demonstração comercial de plataforma digital para pré-candidaturas e mandatos — personalizável com a identidade do cliente.",
    bio: [
      "Esta é uma demonstração comercial da plataforma. Substitua este texto pela biografia real do candidato ou da candidata.",
      "O site foi pensado para apresentar trajetória, propostas, agenda pública e um canal organizado de participação popular.",
      "Com a identidade visual, fotos e dados do cliente, a mesma base vira um site oficial de campanha pronto para publicar.",
    ],
    /** Motivação adicional — ocultar se vazio */
    motivation: "",
    /**
     * Fotos do candidato: gerenciadas em `src/config/candidate-media.ts`.
     * Mantido vazio aqui para compatibilidade — use candidateMedia.
     */
    photos: {
      hero: "",
      heroPlace: "/hero/place.jpg",
      about: "",
      participate: "",
    },
  },

  /**
   * Destaques reais da trajetória (máx. 3 na home).
   * Ex.: { label: "2024", text: "Candidatura municipal em Sua Cidade" }
   * Deixe vazio até confirmar.
   */
  highlights: [] as Array<{ label: string; text: string }>,

  /**
   * Resultados / conquistas concretas.
   * A seção inteira some se o array estiver vazio.
   * Ex.: { value: "…", label: "…" }
   */
  achievements: [] as Array<{ value: string; label: string; detail?: string }>,

  values: [
    {
      title: "Clareza",
      text: "Explicar posições e decisões sem esconder a política atrás de linguagem complicada.",
    },
    {
      title: "Presença",
      text: "Diálogo permanente com municípios, lideranças e comunidades da região.",
    },
    {
      title: "Responsabilidade",
      text: "Tratar informação, recursos públicos e compromissos com seriedade.",
    },
  ],

  timeline: [
    {
      label: "Trajetória local",
      text: "Presença pública construída a partir da realidade local e dos desafios do cotidiano.",
    },
    {
      label: "Escuta organizada",
      text: "Ampliação do diálogo com lideranças, mulheres, jovens e comunidades.",
    },
    {
      label: "Pré-candidatura",
      text: "Preparação para o cargo com escuta organizada e prestação de contas.",
    },
  ],

  contact: {
    email: "contato@seudominio.com.br",
    /** Dígitos internacionais (sem +) para https://wa.me/{whatsapp} */
    whatsapp: "",
    address: "Sua Cidade, Seu Estado",
  },

  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },

  legal: {
    cnpj: "",
    responsible: "",
    disclaimer:
      "Demonstração comercial. Conteúdo institucional de apresentação e participação. Número de urna, partido e materiais oficiais são personalizados por cliente após o registro eleitoral.",
  },
} as const;

/** Compatibilidade com imports legados */
export const siteConfig = {
  candidate: {
    name: content.candidate.name,
    ballotName: content.candidate.ballotName,
    initials: "SN",
    office: content.candidate.office,
    state: content.candidate.state,
    cityBase: content.candidate.city,
    region: content.candidate.region,
    party: content.candidate.party,
    partyAcronym: content.candidate.partyAcronym,
    number: content.candidate.ballotNumber,
    slogan: content.candidate.slogan,
    shortBio: content.candidate.shortBio,
    homeIntro: content.candidate.homeLead,
    manifesto: content.candidate.slogan,
    bio: content.candidate.bio,
    candidacyMotivation: content.candidate.motivation,
    photos: content.candidate.photos,
  },
  contact: content.contact,
  social: content.social,
  legal: content.legal,
  values: content.values,
  timeline: content.timeline,
} as const;

/** Menu oficial do site público (header, mobile e rodapé). */
export const mainNav = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Biografia" },
  { href: "/propostas", label: "Propostas" },
  { href: "/agenda", label: "Agenda" },
  { href: "/participe", label: "Participe" },
] as const;

export type MainNavItem = (typeof mainNav)[number];

export const demandCategories = [
  "Proteção social",
  "Moradia e comunidades",
  "Saúde",
  "Serviços essenciais",
  "Mulheres e autonomia",
  "Educação",
  "Emprego e renda",
  "Infraestrutura",
  "Segurança",
  "Transparência",
  "Convite para evento",
  "Outro assunto",
] as const;

export type DemandCategory = (typeof demandCategories)[number];

export function isDemandCategory(value: string): value is DemandCategory {
  return (demandCategories as readonly string[]).includes(value);
}
