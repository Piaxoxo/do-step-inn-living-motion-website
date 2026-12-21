import { useEffect, useRef, useState } from "react";
import { initMotion, scrolleZu } from "./motion.js";
import Preisrechner from "./components/Preisrechner.jsx";
import Diashow from "./components/Diashow.jsx";
import Bildergruppe from "./components/Bildergruppe.jsx";
import { knopfTitel, useLichtkasten } from "./components/lichtkasten.jsx";
import { SpracheContext, t as uebersetze, UI } from "./i18n.js";
import { useRoute } from "./router.js";
import { Link } from "./components/Link.jsx";
import Rechtsseite from "./pages/Rechtsseite.jsx";
import {
  IBE,
  KONTAKT,
  anfrageHref,
  HEADER_BILDER,
  ZIMMERTYPEN,
  ZIMMER_BILDER,
  ZIMMER_BILDER_HINWEIS,
  STANDORTE,
  VORTEILE,
  ZIELGRUPPEN,
  AUSSTATTUNG_TEXT,
  GEMEINSCHAFT_BILDER,
  PREIS_REGELN,
  KONDITIONEN,
  FIRMEN,
  INNSIDER,
  SPRACHEN,
} from "./data/content.js";

/**
 * Anfrage-Link. Bewusst außerhalb von App deklariert: Eine im Render erzeugte
 * Komponente ist bei jedem Durchlauf eine neue Identität, React hängt ihren
 * Teilbaum dann jedes Mal neu ein.
 */
function AnfrageLink({ sprache, ui, variant = "primary", label, betreff, text }) {
  const standardText =
    sprache === "de"
      ? "Hallo,\n\nich hätte eine Anfrage...\n\nZeitraum: \nPersonen: \nWunschstandort: "
      : "Hello,\n\nI have an enquiry...\n\nDates: \nPeople: \nPreferred location: ";
  const standardBetreff =
    sprache === "de" ? "Anfrage Do Step Inn Living" : "Enquiry Do Step Inn Living";
  return (
    <a className={`btn btn--${variant}`} data-magnet href={anfrageHref(betreff ?? standardBetreff, text ?? standardText)}>
      {label ?? ui.anfragen}
    </a>
  );
}

/**
 * Die Abschnittsnummern stehen nicht mehr im Text, sondern werden hier
 * vergeben. Sonst entsteht eine Luecke, sobald ein Abschnitt entfaellt -- und
 * beim Einschieben eines neuen hatte ich die Nummern schon einmal doppelt.
 */
const ABSCHNITTSFOLGE = [
  "pin", "vorteile", "zimmer", "buchen", "preise",
  "standorte", "innsider", "firmen", "konditionen", "kontakt",
];

