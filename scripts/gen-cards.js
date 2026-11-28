/* ============================================================
   Regenera os cards do portfolio em index.html
   ============================================================
   Os cards vem escritos no HTML para a pagina funcionar sem JavaScript
   e para serem indexaveis. Este script os reescreve a partir de
   projects-data.js, usando a mesma marcacao de buildProjects() em
   script.js, para que os dois nunca divirjam.

   Rode depois de editar projects-data.js:
     node scripts/gen-cards.js
   ============================================================ */
const fs = require("fs");
const path = require("path");

const RAIZ = path.resolve(__dirname, "..");
global.window = {};
require(path.join(RAIZ, "projects-data.js"));
const P = window.PROJECTS_DATA, VB = window.VARIANT_BG || {};

const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>';
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const i = "        ";

const pilulas = p => (p.tag || p.wip)
  ? '<div class="project__pills">'
    + (p.tag ? '<span class="project__pill">' + esc(p.tag) + "</span>" : "")
    + (p.wip ? '<span class="project__pill project__pill--wip">Em andamento</span>' : "")
    + "</div>"
  : "";

const cards = P.map(p => {
  const cls = "project"
    + (p.variant === "light" ? " project--light" : "")
    + (p.soon ? " project--soon" : "")
    + (p.logo ? " project--has-logo" : "")
    + (p.featured ? " project--featured" : "");

  let bg = "";
  if (p.variant === "image") bg = '<div class="project__bg" style="background-image:url(' + p.image + ')"></div><div class="project__scrim"></div>';
  else if (p.cover)          bg = '<div class="project__bg" style="background-image:url(' + p.cover + ')"></div><div class="project__scrim"></div>';
  else if (p.coverBg)        bg = '<div class="project__bg" style="background:' + p.coverBg + '"></div>';
  else if (VB[p.variant])    bg = '<div class="project__bg" style="background-image:' + VB[p.variant] + '"></div>';

  if (p.soon) return [
    i + '<div class="' + cls + '" aria-label="' + esc(p.name) + ' \u2014 em breve">',
    i + "  " + bg,
    i + '  <div class="project__top"><span class="project__soon-badge">Em breve</span></div>',
    i + "  <div>",
    i + '    <p class="project__cat">' + esc(p.category || "") + "</p>",
    i + '    <h3 class="project__name">' + esc(p.name) + "</h3>",
    i + "  </div>",
    i + "</div>",
  ].join("\n");

  const titulo = p.logo
    ? '<img class="project__logo" src="' + p.logo + '" alt="' + esc(p.name) + '" />'
    : (p.hideName ? "" : '<h3 class="project__name">' + esc(p.name) + "</h3>");

  return [
    i + '<a class="' + cls + '" href="projeto.html?id=' + p.id + '" data-cursor data-cursor-label="Ver projeto" aria-label="' + esc(p.name) + '">',
    i + "  " + bg,
    i + '  <div class="project__top">' + pilulas(p) + '<span class="project__arrow">' + arrow + "</span></div>",
    i + "  <div>",
    titulo ? i + "    " + titulo : null,
    i + '    <p class="project__desc">' + esc(p.desc) + "</p>",
    i + "  </div>",
    i + "</a>",
  ].filter(Boolean).join("\n");
}).join("\n\n");

const F = path.join(RAIZ, "index.html");
let s = fs.readFileSync(F, "utf8");
const EOL = s.indexOf("\r\n") !== -1 ? "\r\n" : "\n";
const ABRE = '<div id="projectTrack" class="proj-grid reveal" data-delay="1">';
const FECHA = "    </div>";

let pos = s.indexOf(ABRE);
if (pos === -1) throw new Error("abertura de projectTrack nao encontrada em index.html");
pos += ABRE.length;
while (pos < s.length && (s[pos] === "\r" || s[pos] === "\n")) pos++;
const fim = s.indexOf(EOL + FECHA, pos);
if (fim === -1) throw new Error("fechamento de projectTrack nao encontrado");

fs.writeFileSync(F, s.slice(0, pos) + cards.split("\n").join(EOL) + s.slice(fim));
console.log("cards regenerados:", P.length);
