// ===== Lista de projetos =====
// Para adicionar um projeto novo, basta copiar um bloco { ... } e editar.
// status: "done" (concluído) ou "wip" (em construção)
const projetos = [
  {
    titulo: "Portfólio pessoal",
    descricao: "Este site. Feito sem frameworks, com HTML, CSS e JavaScript puro, responsivo e publicado no GitHub Pages.",
    area: "dev",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "done",
    github: "https://github.com/enzoage16/enzoage16.github.io",
    demo: "",
  },
  {
    titulo: "Sistema de chamados (Helpdesk)",
    descricao: "Aplicação web para abrir e atender chamados de TI, com perfis de usuário e técnico, prazos (SLA) por prioridade, histórico e painel com gráficos.",
    area: "suporte",
    tags: ["Python", "Flask", "MySQL", "pytest"],
    status: "done",
    github: "https://github.com/Enzoage16/sistema-chamados",
    demo: "",
  },
  {
    titulo: "Inventário automático de máquinas",
    descricao: "Script que coleta hardware, discos, antivírus e programas instalados, aponta problemas de saúde da máquina e gera um relatório HTML.",
    area: "infra",
    tags: ["PowerShell", "WMI/CIM", "HTML"],
    status: "done",
    github: "https://github.com/Enzoage16/inventario-maquinas",
    demo: "",
  },
  {
    titulo: "Fator casa no Brasileirão",
    descricao: "Análise de 8.785 partidas (2003–2024): quanto vale jogar em casa e se a grama sintética da Baixada aumentou a vantagem do Athletico-PR. Spoiler: não.",
    area: "dados",
    tags: ["Python", "pandas", "SQL", "Chart.js"],
    status: "done",
    github: "https://github.com/Enzoage16/dashboard-brasileirao",
    demo: "https://enzoage16.github.io/dashboard-brasileirao/",
  },
];

// Nomes que aparecem nos botões de filtro
const areas = { todos: "todos", dev: "desenvolvimento", suporte: "suporte", infra: "infraestrutura", dados: "dados" };

// ===== Monta os cards na tela =====
function renderProjetos(filtro) {
  const grid = document.getElementById("project-grid");
  const lista = filtro === "todos" ? projetos : projetos.filter((p) => p.area === filtro);

  grid.innerHTML = lista
    .map((p) => {
      const badge = p.status === "done"
        ? '<span class="badge done">concluído</span>'
        : '<span class="badge wip">em construção</span>';
      const links = [
        p.github && `<a href="${p.github}" target="_blank" rel="noopener">código →</a>`,
        p.demo && `<a href="${p.demo}" target="_blank" rel="noopener">demo →</a>`,
      ].filter(Boolean).join("");

      return `
        <article class="card">
          ${badge}
          <h3>${p.titulo}</h3>
          <p>${p.descricao}</p>
          <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          ${links ? `<div class="card-links">${links}</div>` : ""}
        </article>`;
    })
    .join("");
}

// ===== Botões de filtro =====
function renderFiltros() {
  const container = document.getElementById("filters");
  // Só mostra filtros de áreas que têm pelo menos um projeto
  const usadas = ["todos", ...new Set(projetos.map((p) => p.area))];

  container.innerHTML = usadas
    .map((a) => `<button data-area="${a}" class="${a === "todos" ? "active" : ""}">${areas[a]}</button>`)
    .join("");

  container.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;
    container.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    renderProjetos(e.target.dataset.area);
  });
}

// ===== Efeito de digitação no terminal =====
function digitar(texto, el, velocidade = 45) {
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += texto[i];
    i++;
    if (i >= texto.length) clearInterval(timer);
  }, velocidade);
}

renderFiltros();
renderProjetos("todos");
digitar("Estudante de ADS · buscando estágio em TI (suporte, infra, dev e dados)", document.getElementById("typed"));
document.getElementById("year").textContent = new Date().getFullYear();
