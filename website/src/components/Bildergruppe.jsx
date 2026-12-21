import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useT } from "../i18n.js";
import { lenisAnhalten, prefersReducedMotion } from "../motion.js";

/** Aus "/img/x/foo.jpg" wird "/img/x/foo-gross.jpg" -- die Fassung fuer gross. */
const grosseFassung = (src) => src.replace(/\.(jpe?g|png|webp)$/i, "-gross.$1");

/**
 * Ein Raster aus Bildern, die sich anklicken und gross ansehen lassen.
 *
 * Die Vorschau ist ein Knopf, kein Bild in einem div: anders waere sie mit der
 * Tastatur nicht erreichbar. Gross geoeffnet liegt das Bild in einem Portal
 * direkt unter #root -- nicht in der Karte, weil die Karten beim Darueberfahren
 * gekippt werden und ein `transform` am Vorfahren jedes `position: fixed`
 * darunter zerreisst.
 */
export default function Bildergruppe({ bilder, klasse, kindKlasse }) {
  const t = useT();
  const [offen, setOffen] = useState(-1);
  const knoepfe = useRef([]);
  const schliessen = useRef(null);
  const zuletzt = useRef(-1);

  const zu = useCallback(() => setOffen(-1), []);
  const weiter = useCallback(
    (schritt) => setOffen((n) => (n < 0 ? n : (n + schritt + bilder.length) % bilder.length)),
    [bilder.length],
  );

  useEffect(() => {
    if (offen < 0) return undefined;
    zuletzt.current = offen;
    lenisAnhalten(true);
    const taste = (e) => {
      if (e.key === "Escape") { e.preventDefault(); zu(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); weiter(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); weiter(-1); }
    };
    document.addEventListener("keydown", taste);
    schliessen.current?.focus();
    return () => {
      document.removeEventListener("keydown", taste);
      lenisAnhalten(false);
    };
  }, [offen, zu, weiter]);

  // Nach dem Schliessen zurueck auf das Bild, von dem aus geoeffnet wurde.
  useEffect(() => {
    if (offen >= 0) return;
    const i = zuletzt.current;
    if (i >= 0) knoepfe.current[i]?.focus();
    zuletzt.current = -1;
  }, [offen]);

  const wurzel = typeof document === "undefined" ? null : document.getElementById("root");
  const b = offen >= 0 ? bilder[offen] : null;

  return (
    <>
      <div className={klasse}>
        {bilder.map((bild, i) => (
          <button
            type="button"
            className={kindKlasse}
            key={bild.src}
            ref={(el) => { knoepfe.current[i] = el; }}
            onClick={() => setOffen(i)}
            aria-label={t(bild.titel) ? `${t(bild.titel)} — größer ansehen` : "Bild größer ansehen"}
          >
            <img src={bild.src} alt={t(bild.alt)} loading="lazy" draggable="false" />
          </button>
        ))}
      </div>

      {b && wurzel && createPortal(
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
                  ref={schliessen} aria-label="Schließen">×</button>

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
      )}
    </>
  );
}
