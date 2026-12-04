import { useEffect, useRef, useState } from "react";
import { useT } from "../i18n.js";
import { prefersReducedMotion } from "../motion.js";

const TAKT = 5000;

/**
 * Diashow fuer den Header. Alle Bilder liegen uebereinander und werden per
 * Deckkraft gewechselt -- das laeuft auf dem Compositor und ruckelt nicht,
 * anders als ein Wechsel der Quelle.
 *
 * Bei reduzierter Bewegung steht sie still und zeigt das erste Bild; gewechselt
 * wird dann nur noch von Hand.
 */
export default function Diashow({ bilder, takt = TAKT, steuerung = true }) {
  const t = useT();
  const [i, setI] = useState(0);
  const [pausiert, setPausiert] = useState(false);
  const ruhig = useRef(false);

  useEffect(() => { ruhig.current = prefersReducedMotion(); }, []);

  useEffect(() => {
    if (pausiert || ruhig.current || bilder.length < 2) return;
    const uhr = setInterval(() => setI((n) => (n + 1) % bilder.length), takt);
    return () => clearInterval(uhr);
  }, [pausiert, bilder.length, takt]);

  const weiter = (schritt) =>
    setI((n) => (n + schritt + bilder.length) % bilder.length);

  const anhalten = steuerung
    ? {
        onMouseEnter: () => setPausiert(true),
        onMouseLeave: () => setPausiert(false),
        onFocusCapture: () => setPausiert(true),
        onBlurCapture: () => setPausiert(false),
      }
    : {};

  return (
    <div className={`diashow ${steuerung ? "" : "diashow--grund"}`} {...anhalten}>
      <div className="diashow__buehne">
        {bilder.map((b, n) => (
          <figure
            className={`diashow__bild ${n === i ? "ist-da" : ""}`}
            key={b.src}
            aria-hidden={n === i ? undefined : "true"}
          >
            <img
              src={b.src}
              alt={t(b.alt)}
              loading={n === 0 ? "eager" : "lazy"}
              fetchPriority={n === 0 ? "high" : undefined}
              draggable="false"
            />
            {steuerung && <figcaption>{t(b.titel)}</figcaption>}
          </figure>
        ))}
      </div>

      {steuerung && (
      <div className="diashow__steuerung">
        <button type="button" className="diashow__pfeil" onClick={() => weiter(-1)}
                aria-label="Vorheriges Bild">‹</button>
        <div className="diashow__punkte" role="tablist">
          {bilder.map((b, n) => (
            <button
              type="button"
              key={b.src}
              role="tab"
              aria-selected={n === i}
              aria-label={t(b.titel)}
              className={`diashow__punkt ${n === i ? "ist-da" : ""}`}
              onClick={() => setI(n)}
            />
          ))}
        </div>
        <button type="button" className="diashow__pfeil" onClick={() => weiter(1)}
                aria-label="Nächstes Bild">›</button>
      </div>
      )}
    </div>
  );
}