export default function App() {
  const videoRef = useRef(null);
  const maskeRef = useRef(null);
  const [sprache, setSprache] = useState("de");
  // Die Buchungsmaske gehoert einem fremden Server. Laedt sein Skript nicht,
  // bliebe hier sonst ein leeres Loch statt eines Wegs zur Buchung.
  const [ibeFehlt, setIbeFehlt] = useState(false);
  const [pfad, gehe] = useRoute();

  useEffect(() => {
    let abgebrochen = false;
    const quelle = "https://ibe.uphotel.agency/ibe.min.js";
    const maske = document.querySelector("ibe-up");

    // Das Element wandert aus seinem Startplatz in den Abschnitt. React
    // rendert in diesen Behaelter nie Kinder, deshalb bleibt der Knoten dort
    // unangetastet.
    if (maske && maskeRef.current && maske.parentElement !== maskeRef.current) {
      maskeRef.current.appendChild(maske);
      const start = document.getElementById("ibe-start");
      if (start) start.remove();
    }

    // Angular meldet kein Custom Element an -- ob die Maske laeuft, zeigt sich
    // nur daran, dass sie in ihr Element hineingerendert hat. Ihre eigene
    // Fehlerbox zaehlt dabei nicht als Erfolg: lehnt die Schnittstelle des
    // Anbieters ab, zeichnet Angular ein .ibe-load-error, und das soll kein
    // Gast sehen -- dann zeigen wir lieber den Weg ueber die Anfrage.
    const laeuft = () =>
      Boolean(maske) &&
      maske.childElementCount > 0 &&
      !maske.querySelector(".ibe-load-error");

    // Das Skript-Tag in index.html setzt die Flagge selbst. Undefined heisst
    // "noch unterwegs" und zaehlt hier als nicht geladen.
    const befund = () => ({ geladen: window.__IBE_SKRIPT === true });

    const aufgeben = () => {
      clearInterval(takt);
      clearInterval(warten);
      clearTimeout(frist);
      clearTimeout(notbremse);
      setIbeFehlt(true);
      console.warn(
        "[Buchungsmaske] Skript geladen:", befund().geladen,
        "| <ibe-up> vorhanden:", Boolean(maske),
        "| Fehlerbox des Anbieters:", Boolean(maske?.querySelector(".ibe-load-error")),
        "| Quelle:", quelle,
      );
    };

    const takt = setInterval(() => {
      if (abgebrochen) return;
      // Die Fehlerbox ist ein endgueltiges Nein -- darauf zwoelf Sekunden zu
      // warten hiesse, den Abschnitt so lange leer stehen zu lassen.
      if (maske?.querySelector(".ibe-load-error")) return aufgeben();
      if (!laeuft()) return;
      clearInterval(takt);
      clearInterval(warten);
      clearTimeout(frist);
      clearTimeout(notbremse);
      setIbeFehlt(false);
    }, 300);

    // Keine feste Uhr: das Skript des Anbieters ist 4 MB gross und braucht auf
    // Mobilfunk gut und gerne zwanzig Sekunden. Eine Frist, die davor ablaeuft,
    // raeumt den Abschnitt weg, bevor Angular ueberhaupt starten konnte -- die
    // Maske waere am Handy nie zu sehen. Gewartet wird deshalb, bis das Skript
    // geladen ist, und erst danach laeuft die kurze Frist fuer das Zeichnen.
    let frist = null;
    const warten = setInterval(() => {
      if (abgebrochen || frist) return clearInterval(warten);
      if (!befund().geladen) return;
      clearInterval(warten);
      frist = setTimeout(() => {
        if (!abgebrochen && !laeuft()) aufgeben();
      }, 8000);
    }, 500);

    // Letzte Grenze, falls das Skript gar nicht ankommt.
    const notbremse = setTimeout(() => {
      if (!abgebrochen && !laeuft()) aufgeben();
    }, 45000);

    return () => {
      abgebrochen = true;
      clearInterval(takt);
      clearInterval(warten);
      clearTimeout(frist);
      clearTimeout(notbremse);
    };
  }, []);
  const istHome = pfad === "/";
  const ui = UI[sprache];
  // Faellt die Buchung weg, ruecken alle folgenden Nummern auf.
  const sichtbareAbschnitte = ABSCHNITTSFOLGE.filter((k) => k !== "buchen" || !ibeFehlt);
  const nummer = (schluessel) => {
    const i = sichtbareAbschnitte.indexOf(schluessel);
    return i < 0 ? "" : `${String(i + 1).padStart(2, "0")} — `;
  };
  const beschriftung = (schluessel) => nummer(schluessel) + ui[`${schluessel}Label`];
  const t = (w) => uebersetze(w, sprache);

  useEffect(() => initMotion({ video: videoRef.current, film: istHome }), [pfad, istHome]);
  useEffect(() => {
    document.documentElement.lang = sprache;
  }, [sprache]);

  // Die beiden Galerien behalten ihr eigenes Markup (Kippen, Parallaxe,
  // waagrechte Buehne) und teilen sich nur den Lichtkasten.
  const zimmerSchau = useLichtkasten(ZIMMER_BILDER);
  const innsiderSchau = useLichtkasten(INNSIDER.bilder);

  return (
    <SpracheContext.Provider value={sprache}>
      <div className="loader" data-loader aria-hidden="true">
        <span className="loader__mark">Do Step Inn <em>Living</em></span>
      </div>
      <div className="cursor" data-cursor aria-hidden="true" />

      {/* preload="none": am Handy wird der Film nie gezeigt, lud aber trotzdem
          967 KB Mobilfunkdaten herunter. Geladen wird er erst dort, wo er auch
          laeuft -- setupVideoScrub ruft dafuer load() auf. */}
      <video ref={videoRef} id="bgv" className="bg-video" poster="/img/hero-room.jpg"
             muted playsInline preload="none" aria-hidden="true" tabIndex={-1}>
        <source src="/bg.webm" type="video/webm" />
        <source src="/bg.mp4" type="video/mp4" />
      </video>
      <div className="mobile-poster" aria-hidden="true" />
      <div className="bg-tint" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="nav">
        <Link className="nav__logo" to="/" gehe={gehe}>Do Step Inn <em>Living</em></Link>
        <nav className="nav__links" aria-label={sprache === "de" ? "Abschnitte" : "Sections"}>
          {istHome
            ? ui.nav
                .filter(([, href]) => href !== "#buchen" || !ibeFehlt)
                .map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    // Nur abfangen, wenn der Abschnitt wirklich da ist --
                    // sonst soll der Browser seinen normalen Weg gehen.
                    if (scrolleZu(href)) e.preventDefault();
                  }}
                >
                  {label}
                </a>
              ))
            : <Link to="/" gehe={gehe}>{sprache === "de" ? "Zur Startseite" : "Back to home"}</Link>}
        </nav>
        <div className="nav__end">
          <div className="sprachwahl" role="group" aria-label={sprache === "de" ? "Sprache" : "Language"}>
            {SPRACHEN.map((s) => (
              <button key={s} type="button" className={s === sprache ? "an" : ""}
                      aria-pressed={s === sprache} onClick={() => setSprache(s)}>
                {s.toUpperCase()}
              </button>
            ))}
          </div>
          <span className="nav__progress" aria-hidden="true"><span data-progress-label>00</span></span>
          <AnfrageLink sprache={sprache} ui={ui} label={ui.anfragenKurz} />
        </div>
        <span className="nav__rule" aria-hidden="true"><span data-progress-bar /></span>
      </header>

      {istHome ? (
      <main className="page">
        <section id="home" className="hero">
          {/* Die Kopfbilder laufen als Hintergrund hinter der Schlagzeile.
              Der Schleier darueber ist kein Schmuck: die Schrift ist dunkel
              und muss ueber jedem Bild lesbar bleiben. */}
          <div className="hero__grund" aria-hidden="true">
            <Diashow bilder={HEADER_BILDER} takt={2600} steuerung={false} />
          </div>
          <div className="hero__text">
          <p className="eyebrow" data-reveal>{ui.heroEyebrow}</p>
          <h1 className="hero__title" data-reveal data-maske>
            {ui.heroTitel[0]}<br />{ui.heroTitel[1]}
          </h1>
          <p className="hero__lede" data-reveal>{ui.heroText}</p>
          <div className="actions" data-reveal>
            <AnfrageLink sprache={sprache} ui={ui} />
            <a className="btn btn--ghost" href="#preise">{ui.preisBerechnen}</a>
          </div>
          <p className="hero__cue" aria-hidden="true">{ui.weiterscrollen}</p>
          </div>
        </section>


        <section id="wohnen" className="stay" data-pin-section>
          <div className="stay__pin">
            <p className="label">{beschriftung("pin")}</p>
            <p className="stay__lines">
              {ui.pinZeilen.map((w, i) => (
                <span className="stay-word" key={i}>{w}{" "}</span>
              ))}
            </p>
          </div>
        </section>

        <section id="vorteile" className="produkte">
          <div className="section__head" data-reveal>
            <p className="label">{beschriftung("vorteile")}</p>
            <h2 data-maske>{ui.vorteileTitel}</h2>
            <p className="lede">{ui.vorteileText}</p>
          </div>
          <div className="produkte__grid">
            <ul className="ticks panel" data-reveal data-tiefe="1">
              {t(VORTEILE).map((v) => <li key={v}>{v}</li>)}
            </ul>
            <div className="panel note" data-reveal data-tiefe="2">
              <p className="label">{ui.zielgruppenTitel}</p>
              <ul className="ticks ticks--tight">
                {t(ZIELGRUPPEN).map((z) => <li key={z}>{z}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="zimmer" className="zimmertypen">
          <div className="section__head" data-reveal>
            <p className="label">{beschriftung("zimmer")}</p>
            <h2 data-maske>{ui.zimmerTitel}</h2>
            <p className="lede">{ui.zimmerText}</p>
          </div>
          <div className="zimmerschau" data-reveal>
            {ZIMMER_BILDER.map((b, i) => (
              <figure className="zimmerschau__bild" key={b.src} data-tiefe={String((i % 3) + 1)} data-kippen="5">
                <button type="button" className="bildknopf" onClick={() => zimmerSchau.oeffnen(i)}
                        aria-label={knopfTitel(t, b)}>
                  <img src={b.src} alt={t(b.alt)} loading="lazy" draggable="false" />
                </button>
                <figcaption>{t(b.titel)}</figcaption>
              </figure>
            ))}
          </div>
          {zimmerSchau.lichtkasten}
          <p className="zimmerschau__hinweis">{t(ZIMMER_BILDER_HINWEIS)}</p>

          <div className="typen__grid">
            {ZIMMERTYPEN.map((z, i) => (
              <article className="typ panel" key={z.id} data-reveal data-kippen="7" data-tiefe={String((i % 2) + 1)}>
                <p className="produkt__kern">{t(z.kern)}</p>
                <h3>{t(z.name)}</h3>
                <p className="muted">{t(z.text)}</p>
                {z.bilder && <Bildergruppe bilder={z.bilder} klasse="typ__bilder" kindKlasse="typ__bild" />}
              </article>
            ))}
          </div>
          <div className="panel note ausstattung" data-reveal>
            <div className="ausstattung__text">
              <p className="label">{ui.ausstattungTitel}</p>
              <p className="muted">{t(AUSSTATTUNG_TEXT)}</p>
            </div>
            <Bildergruppe bilder={GEMEINSCHAFT_BILDER} klasse="ausstattung__bilder" kindKlasse="ausstattung__bild" />
          </div>
        </section>

        {!ibeFehlt && (
          <section id="buchen" className="buchen">
            <div className="section__head" data-reveal>
              <p className="label">{beschriftung("buchen")}</p>
              <h2 data-maske>{ui.buchenTitel}</h2>
              <p className="lede">{t(IBE.hinweis)}</p>
            </div>
            {/* Hier landet die Angular-Anwendung des Anbieters. Sie steht bis
                zum Mounten in index.html; React rendert in diesen Behaelter
                nie Kinder, damit der fremde Knoten unangetastet bleibt. */}
            <div className="buchen__maske" data-reveal>
              <div className="buchen__ziel" ref={maskeRef} />
            </div>
          </section>
        )}

        <section id="preise" className="preise">
          <div className="section__head" data-reveal>
            <p className="label">{beschriftung("preise")}</p>
            <h2 data-maske>{ui.preiseTitel}</h2>
            <p className="lede">{ui.preiseText}</p>
          </div>
          <div data-reveal><Preisrechner /></div>
          <ul className="footnotes" data-reveal>
            {t(PREIS_REGELN).map((r) => <li key={r}>{r}</li>)}
          </ul>
        </section>

        <section id="standorte" className="standorte">
          <div className="section__head" data-reveal>
            <p className="label">{beschriftung("standorte")}</p>
            <h2 data-maske>{ui.standorteTitel}</h2>
            <p className="lede">{ui.standorteText}</p>
          </div>
          <div className="standorte__liste">
            {STANDORTE.map((s, i) => (
              <article className="standort panel" key={s.id} data-reveal data-kippen="5" data-tiefe={String((i % 3) + 1)}>
                <header>
                  <p className="standort__art">{t(s.art)}</p>
                  <h3>{s.name}</h3>
                  <p className="standort__adresse">{s.strasse} · {s.ort}</p>
                  <p className="standort__bahn">{t(s.bahnhof)}</p>
                </header>
                <p className="muted">{t(s.text)}</p>
                <p className="muted">{t(s.zusatz)}</p>
                <ul className="chips">
                  {t(s.merkmale).map((m) => <li key={m}>{m}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="innsider" className="innsider">
          <div className="section__head" data-reveal>
            <p className="label">{beschriftung("innsider")}</p>
            <h2 data-maske>{ui.innsiderTitel}</h2>
            <p className="lede">{t(INNSIDER.text)}</p>
            <ul className="ticks ticks--tight">
              {t(INNSIDER.punkte).map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <div className="galerie-buehne" data-galerie-buehne>
            <div className="galerie" data-galerie>
              {INNSIDER.bilder.map((b, i) => (
                <figure className="galerie__bild" key={b.src} data-tiefe={String((i % 3) + 1)}>
                  <button type="button" className="bildknopf" onClick={() => innsiderSchau.oeffnen(i)}
                          aria-label={knopfTitel(t, b)}>
                    <img src={b.src} alt={t(b.alt)} loading="lazy" draggable="false" />
                  </button>
                  <figcaption>{t(b.titel)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          {innsiderSchau.lichtkasten}
        </section>

        <section id="firmen" className="business">
          <div className="business__body" data-reveal>
            <p className="label">{beschriftung("firmen")}</p>
            <h2 data-maske>{ui.firmenTitel}</h2>
            <p className="lede">{ui.firmenText}</p>
            <ul className="ticks">
              {t(FIRMEN.vorteile).map((v) => <li key={v}>{v}</li>)}
            </ul>
            <AnfrageLink
              sprache={sprache}
              ui={ui}
              label={ui.firmenCta}
              betreff={sprache === "de" ? "Firmenanfrage Do Step Inn Living" : "Company enquiry Do Step Inn Living"}
              text={sprache === "de"
                ? "Guten Tag,\n\nwir möchten Mitarbeitende längerfristig unterbringen.\n\nZeitraum: \nAnzahl Personen: \nAnzahl Zimmer: \nWunschstandort: \n\nBeste Grüße"
                : "Hello,\n\nwe would like to accommodate staff long term.\n\nDates: \nNumber of people: \nNumber of rooms: \nPreferred location: \n\nBest regards"}
            />
          </div>
          <div className="panel note" data-reveal data-tiefe="2">
            <p className="label">{beschriftung("konditionen")}</p>
            <dl className="fakten fakten--eng">
              {KONDITIONEN.map((k) => (
                <div key={t(k.frage)}>
                  <dt>{t(k.frage)}</dt>
                  <dd>{t(k.antwort)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="kontakt" className="cta">
          <div data-reveal>
            <p className="label">{beschriftung("kontakt")}</p>
            <h2 data-maske>{ui.kontaktTitel}</h2>
            <p className="lede">{ui.kontaktText}</p>
          </div>
          <div className="actions" data-reveal>
            <AnfrageLink sprache={sprache} ui={ui} />
            <a className="btn btn--ghost" href={KONTAKT.telefonHref}>{ui.anrufen}</a>
          </div>
          <dl className="contact" data-reveal>
            <div><dt>{ui.eMail}</dt><dd><a href={anfrageHref("Anfrage", "")}>{KONTAKT.email}</a></dd></div>
            <div>
              <dt>{ui.reservierung}</dt>
              <dd>
                <a href={KONTAKT.telefonHref}>{KONTAKT.telefon}</a>
                <span className="zeile muted">{t(KONTAKT.telefonZeiten)}</span>
              </dd>
            </div>
            <div>
              <dt>{ui.rezeption}</dt>
              <dd>
                <a href={KONTAKT.rezeptionHref}>{KONTAKT.rezeption}</a>
                <span className="zeile muted">{t(KONTAKT.rezeptionZeiten)}</span>
              </dd>
            </div>
            <div>
              <dt>{ui.adresse}</dt>
              <dd>{STANDORTE.map((s) => <span key={s.id} className="zeile">{s.strasse}, {s.ort}</span>)}</dd>
            </div>
          </dl>
        </section>
      </main>
      ) : (
        <Rechtsseite pfad={pfad} />
      )}

      <footer className="footer">
        <p className="footer__mark">Do Step Inn <em>Living</em></p>
        <p className="footer__claim">{ui.claim}</p>
        <div className="footer__cols">
          <div>
            <p className="label">{ui.kontaktLabel}</p>
            <p>
              <a href={anfrageHref("Anfrage", "")}>{KONTAKT.email}</a><br />
              <a href={KONTAKT.telefonHref}>{KONTAKT.telefon}</a><br />
              <a href={KONTAKT.rezeptionHref}>{KONTAKT.rezeption}</a>
            </p>
          </div>
          <div>
            <p className="label">{ui.standorteTitel.replace(".", "")}</p>
            <p>{STANDORTE.map((s) => <span key={s.id} className="zeile">{s.strasse}, {s.ort}</span>)}</p>
          </div>
          <div>
            <p className="label">{ui.rechtliches}</p>
            <p>
              <Link to="/impressum" gehe={gehe}>{sprache === "de" ? "Impressum" : "Legal notice"}</Link><br />
              <Link to="/datenschutz" gehe={gehe}>{sprache === "de" ? "Datenschutz" : "Privacy"}</Link><br />
              <Link to="/agb" gehe={gehe}>AGB</Link><br />
              {KONTAKT.betreiber}
            </p>
          </div>
        </div>
      </footer>
    </SpracheContext.Provider>
  );
}
