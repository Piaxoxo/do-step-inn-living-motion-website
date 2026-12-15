/**
 * Legt neben dem Vite-Ergebnis zwei Dateien unter /einbettung/ ab, damit die
 * Seite in eine fremde Seite geladen statt hineinkopiert werden kann.
 *
 * Der Grund: die Einzeldatei ist rund 430 KB gross. In das Code-Feld eines
 * Seitenbaukastens laesst sich das am Telefon nicht einfuegen -- das Feld
 * nimmt es nicht an. Stattdessen steht dort nur noch ein kurzer Schnipsel,
 * der diese beiden Dateien nachlaedt.
 *
 * Zweiter Gewinn: der Schnipsel verweist auf feste Namen. Jede spaetere
 * Aenderung ist nach dem naechsten Deploy von selbst drin, ohne dass jemand
 * noch einmal etwas einfuegen muss.
 *
 * Laeuft als Teil von `npm run build`, damit die Dateien bei jedem Deploy
 * mitkommen und nie veralten.
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { begrenze, VORSPANN, NACHSPANN } from "./einbettung.mjs";

const WURZEL = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(WURZEL, "website/dist");
const MEDIEN = process.env.MEDIEN ?? "https://do-step-inn-living-web.vercel.app";
const IBE_SCHLUESSEL = "f291a9eb-f08c-4cfc-b119-ce5c644b691e";

const assets = readdirSync(join(DIST, "assets"));
const jsName = assets.find((f) => f.endsWith(".js"));
const cssName = assets.find((f) => f.endsWith(".css"));
if (!jsName || !cssName) throw new Error("Kein Bundle in " + DIST + "/assets gefunden");

const ANFUEHRER = ['"', "'", "`", "("];
const absolut = (text) => {
  let out = text;
  for (const a of ANFUEHRER)
    for (const pfad of ["/img/", "/bg."])
      out = out.replaceAll(a + pfad, a + MEDIEN + pfad);
  return out;
};

const js = absolut(readFileSync(join(DIST, "assets", jsName), "utf8"));
const css = VORSPANN + begrenze(absolut(readFileSync(join(DIST, "assets", cssName), "utf8"))) + NACHSPANN;

const ZIEL = join(DIST, "einbettung");
mkdirSync(ZIEL, { recursive: true });
writeFileSync(join(ZIEL, "app.css"), css);
writeFileSync(join(ZIEL, "app.js"), js);

const schnipsel = `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&display=swap" rel="stylesheet">
<link href="https://ibe.uphotel.agency/ibe.min.css" rel="stylesheet">
<link href="${MEDIEN}/einbettung/app.css" rel="stylesheet">

<div id="root"></div>
<div id="ibe-start" style="position:absolute;left:-9999px;top:0;width:1px;overflow:hidden">
  <ibe-up ibe-key="${IBE_SCHLUESSEL}" language="de"></ibe-up>
</div>

<script>window.__DSIL_EINZELDATEI = true;</script>
<script defer src="https://ibe.uphotel.agency/ibe.min.js" onload="window.__IBE_SKRIPT=true" onerror="window.__IBE_SKRIPT=false"></script>
<script type="module" src="${MEDIEN}/einbettung/app.js"></script>
`;
writeFileSync(join(ZIEL, "schnipsel.html"), schnipsel);
writeFileSync(join(WURZEL, "copy/wordpress-schnipsel.html"), schnipsel);

/**
 * Noch kuerzer: ein einziges Skript, das sich den Rest selbst holt.
 *
 * Der Grund ist nicht Schoenheit. Auf dem iPhone laesst sich in das Code-Feld
 * des Seitenbaukastens nichts einsetzen -- das Einsetzen-Menue erscheint dort
 * nicht. Was man nicht einsetzen kann, muss man tippen koennen, und eine Zeile
 * tippt man. Alles andere baut dieses Skript dann selbst in die Seite.
 *
 * Es haengt seine Knoten vor sich selbst ein (document.currentScript), damit
 * die Seite dort steht, wo der Baustein steht. Faellt currentScript aus, weil
 * ein Baukasten das Skript nachtraeglich einhaengt, landet sie am Ende des
 * Rumpfes -- das Stylesheet bricht ohnehin aus jeder Spalte aus.
 */
const starter = `(function () {
  var basis = ${JSON.stringify(MEDIEN)};
  var hier = document.currentScript;
  function blatt(href) {
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    document.head.appendChild(l);
  }
  blatt("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&display=swap");
  blatt("https://ibe.uphotel.agency/ibe.min.css");
  blatt(basis + "/einbettung/app.css");

  var wurzel = document.createElement("div");
  wurzel.id = "root";
  // Die Buchungsmaske ist eine Angular-Anwendung: ihr Skript sucht genau
  // einmal nach <ibe-up>. Das Element muss also vorher dastehen.
  var start = document.createElement("div");
  start.id = "ibe-start";
  start.setAttribute("style", "position:absolute;left:-9999px;top:0;width:1px;overflow:hidden");
  start.innerHTML = '<ibe-up ibe-key="${IBE_SCHLUESSEL}" language="de"></ibe-up>';
  var platz = hier && hier.parentNode;
  if (platz) {
    platz.insertBefore(wurzel, hier);
    platz.insertBefore(start, hier);
  } else {
    document.body.appendChild(wurzel);
    document.body.appendChild(start);
  }

  window.__DSIL_EINZELDATEI = true;

  var maske = document.createElement("script");
  maske.src = "https://ibe.uphotel.agency/ibe.min.js";
  maske.onload = function () { window.__IBE_SKRIPT = true; };
  maske.onerror = function () { window.__IBE_SKRIPT = false; };
  document.body.appendChild(maske);

  var app = document.createElement("script");
  app.type = "module";
  app.src = basis + "/einbettung/app.js";
  document.body.appendChild(app);
})();
`;
writeFileSync(join(DIST, "start.js"), starter);

const eineZeile = `<script src="${MEDIEN}/start.js"></script>\n`;
writeFileSync(join(WURZEL, "copy/wordpress-eine-zeile.html"), eineZeile);

const kb = (t) => (Buffer.byteLength(t) / 1024).toFixed(0);
console.log(`einbettung/app.css   ${kb(css)} KB`);
console.log(`einbettung/app.js    ${kb(js)} KB`);
console.log(`Schnipsel            ${kb(schnipsel)} KB  (${schnipsel.trim().split("\n").length} Zeilen)`);
console.log(`start.js             ${kb(starter)} KB`);
console.log(`Eine Zeile           ${eineZeile.trim().length} Zeichen`);
for (const muss of ["#root h1", "margin-left:calc(50% - 50vw)"])
  console.log((css.includes(muss) ? "  ok   " : "  FEHLT") + "  " + muss);
console.log("  " + (/(src|href)="\/(?!\/)/.test(js) ? "WARNUNG: Wurzelpfade im Bundle" : "ok     keine Wurzelpfade im Bundle"));
