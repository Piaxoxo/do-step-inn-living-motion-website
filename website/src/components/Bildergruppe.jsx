import { useT } from "../i18n.js";
import { knopfTitel, useLichtkasten } from "./lichtkasten.jsx";

/**
 * Ein Raster aus Bildern, die sich anklicken und gross ansehen lassen.
 *
 * Die Vorschau ist ein Knopf, kein Bild in einem div: anders waere sie mit der
 * Tastatur nicht erreichbar.
 */
export default function Bildergruppe({ bilder, klasse, kindKlasse }) {
  const t = useT();
  const { oeffnen, lichtkasten } = useLichtkasten(bilder);

  return (
    <>
      <div className={klasse}>
        {bilder.map((bild, i) => (
          <button
            type="button"
            className={kindKlasse}
            key={bild.src}
            onClick={() => oeffnen(i)}
            aria-label={knopfTitel(t, bild)}
          >
            <img src={bild.src} alt={t(bild.alt)} loading="lazy" draggable="false" />
          </button>
        ))}
      </div>
      {lichtkasten}
    </>
  );
}
