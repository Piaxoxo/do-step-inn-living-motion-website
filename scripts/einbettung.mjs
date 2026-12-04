/**
 * Macht das Stylesheet der Einzeldatei fremdseitentauglich.
 *
 * Die Datei wird in eine WordPress-Seite eingefuegt (Astra + Elementor). Dort
 * gilt sie nicht allein: das Theme bringt eigene Regeln fuer h1, p, a, button
 * mit, und die stehen unter Klassen wie `.elementor-kit-4506 h1`. Unsere
 * Regeln standen nackt auf `h1` -- schwaecher, also hat das Theme gewonnen und
 * die Schlagzeile kam in der Theme-Schrift heraus.
 *
 * Deshalb bekommt jede Regel `#root` davor. Das hebt sie ueber jede
 * Klassenregel des Themes und sperrt sie zugleich auf unseren Baum ein: die
 * Seite faerbt nicht mehr auf Kopf und Fuss der WordPress-Seite ab.
 */

const DURCHREICHEN = new Set([":root", "html"]);

function klammerEnde(s, auf) {
  let tiefe = 0;
  for (let i = auf; i < s.length; i++) {
    if (s[i] === "{") tiefe++;
    else if (s[i] === "}" && --tiefe === 0) return i;
  }
  return s.length - 1;
}

/** Teilt eine Selektorliste, ohne in Klammern oder Zeichenketten zu schneiden. */
function teile(liste) {
  const raus = [];
  let tiefe = 0, zitat = null, a = 0;
  for (let i = 0; i < liste.length; i++) {
    const c = liste[i];
    if (zitat) { if (c === zitat && liste[i - 1] !== "\\") zitat = null; continue; }
    if (c === '"' || c === "'") { zitat = c; continue; }
    if (c === "(") tiefe++;
    else if (c === ")") tiefe--;
    else if (c === "," && tiefe === 0) { raus.push(liste.slice(a, i)); a = i + 1; }
  }
  raus.push(liste.slice(a));
  return raus.map((s) => s.trim()).filter(Boolean);
}

function einzeln(sel, wurzel) {
  if (DURCHREICHEN.has(sel)) return sel;
  if (sel === "body") return wurzel;              // der Rumpf ist jetzt unser Wurzelknoten
  if (sel.startsWith(wurzel)) return sel;
  return `${wurzel} ${sel}`;
}

