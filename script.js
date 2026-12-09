// Porsche 911 · Lucas da Costa Ferreira

const geracoes = [
  { ano: "1964", nome: "901 / Original", texto: "A primeira geração apresenta o formato que nunca mudou: motor boxer refrigerado a ar na traseira e silhueta de fastback." },
  { ano: "1974", nome: "Série G", texto: "Ganha os para-choques mais robustos e, em 1975, a primeira versão Turbo do 911." },
  { ano: "1989", nome: "964", texto: "Moderniza o carro com tração integral na versão Carrera 4 e um aerofólio traseiro que sobe sozinho." },
  { ano: "1994", nome: "993", texto: "Última geração com motor refrigerado a ar, considerada por muitos fãs uma das mais bonitas." },
  { ano: "1998", nome: "996", texto: "Grande virada: o motor passa a ser refrigerado a água e os faróis ganham um novo formato." },
  { ano: "2004", nome: "997", texto: "Volta aos faróis redondos e refina o desempenho e o acabamento interno." },
  { ano: "2011", nome: "991", texto: "Carroceria maior, entre-eixos mais longo e muito mais tecnologia a bordo." },
  { ano: "2019", nome: "992", texto: "A geração atual, com a lanterna traseira de ponta a ponta que aparece na foto do topo." }
];

const gens = document.getElementById("gens");
const info = document.getElementById("gen-info");
gens.innerHTML = geracoes.map((g, i) => `
  <button type="button" role="tab" class="gen" aria-selected="false" data-i="${i}">
    <span class="gen__ano">${g.ano}</span><span class="gen__nome">${g.nome}</span>
  </button>`).join("");

const escolher = (i) => {
  const g = geracoes[i];
  gens.querySelectorAll(".gen").forEach((b, k) => {
    b.setAttribute("aria-selected", String(k === i));
    b.tabIndex = k === i ? 0 : -1;
  });
  info.innerHTML = `<span>${g.ano}</span><h3>${g.nome}</h3><p>${g.texto}</p>`;
};
gens.addEventListener("click", (e) => {
  const b = e.target.closest(".gen");
  if (b) escolher(Number(b.dataset.i));
});
gens.addEventListener("keydown", (e) => {
  const atual = [...gens.children].findIndex((b) => b.getAttribute("aria-selected") === "true");
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    const prox = (atual + (e.key === "ArrowRight" ? 1 : -1) + geracoes.length) % geracoes.length;
    escolher(prox);
    gens.children[prox].focus();
  }
});
escolher(geracoes.length - 1);

// Cabeçalho e animações ao rolar
const cabecalho = document.querySelector(".top");
const aoRolar = () => cabecalho.classList.toggle("solid", scrollY > 40);
aoRolar();
addEventListener("scroll", aoRolar, { passive: true });

document.documentElement.classList.add("js");
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
