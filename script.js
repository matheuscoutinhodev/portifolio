var I = {
  code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>',
  tool: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-2.4-.6-.6-2.4z"/></svg>',
  layers:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/></svg>',
};
var CATS = [
  [
    "Front-end",
    I.code,
    [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
    ],
  ],
  [
    "Ferramentas",
    I.tool,
    ["Git", "GitHub", "Gitea", "Storybook", "Visual Studio Code"],
  ],
  [
    "Bibliotecas e conceitos",
    I.layers,
    [
      "Motion",
      "Font Awesome",
      "Web Components",
      "Design Systems",
      "Componentização",
      "Interfaces responsivas",
      "Acessibilidade digital",
      "WCAG",
      "ARIA",
    ],
  ],
];
document.getElementById("cats").innerHTML = CATS.map(function (c) {
  return (
    '<div class="cat reveal"><h3>' +
    c[0] +
    '</h3><ul class="chips">' +
    c[2]
      .map(function (t) {
        return "<li>" + c[1] + t + "</li>";
      })
      .join("") +
    "</ul></div>"
  );
}).join("");

// Campos sem confirmação ficam vazios (ex.: decisões); preencher depois.
var P = [
  {
    n: "Carrossel",
    d: "Componente de carrossel com dois modos de funcionamento: single e multiple.",
    p: "Exibir vários itens de conteúdo em um espaço limitado, com navegação clara e acessível.",
    t: ["React", "TypeScript", "Tailwind CSS", "HTML", "Font Awesome"],
    i: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M3 9v6M21 9v6"/>',
    f: [
      "Navegação entre itens",
      "Controles de navegação",
      "Indicadores",
      "Responsividade",
      "Personalização",
      "Acessibilidade",
    ],
    c: [
      "Suportar os modos single e multiple",
      "Manter implementações em React e em Web Components",
    ],
    x: [],
  },
  {
    n: "Cardápio Interno e Externo",
    d: "Componentes de apresentação de conteúdo com layouts responsivos e interativos.",
    p: "Apresentar conteúdo de forma organizada, interativa e adaptável a diferentes telas.",
    t: ["React", "TypeScript", "Tailwind CSS", "Motion"],
    i: '<path d="M4 6h16M4 12h10M4 18h16"/>',
    f: ["Layouts responsivos", "Modo escuro", "Animações e transições"],
    c: [
      "Navegação por teclado",
      "Gerenciamento de foco",
      "Organização e reutilização de código",
    ],
    x: [],
  },
  {
    n: "Paginação",
    d: "Componente de navegação entre páginas, desenvolvido dentro do contexto de uma biblioteca de componentes.",
    p: "Permitir navegar por conteúdos divididos em várias páginas.",
    t: ["React", "TypeScript", "Tailwind CSS"],
    i: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M12 12h.01"/>',
    f: [],
    c: [],
    x: [],
  },
  {
    n: "Accordions",
    d: "Componente expansível para apresentação e organização de conteúdos.",
    p: "Organizar conteúdos extensos em seções que o usuário expande conforme a necessidade.",
    t: ["React", "TypeScript", "Tailwind CSS", "Storybook"],
    i: '<path d="M4 5h16M4 10h16M4 19h16M9 14l3 3 3-3"/>',
    f: [],
    c: [],
    x: [],
  },
];
function L(a) {
  return (
    '<ul class="l">' +
    a
      .map(function (f) {
        return "<li>" + f + "</li>";
      })
      .join("") +
    "</ul>"
  );
}
function S(h, a) {
  return a.length ? "<dt>" + h + "</dt><dd>" + L(a) + "</dd>" : "";
}
var cards = document.getElementById("cards"),
  dlg = document.getElementById("dlg"),
  last = null;
cards.innerHTML = P.map(function (p, k) {
  return (
    '<article class="card reveal"><div class="vis"><svg viewBox="0 0 24 24" aria-hidden="true">' +
    p.i +
    '</svg></div><div class="body"><h3>' +
    p.n +
    "</h3><p>" +
    p.d +
    '</p><ul class="chips">' +
    p.t
      .map(function (t) {
        return "<li>" + t + "</li>";
      })
      .join("") +
    '</ul><button class="btn" type="button" data-k="' +
    k +
    '">Ver detalhes<span style="position:absolute;left:-999px"> de ' +
    p.n +
    "</span></button></div></article>"
  );
}).join("");
cards.addEventListener("click", function (e) {
  var b = e.target.closest("button[data-k]");
  if (!b) return;
  last = b;
  var p = P[b.dataset.k];
  document.getElementById("dt").textContent = p.n;
  document.getElementById("db").innerHTML =
    '<dl class="pj"><dt>O que faz</dt><dd>' +
    p.d +
    "</dd><dt>Problema que resolve</dt><dd>" +
    p.p +
    "</dd>" +
    S("Funcionalidades", p.f) +
    S("Pontos técnicos", p.c) +
    '<dt>Tecnologias</dt><dd><ul class="chips">' +
    p.t
      .map(function (t) {
        return "<li>" + t + "</li>";
      })
      .join("") +
    "</ul></dd></dl>";
  dlg.showModal();
});
document.getElementById("close").onclick = function () {
  dlg.close();
};
dlg.addEventListener("click", function (e) {
  if (e.target === dlg) dlg.close();
});
dlg.addEventListener("close", function () {
  if (last) last.focus();
});
var els = document.querySelectorAll(".reveal");
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion:reduce)").matches
) {
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (x) {
        if (x.isIntersecting) {
          x.target.classList.add("in");
          io.unobserve(x.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  els.forEach(function (el) {
    io.observe(el);
  });
} else {
  els.forEach(function (el) {
    el.classList.add("in");
  });
}
var links = document.querySelectorAll("nav a");
if ("IntersectionObserver" in window) {
  var so = new IntersectionObserver(
    function (es) {
      es.forEach(function (x) {
        if (x.isIntersecting) {
          links.forEach(function (a) {
            a.removeAttribute("aria-current");
            if (a.getAttribute("href") === "#" + x.target.id)
              a.setAttribute("aria-current", "true");
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  document.querySelectorAll("main section").forEach(function (s) {
    so.observe(s);
  });
}