export function begrenze(css, wurzel = "#root") {
  let raus = "", i = 0;
  while (i < css.length) {
    let j = i, tiefe = 0, zitat = null;
    while (j < css.length) {
      const c = css[j];
      if (zitat) { if (c === zitat && css[j - 1] !== "\\") zitat = null; j++; continue; }
      if (c === '"' || c === "'") { zitat = c; j++; continue; }
      if (c === "(") tiefe++;
      else if (c === ")") tiefe--;
      else if (tiefe === 0 && (c === "{" || c === "}" || c === ";")) break;
      j++;
    }
    const kopf = css.slice(i, j);
    const z = css[j];

    if (z !== "{") {                               // @import, @charset, Streuzeichen
      raus += css.slice(i, j + (z ? 1 : 0));
      i = j + (z ? 1 : 0);
      if (!z) break;
      continue;
    }

    const ende = klammerEnde(css, j);
    const rumpf = css.slice(j + 1, ende);
    const t = kopf.trim();

    if (t.startsWith("@")) {
      const name = t.slice(1).split(/[\s({]/)[0].toLowerCase();
      // Bildfolgen und Schriftschnitte haben keine Selektoren.
      raus += /keyframes|font-face|counter-style|property|font-feature-values|page/.test(name)
        ? css.slice(i, ende + 1)
        : `${kopf}{${begrenze(rumpf, wurzel)}}`;
    } else {
      const liste = teile(kopf);
      const istRumpf = (s) => s === "body";
      if (liste.some(istRumpf)) {
        // `overflow` am Rumpf darf nicht mitwandern: auf #root gesetzt macht es
        // daraus einen eigenen Scrollbehaelter, und dann scrollt die Seite in
        // sich statt im Fenster -- genau das doppelte Scrollen, das weg sollte.
        const ohne = rumpf
          .split(";")
          .filter((d) => !/^\s*overflow(-x|-y)?\s*:/.test(d))
          .join(";");
        const andere = liste.filter((s) => !istRumpf(s));
        raus += `${wurzel}{${ohne}}`;
        if (andere.length) raus += andere.map((s) => einzeln(s, wurzel)).join(",") + `{${rumpf}}`;
      } else {
        raus += liste.map((s) => einzeln(s, wurzel)).join(",") + `{${rumpf}}`;
      }
    }
    i = ende + 1;
  }
  return raus;
}

/**
 * Elementor steckt den Inhalt in eine zentrierte Spalte von 1140 px. Die Seite
 * stand damit mit 150 px Luft links und rechts in einem 1440er Fenster -- sie
 * sah aus, als fuelle sie den Bildschirm nicht. Hier bricht sie aus der Spalte
 * aus. `calc(50% - 50vw)` zieht genau die halbe Differenz zurueck, egal wie
 * breit die Spalte des Themes gerade ist.
 */
/**
 * Steht VOR unserem Stylesheet: faengt ab, was das Theme den nackten Elementen
 * aufdrueckt (Schriftfarbe der Ueberschriften, Unterstriche, Listenpunkte,
 * Rundungen an Knoepfen und Feldern). `#root h1` wiegt schwerer als
 * `.elementor-kit-4506 h1`, unsere eigenen Klassenregeln wiegen schwerer als
 * dieser Vorspann -- jede Schicht sticht genau die darunter.
 */
export const VORSPANN = `
#root h1,#root h2,#root h3,#root h4,#root h5,#root h6{color:inherit;text-transform:none;font-weight:inherit}
#root a{text-decoration:none;box-shadow:none;border:0}
#root ul,#root ol{list-style:none;margin:0;padding:0}
#root li{list-style:none}
#root button,#root input,#root select,#root textarea{font:inherit;letter-spacing:inherit;text-transform:none}
#root input,#root select,#root textarea{padding:revert;border-radius:revert;height:revert;min-height:revert;box-shadow:none}
#root button{border-radius:0}
#root table{border:0}
`;

/**
 * Steht NACH unserem Stylesheet, weil es Regeln daraus ueberschreiben muss.
 *
 * Kopf und Fuss der WordPress-Seite werden ausgeblendet. Die Seite bringt
 * beides selbst mit; der Kopf des Themes schob den Inhalt ausserdem um 90 px
 * nach unten und schimmerte mit seiner Telefonnummer durch unsere Leiste.
 *
 * Danach gibt jeder Vorfahr unserer Seite seine Polsterung und seine
 * Breitengrenze auf -- `:has(#root)` trifft genau die Kette vom Rumpf bis zu
 * unserem Knoten und sonst nichts auf der Seite.
 *
 * `margin-left:calc(50% - 50vw)` bricht aus der zentrierten Inhaltsspalte des
 * Seitenbaukastens aus -- Elementor haelt sie auf 1140 px, die Seite stand
 * dadurch mit 150 px Luft an jeder Seite und wirkte zu klein. Die Rechnung
 * zieht genau die halbe Differenz zurueck, egal wie breit die Spalte ist.
 *
 * `html{font-size:100%}` nimmt die Verkleinerung des Themes zurueck: Astra
 * setzt am Telefon 91,2 %, und weil unser ganzes Mass in rem steht, kam die
 * Seite dort um knapp ein Zehntel geschrumpft heraus.
 */
export const NACHSPANN = `
html{font-size:100%}
#masthead,#colophon,header.site-header,footer.site-footer{display:none}
:is(body,div,main,article,section,header,footer,aside,figure):has(#root){margin:0;padding:0;max-width:none;border:0}
#root{position:relative;z-index:1;box-sizing:border-box;width:100vw;max-width:100vw;margin-left:calc(50% - 50vw)}
body{overflow-x:hidden}
`;
