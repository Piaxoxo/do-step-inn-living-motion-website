import { useEffect, useState } from "react";
import { nachObenSpringen } from "./motion.js";

export const ROUTEN = ["/", "/impressum", "/datenschutz", "/agb"];

/**
 * Die eigenstaendige Einzeldatei liegt irgendwo in einem fremden Webspace --
 * ohne einen Server, der alle Pfade auf index.html umschreibt. Dort laeuft die
 * Navigation ueber den Hash, sonst fuehrte /impressum aus dem Dokument heraus
 * auf einen 404. Die Datei setzt dafuer window.__DSIL_EINZELDATEI.
 */
export const hashModus = () =>
  typeof window !== "undefined" && Boolean(window.__DSIL_EINZELDATEI);

export const alsHref = (pfad) => (hashModus() ? "#" + pfad : pfad);

const lesePfad = () =>
  hashModus() ? window.location.hash.slice(1) || "/" : window.location.pathname;

const normalisiere = (pfad) => {
  const p = pfad.replace(/\/+$/, "") || "/";
  return ROUTEN.includes(p) ? p : "/";
};

/**
 * Winziger Router über die History API — kein Paket, vier Seiten.
 *
 * Vercel liefert für alle Pfade index.html aus (siehe vercel.json), damit ein
 * direkt aufgerufenes /impressum nicht auf einem 404 landet.
 */
export function useRoute() {
  const [pfad, setPfad] = useState(() => normalisiere(lesePfad()));

  useEffect(() => {
    const beiPop = () => setPfad(normalisiere(lesePfad()));
    window.addEventListener("popstate", beiPop);
    if (hashModus()) window.addEventListener("hashchange", beiPop);
    return () => {
      window.removeEventListener("popstate", beiPop);
      window.removeEventListener("hashchange", beiPop);
    };
  }, []);

  const gehe = (ziel) => {
    const p = normalisiere(ziel);
    if (p !== normalisiere(lesePfad())) window.history.pushState({}, "", alsHref(p));
    setPfad(p);
    nachObenSpringen();
  };

  return [pfad, gehe];
}
