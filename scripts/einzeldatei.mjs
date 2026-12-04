/**
 * Baut aus dem Vite-Ergebnis eine einzelne HTML-Datei zum Hochladen.
 *
 * CSS und JavaScript wandern in das Dokument. Bilder und der Hintergrundfilm
 * bleiben Verweise auf die Live-Adresse: als Daten-URLs eingebettet waere die
 * Datei rund sieben Megabyte gross, und ein Film als Daten-URL laesst sich
 * nicht sauber am Scroll entlangspulen.
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { begrenze, VORSPANN, NACHSPANN } from "./einbettung.mjs";

const DIST = "website/dist";
const MEDIEN = process.env.MEDIEN ?? "https://do-step-inn-living-web.vercel.app";
const ZIEL = process.argv[2] ?? "do-step-inn-living.html";

const assets = readdirSync(join(DIST, "assets"));
const jsName = assets.find((f) => f.endsWith(".js"));
const cssName = assets.find((f) => f.endsWith(".css"));
if (!jsName || !cssName) throw new Error("Kein Bundle in " + DIST + "/assets gefunden");

// Der Minifier setzt Zeichenketten in Backticks, der Quelltext in
// Anfuehrungszeichen, CSS in url(...) -- alle drei Formen muessen durch.
const ANFUEHRER = ['"', "'", "`", "("];
const absolut = (text) => {
  let out = text;
  for (const a of ANFUEHRER)
    for (const pfad of ["/img/", "/bg."])
      out = out.replaceAll(a + pfad, a + MEDIEN + pfad);
  return out;
};

const js = absolut(readFileSync(join(DIST, "assets", jsName), "utf8"));

// Die Datei landet in einer fremden Seite (WordPress/Elementor). Dort gilt das
// Stylesheet nicht allein, also wird es auf unseren Baum begrenzt und die
// Seite bricht aus der Inhaltsspalte des Themes aus -- siehe einbettung.mjs.
// Der Einbettungsblock steht ganz am Ende: bei gleichem Gewicht gewinnt die
// spaetere Regel, und er muss die begrenzten Grundregeln ueberschreiben
// koennen (etwa `margin:0`, das sonst den Ausbruch aus der Spalte zuruecknimmt).
const css = VORSPANN + begrenze(absolut(readFileSync(join(DIST, "assets", cssName), "utf8"))) + NACHSPANN;
let html = readFileSync(join(DIST, "index.html"), "utf8");

html = html
  .replace(new RegExp(`\\s*<link rel="stylesheet"[^>]*${cssName}"?>`), "")
  .replace(new RegExp(`\\s*<script type="module"[^>]*${jsName}"></script>`), "");

// Der Hash-Modus muss stehen, bevor das Bundle laeuft.
const flagge = `    <script>window.__DSIL_EINZELDATEI = true;</script>\n`;

// Ersetzt wird ueber Funktionen, nicht ueber Zeichenketten: in einem
// Ersetzungstext deutet String.replace $& und Verwandte als Rueckverweise,
// und das React-Bundle enthaelt `$&/` -- damit schrieb sich vorher der
// gefundene Text mitten in den Code.
html = html
  .replace("</head>", () => `    <style>\n${css}\n    </style>\n  </head>`)
  .replace('<div id="root"></div>', () =>
    `<div id="root"></div>\n${flagge}    <script type="module">\n${js}\n    </script>`);

// Verweise auch im Dokument selbst absolut machen (Poster, Vorschaubild).
html = absolut(html);

writeFileSync(ZIEL, html);
const kb = Buffer.byteLength(html) / 1024;
console.log(`${ZIEL}  ${kb.toFixed(0)} KB`);
console.log(`Medien von: ${MEDIEN}`);
for (const muss of ["__DSIL_EINZELDATEI", "ibe.uphotel.agency", MEDIEN + "/bg.mp4"])
  console.log((html.includes(muss) ? "  ok   " : "  FEHLT") + "  " + muss);
for (const muss of ["#root h1", "#root .hero", "margin-left:calc(50% - 50vw)"])
  console.log((html.includes(muss) ? "  ok   " : "  FEHLT") + "  " + muss);
console.log((/[^t](^|[},])h1\s*,/.test(html) ? "  WARNUNG: unbegrenzte h1-Regel" : "  ok     keine unbegrenzten Grundregeln"));
console.log("  " + (/(src|href)="\/(?!\/)/.test(html) ? "WARNUNG: absolute Wurzelpfade uebrig" : "ok     keine Wurzelpfade uebrig"));
