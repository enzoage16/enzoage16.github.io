// ===== Lista de projetos =====
// Para adicionar um projeto novo, copie um bloco { ... } e edite.
// lado: "suporte" (suporte e infra, cor âmbar) ou "dev" (dev e dados, cor ciano)
const projetos = [
  {
    titulo: "Sistema de chamados",
    descricao: "Aplicação web para abrir e atender chamados de TI, com perfis de usuário e técnico, prazos (SLA) por prioridade, histórico e painel com gráficos.",
    area: "Suporte",
    lado: "suporte",
    tags: ["Python", "Flask", "MySQL", "pytest"],
    github: "https://github.com/Enzoage16/sistema-chamados",
    demo: "",
  },
  {
    titulo: "Inventário automático de máquinas",
    descricao: "Script que coleta hardware, discos, antivírus e programas instalados, aponta problemas de saúde da máquina e gera um relatório HTML.",
    area: "Infraestrutura",
    lado: "suporte",
    tags: ["PowerShell", "WMI/CIM", "HTML"],
    github: "https://github.com/Enzoage16/inventario-maquinas",
    demo: "",
  },
  {
    titulo: "Fator casa no Brasileirão",
    descricao: "Análise de 8.785 partidas (2003 a 2024): quanto vale jogar em casa e se a grama sintética da Baixada aumentou a vantagem do Athletico-PR. Spoiler: não.",
    area: "Dados",
    lado: "dev",
    tags: ["Python", "pandas", "SQL", "Chart.js"],
    github: "https://github.com/Enzoage16/dashboard-brasileirao",
    demo: "https://enzoage16.github.io/dashboard-brasileirao/",
  },
  {
    titulo: "Este portfólio",
    descricao: "Site feito sem frameworks, com HTML, CSS e JavaScript puro, responsivo e publicado no GitHub Pages.",
    area: "Desenvolvimento",
    lado: "dev",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/enzoage16/enzoage16.github.io",
    demo: "",
  },
];

const lista = document.getElementById("lista-projetos");

// ===== Monta as linhas de projeto =====
function renderProjetos() {
  lista.innerHTML = projetos
    .map((p) => {
      const links = [
        `<a href="${p.github}" target="_blank" rel="noopener">Código</a>`,
        p.demo && `<a href="${p.demo}" target="_blank" rel="noopener">Ver online</a>`,
      ].filter(Boolean).join("");

      return `
        <li class="projeto projeto-${p.lado}" data-lado="${p.lado}">
          <p class="projeto-area">${p.area}</p>
          <div class="projeto-corpo">
            <h3>${p.titulo}</h3>
            <p>${p.descricao}</p>
            <p class="projeto-tags">${p.tags.join(", ")}</p>
          </div>
          <div class="projeto-links">${links}</div>
        </li>`;
    })
    .join("");
}

// ===== Filtro: esconde as linhas do outro lado com uma transição =====
function filtrar(filtro) {
  document.querySelectorAll("#filtros button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.filtro === filtro));
  });
  lista.querySelectorAll(".projeto").forEach((item) => {
    const mostrar = filtro === "todos" || item.dataset.lado === filtro;
    clearTimeout(item.timer);
    if (mostrar) {
      item.hidden = false;
      void item.offsetWidth; // força o navegador a aplicar o "hidden = false" antes da transição
      item.classList.remove("oculto");
    } else {
      item.classList.add("oculto");
      item.timer = setTimeout(() => (item.hidden = true), 350); // sai do layout depois de sumir
    }
  });
}

document.getElementById("filtros").addEventListener("click", (e) => {
  const botao = e.target.closest("button");
  if (botao) filtrar(botao.dataset.filtro);
});

// Os links do hero ("Projetos de suporte e infra" etc.) já chegam com o filtro aplicado
document.querySelectorAll(".lado-info a[data-filtro]").forEach((a) => {
  a.addEventListener("click", () => filtrar(a.dataset.filtro));
});

// ===== Hero: o lado com o mouse (ou o foco do teclado) fica em destaque =====
const hero = document.getElementById("inicio");
document.querySelectorAll(".lado").forEach((lado) => {
  const focar = () => (hero.dataset.foco = lado.dataset.lado);
  const soltar = () => (hero.dataset.foco = "");
  lado.addEventListener("mouseenter", focar);
  lado.addEventListener("mouseleave", soltar);
  lado.addEventListener("focusin", focar);
  lado.addEventListener("focusout", soltar);
});

renderProjetos();
document.getElementById("ano").textContent = new Date().getFullYear();
