import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useT } from "../i18n.js";
import { lenisAnhalten, prefersReducedMotion } from "../motion.js";

/** Aus "/img/x/foo.jpg" wird "/img/x/foo-gross.jpg" -- die Fassung fuer gross. */
const grosseFassung = (src) => src.replace(/\.(jpe?g|png|webp)$/i, "-gross.$1");

/**
 * Bilder gross ueber der Seite anzeigen.
 *
 * Gibt `oeffnen(i)` und das fertige Overlay zurueck. Die Aufrufstelle behaelt
 * ihr eigenes Markup -- die Galerien der Seite haengen an verschiedenen
 * Effekten (Kippen, Parallaxe, waagrechte Buehne) und vertragen keinen
 * gemeinsamen Rahmen.
 *
 * Das Overlay haengt per Portal direkt unter #root, nicht dort, wo es
 * aufgerufen wird: mehrere dieser Galerien werden beim Darueberfahren
 * gekippt, und ein `transform` am Vorfahren nimmt jedem `position: fixed`
 * darunter den Bezug zum Fenster.
 */
export function useLichtkasten(bilder) {
  const t = useT();
  const [offen, setOffen] = useState(-1);
  const schliessenKnopf = useRef(null);
  const vorher = useRef(null);

  const zu = useCallback(() => setOffen(-1), []);
  const weiter = useCallback(
    (schritt) => setOffen((n) => (n < 0 ? n : (n + schritt + bilder.length) % bilder.length)),
    [bilder.length],
  );
  const oeffnen = useCallback((i) => {
    vorher.current = document.activeElement;
    setOffen(i);
  }, []);

  useEffect(() => {
    if (offen < 0) return undefined;
    lenisAnhalten(true);
    const taste = (e) => {
      if (e.key === "Escape") { e.preventDefault(); zu(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); weiter(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); weiter(-1); }
    };
    document.addEventListener("keydown", taste);
    schliessenKnopf.current?.focus();
    return () => {
      document.removeEventListener("keydown", taste);
      lenisAnhalten(false);
    };
  }, [offen, zu, weiter]);

  // Nach dem Schliessen zurueck dorthin, von wo aus geoeffnet wurde.
  useEffect(() => {
    if (offen >= 0) return;
    vorher.current?.focus?.();
    vorher.current = null;
  }, [offen]);

  const wurzel = typeof document === "undefined" ? null : document.getElementById("root");
  const b = offen >= 0 ? bilder[offen] : null;

  const lichtkasten = b && wurzel
    ? createPortal(
        <div
          className={`lichtkasten${prefersReducedMotion() ? " ist-ruhig" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label={t(b.alt)}
          onClick={zu}
        >
          <figure className="lichtkasten__rahmen" onClick={(e) => e.stopPropagation()}>
            <img
              src={grosseFassung(b.src)}
              alt={t(b.alt)}
              onError={(e) => {
                // Keine grosse Fassung da: die Vorschau tut es auch.
                if (!e.currentTarget.dataset.zurueck) {
                  e.currentTarget.dataset.zurueck = "1";
                  e.currentTarget.src = b.src;
                }
              }}
            />
          </figure>

          <button type="button" className="lichtkasten__zu" onClick={zu}
                  ref={schliessenKnopf} aria-label="Schließen">×</button>

          {bilder.length > 1 && (
            <>
              <button type="button" className="lichtkasten__pfeil lichtkasten__pfeil--zurueck"
                      onClick={(e) => { e.stopPropagation(); weiter(-1); }}
                      aria-label="Vorheriges Bild">‹</button>
              <button type="button" className="lichtkasten__pfeil lichtkasten__pfeil--vor"
                      onClick={(e) => { e.stopPropagation(); weiter(1); }}
                      aria-label="Nächstes Bild">›</button>
              <p className="lichtkasten__zaehler" aria-hidden="true">{offen + 1} / {bilder.length}</p>
            </>
          )}
        </div>,
        wurzel,
      )
    : null;

  return { oeffnen, lichtkasten };
}

/** Beschriftung fuer den Knopf um ein Bild. */
export function knopfTitel(t, bild) {
  const name = t(bild.titel);
  return name ? `${name} — größer ansehen` : "Bild größer ansehen";
}
