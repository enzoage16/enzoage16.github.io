export type CaseDetailBlock = {
  heading: string;
  text: string;
  aside: string;
};

export type CaseDetailMeta = {
  label: string;
  value: string;
};

export type CaseDetail = {
  summary: string;
  meta: CaseDetailMeta[];
  blocks: CaseDetailBlock[];
};

export type PortfolioCase = {
  slug: string;
  year: string;
  title: string;
  description: string;
  category: string;
  detail: CaseDetail;
  /** vídeo curto da tela inicial e a imagem que aparece antes dele tocar */
  video: string;
  poster: string;
  links?: { label: string; href: string }[];
  images?: { cover?: string; main?: string; context?: string; process?: string; result?: string };
};

export const contact = {
  email: "enzoageonline@gmail.com",
  linkedin: "https://www.linkedin.com/in/enzo-age-3802a734b/",
  github: "https://github.com/enzoage16",
  cv: "/Curriculo-Enzo-Age.pdf",
};

export type SimpleItem = {
  period: string;
  title: string;
  description: string;
  category: string;
};

export const workItems: SimpleItem[] = [
  {
    period: "Jovem aprendiz, início em julho de 2025",
    title: "Auxiliar administrativo",
    description:
      "Enerbras. Rotinas de escritório, como organização de documentos, planilhas no Excel e apoio à equipe. Foi minha primeira experiência profissional.",
    category: "Administrativo",
  },
];

export const educationItems: SimpleItem[] = [
  {
    period: "Conclusão em 2027",
    title: "Análise e Desenvolvimento de Sistemas",
    description:
      "Universidade Tuiuti do Paraná, à noite. A conclusão está prevista para o primeiro semestre de 2027.",
    category: "Graduação",
  },
  {
    period: "Em andamento",
    title: "Inglês avançado",
    description: "Private Language School.",
    category: "Idioma",
  },
];

export const skillGroups = [
  { title: "Socorro, meu PC!", items: ["JavaScript", "HTML e CSS"] },
  { title: "Brasileirão desde 2003", items: ["Python", "SQL", "SQLite", "JavaScript"] },
  { title: "Fator casa no Brasileirão", items: ["Python", "pandas", "SQL"] },
  { title: "Sistema de chamados", items: ["Python", "MySQL"] },
  { title: "Em todos os projetos", items: ["Git"] },
];

export const otherProjects = [
  {
    title: "Fator casa no Brasileirão",
    description: "Análise de quanto jogar em casa ajuda, com os jogos desde 2003.",
    href: "https://github.com/enzoage16/dashboard-brasileirao",
  },
  {
    title: "Sistema de chamados",
    description: "Helpdesk com prazos por prioridade, histórico e painel para a equipe técnica.",
    href: "https://github.com/enzoage16/sistema-chamados",
  },
  {
    title: "Inventário de máquinas",
    description: "Coleta os dados de um computador Windows e gera um relatório com alertas.",
    href: "https://github.com/enzoage16/inventario-maquinas",
  },
  {
    title: "Player de música no terminal",
    description: "Trabalho de Estrutura de Dados com playlist, fila e histórico.",
    href: "https://github.com/enzoage16/Simulador-de-player-de-musica-em-C",
  },
];

export const projectItems: PortfolioCase[] = [
  {
    slug: "socorro-meu-pc",
    year: "2026",
    title: "Socorro, meu PC!",
    description:
      "Um jogo sobre suporte de TI. Oito colegas pedem ajuda, e você investiga o computador de cada um até resolver o problema.",
    category: "Jogo e suporte de TI",
    links: [
      { label: "Jogar", href: "https://enzoage16.github.io/socorro-meu-pc/" },
      { label: "Ver o código", href: "https://github.com/enzoage16/socorro-meu-pc" },
    ],
    video: "/projetos/socorro.mp4",
    poster: "/projetos/socorro-poster.webp",
    images: {
      cover: "/projetos/socorro-capa.webp",
      main: "/projetos/socorro-virus.webp",
      context: "/projetos/socorro-celular.webp",
      process: "/projetos/socorro-reuniao.webp",
      result: "/projetos/socorro-final.webp",
    },
    detail: {
      summary:
        "A tela vira um computador antigo em pixel art. A internet caiu, a impressora travou, alguém abriu um anexo estranho: cada chamado é um problema comum de suporte, com uma explicação simples no final.",
      meta: [
        { label: "Papel", value: "Projeto pessoal" },
        { label: "Stack", value: "JavaScript, HTML, CSS, Canvas" },
        { label: "Testes", value: "Regras no Node e jogo completo no navegador" },
      ],
      blocks: [
        {
          heading: "Contexto",
          text: "Suporte de TI é investigar: ouvir a pessoa, testar uma coisa de cada vez e só então mexer. Eu queria mostrar esse raciocínio de um jeito que qualquer pessoa pudesse experimentar em poucos minutos.",
          aside: "Funciona no computador e no celular, sem instalar nada.",
        },
        {
          heading: "Processo",
          text: "Cada chamado fica em um arquivo próprio, separado da parte visual. Assim, dá para criar casos novos sem mexer no resto. Os personagens, os ícones e as paisagens são desenhados pelo código, sem imagens prontas.",
          aside: "Errar não trava o jogo: a pessoa reage, e você perde estrelas.",
        },
        {
          heading: "Resultado",
          text: "São oito casos, que vão de DNS e fila de impressão a senha bloqueada e golpe por e-mail. Testes automáticos jogam centenas de partidas clicando ao acaso, para garantir que nenhuma escolha deixe o jogador preso.",
          aside: "Cada caso termina com o que aconteceria no trabalho de verdade.",
        },
      ],
    },
  },
  {
    slug: "brasileirao-em-scroll",
    year: "2026",
    title: "Quem somou mais pontos no Brasileirão desde 2003?",
    description:
      "Uma linha do tempo interativa com 24 temporadas, 47 clubes e 9.545 jogos. Cada clube é uma linha que sobe ou desce na soma histórica de pontos.",
    category: "Dados e front-end",
    links: [
      { label: "Abrir o projeto", href: "https://enzoage16.github.io/brasileirao-em-scroll/" },
      { label: "Ver o código", href: "https://github.com/enzoage16/brasileirao-em-scroll" },
    ],
    video: "/projetos/brasileirao.mp4",
    poster: "/projetos/brasileirao-poster.webp",
    images: {
      cover: "/projetos/brasileirao-capa.webp",
      main: "/projetos/brasileirao-virada.webp",
      context: "/projetos/brasileirao-celular.webp",
      process: "/projetos/brasileirao-2023.webp",
      result: "/projetos/brasileirao-time.webp",
    },
    detail: {
      summary:
        "Somei os pontos de todas as temporadas do Brasileirão de pontos corridos para descobrir quem foi mais longe. O São Paulo liderou a soma por 19 temporadas seguidas, até o Flamengo passar em 2026.",
      meta: [
        { label: "Papel", value: "Projeto pessoal" },
        { label: "Stack", value: "Python, SQL, SQLite, JavaScript, SVG" },
        { label: "Testes", value: "Automáticos, nos dados e no navegador" },
      ],
      blocks: [
        {
          heading: "Contexto",
          text: "Eu já tinha um dashboard sobre o fator casa no Brasileirão, mas ele parecia um painel comum. Queria usar a mesma base para contar uma história que qualquer pessoa entendesse, mesmo sem acompanhar futebol.",
          aside: "A mesma página funciona no computador e no celular, sem instalar nada.",
        },
        {
          heading: "Processo",
          text: "A primeira versão era uma corrida de barras grandes, e não gostei do resultado. Mudei para uma linha do tempo da esquerda para a direita, com dados menores, e incluí uma explicação no início e um painel com o resumo de cada ano.",
          aside: "Em 2023, o Botafogo liderou 31 rodadas, abriu 13 pontos e terminou em 5º.",
        },
        {
          heading: "Resultado",
          text: "No fim, dá para escolher um dos 47 clubes e ver a trajetória dele ano a ano, com um link para compartilhar. Os números citados nos textos são conferidos por testes automáticos.",
          aside: "Flamengo 1.514, São Paulo 1.483. Um ano antes, a diferença era de 2 pontos.",
        },
      ],
    },
  },
];

export function getProjectItem(slug: string) {
  return projectItems.find((item) => item.slug === slug);
}
