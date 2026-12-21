# Brand Kit — Do Step Inn Living

Verbindliche Grundlage für Gestaltung und Sprache dieses Projekts.
Vor jeder Änderung an der Website oder an Medien lesen.

Quellen: die Website-Texte, der Firmenflyer „Ihr Langzeit-Hotel in Wien", das Logo und das
Farbblatt — alle vom Betreiber übermittelt. Nichts hier ist erfunden. Wo sich Quellen
widersprechen, steht der Widerspruch unter [Offene Punkte](#offene-punkte), statt still
aufgelöst zu werden.

---

## 1. Was Do Step Inn Living ist

- **Produkt:** Wohnen auf Zeit — möblierte Apartments bzw. Zimmer für Kurz- und
  Langzeitaufenthalte in Wien
- **Nicht:** ein Social-Hostel, kein Städtetrip-Produkt, kein Nightlife
- **Anlässe:** Geschäftsreise, Projektarbeit, Studium, Übergangslösung
- **Zweite Zielgruppe (B2B):** Unternehmen, die Mitarbeitende längerfristig unterbringen —
  Projekteinsatz, temporäre Teamunterbringung, langfristige Stationierung
- **Claim:** *Dein Zuhause auf Zeit.*
- **Betreiber:** Kern Beherbergungsbetriebs GmbH

### Tonalität

unkompliziert · klar · ruhig · verlässlich · sachlich-warm

Kurze Sätze. Keine Superlative, keine Buchungsmaschinen-Rhetorik. Das Versprechen ist
Planbarkeit, nicht Aufregung. Leitsatz aus dem eigenen Material:

> „Ein Aufenthalt sollte sich nie kompliziert anfühlen — sondern klar, flexibel und zuverlässig."

**Duzen oder siezen:** Die Endkunden-Texte duzen („was du brauchst"), die Firmentexte siezen
(„Ihr Projekt"). Das ist bewusst getrennt und wird auf der Seite so gehalten: Wohn-Sektionen
duzen, die Firmen-Sektion siezt.

---

## 2. Farben

Aus dem Farbblatt und dem Logo gemessen, nicht geschätzt.

```css
:root {
  --paper:     #FFFFFF;
  --paper-2:   #F4FFFB;  /* mintgetöntes Weiß, aus dem Flyer */
  --sand:      #E8DCCF;  /* Farbblatt */
  --sand-deep: #D8CBBA;
  --mint:      #5ED6B2;  /* Farbblatt, Primärakzent */
  --mint-soft: #A9E9D6;  /* Flyer-Flächen */
  --mint-deep: #00875F;  /* dunkles Ende des Logo-Verlaufs */
  --blush:     #D8A7A0;  /* Farbblatt */
  --sky:       #84C2D8;  /* Flyer-Kopfband */
  --ink:       #191919;
  --ink-soft:  #3E4F4A;
  --muted:     #6B7A75;
}
```

Regeln:

- **Hell ist die Grundhaltung.** Weiß und mintgetöntes Weiß tragen die Flächen. Kein dunkler Modus.
- **Mint ist der Markenakzent** — Linien, Punkte, Hervorhebungen. `--mint-deep` für Text und
  Buttons, weil `--mint` auf Weiß keinen ausreichenden Kontrast hat.
- **Sand** ist der warme Gegenpol: Boden, Footer, ruhige Flächen.
- **Blush** sparsam für Wärme und für Hinweise.
- **Sky** selten, als zweiter kühler Akzent.
- Fließtext immer mindestens WCAG AA (4,5:1). `--ink` auf Weiß liegt bei etwa 17:1.

---

## 3. Typografie

Das Logo setzt „Do Step Inn" in eine kontrastreiche Serife und „Living" in eine Schreibschrift.
Die Website greift das über die Serifen-Überschrift und ein kursives „Living" auf — die
Schreibschrift selbst wird nicht nachgebaut, dafür gibt es das Logo.

```css
--font:      "Inter", system-ui, sans-serif;          /* Fließtext, Labels */
--font-head: "Playfair Display", Georgia, serif;      /* Überschriften, Wortmarke */
```

Zahlen in Preistabellen mit `font-variant-numeric: tabular-nums`, damit Spalten stehen.

---

## 4. Bildsprache

- helles Tageslicht, ruhige Flächen, echte Materialien
- Wohnsituationen statt Hotelrepräsentation: Schreibtisch am Fenster, Küche, aufgeräumte Ruhe
- keine Nachtaufnahmen, kein Neon, keine Partyszenen
- keine Menschenmassen; wenn Menschen, dann beiläufig und einzeln
- kein Text, keine Logos, keine Preisschilder im Bild

**Aktueller Stand:** Die Fotos im InnSider-Abschnitt sind echt (aus dem Drive-Ordner des
Betreibers). Alles andere — Raumbilder und Hintergrundfilm — sind prozedurale Platzhalter
(`scripts/generate_placeholder_media.py`) in dieser Palette; sie geben Licht und Stimmung vor,
zeigen aber keine Räume. Echtes Raum-Bildmaterial ersetzt sie 1:1 an denselben Pfaden.

Die Restaurantfotos sind dunkel und warm und stehen damit quer zur hellen Marke. Sie funktionieren
als Karten auf hellem Grund im InnSider-Abschnitt — als durchgehende Bildsprache der Seite
funktionieren sie nicht.

---

## 5. Gesicherte Fakten

Direkt aus dem übermittelten Material — auf der Website verwendbar.

| Feld | Wert | Quelle |
|---|---|---|
| Adresse | Wurmbstraße 36, 1120 Wien | Website, Flyer-Karte |
| E-Mail | reservierung@dostepinn.at | Website, Flyer |
| Telefon | +43 676 3682844 | Website, Flyer |
| Erreichbarkeit | Mo–Fr 08:00–17:00 Uhr | Website |
| Betreiber | Kern Beherbergungsbetriebs GmbH | Website |
| Website | https://dostepinn-living.at/ | Website |
| AGB | https://dostepinn-living.at/contact-copy/ | Website |

**Zimmerkategorien:** Einzelzimmer, Doppelzimmer (1 PAX / 2 PAX), Zweibettzimmer,
Dreibettzimmer, Vierbettzimmer.

**Ausstattung je Apartment (Website):** voll möbliert & bezugsfertig · eigene Küche oder
Kitchenette · modernes Bad · WLAN inklusive · gute öffentliche Anbindung · flexible Mietdauer.

**Ausstattung je Zimmer (Flyer):** private Dusche/WC · Sat-TV & High-Speed WLAN · Klimaanlage ·
Mini-Kühlschrank; aufgebettet übergeben, regelmäßig vom Housekeeping serviciert.

**InnSider Restaurant, im Haus (Flyer):** Frühstücksbuffet täglich 07:30–10:30 · frühere
Frühstückszeiten nach Absprache · warme Küche Mo–Fr 11:00–19:00 · Konsumation auf
Firmenrechnung möglich.

**Preise 3–5 Nächte, netto (Website):** Einzelzimmer 39,60 € · Doppelzimmer 1 PAX 43,20 € ·
Doppelzimmer 2 PAX 47,60 € · Zweibettzimmer 49,60 € · Dreibettzimmer 56,80 € ·
Vierbettzimmer 63,60 €. Zzgl. MwSt. und Ortstaxe. Ab 3 Monaten Vertragsdauer entfällt die
Ortstaxe; in Wochen- und Monatspreisen ist nach 2 Wochen eine Zusatzreinigung inkludiert.

**Zusatzleistungen, netto (Website):** Frühstück 9,82 € · Abendessen 12,90 € (Mo–Fr 14:00–19:00) ·
Bleibezimmer Service 7,27 € · Zusatzreinigung 14,55 € · Zusatzreinigung bei
MitarbeiterInnenwechsel 19,64 € · Parken WIPARK Garage 16,50 € · Parken Park&Ride Hetzendorf
4,60 €. Parken extern, diverse Tarife.

**Lage (nur was die Flyer-Karte selbst benennt):** Bahnhof Wien Meidling (U6, S-Bahn, Fernzüge),
Euro Plaza, WIPARK Garage, Park&Ride Hetzendorf, A2/A23 Richtung Süden, Wienerberg/Business
Park Wien. **Keine Geh- oder Fahrzeiten** — das Material nennt keine.

---

## Offene Punkte

Nicht erfunden, nicht stillschweigend entschieden. Jeder Punkt braucht eine Antwort vom Betreiber.

### 1. Preisstand — entschieden: Firmenflyer

Verbindlich sind die **Bruttopreise des Firmenflyers, inkl. USt. und Ortstaxe**. Die Nettopreise
der Website werden nicht mehr verwendet; der Rechner und die Tabelle rechnen ausschließlich mit
dem Flyer-Stand. Die frühere Gegenüberstellung bleibt hier nur zur Nachvollziehbarkeit stehen.

<details>
<summary>Die alte Diskrepanz (historisch)</summary>

Die Website führt Nettopreise, der Flyer Bruttopreise inklusive USt. und Ortstaxe — und die
Differenz ist nicht durch Steuern erklärbar:

| Kategorie | Website netto | Flyer brutto |
|---|---:|---:|
| Einzelzimmer | 39,60 | 48,00 |
| Doppelzimmer 1 PAX | 43,20 | 51,20 |
| Doppelzimmer 2 PAX | 47,60 | 55,00 |
| Zweibettzimmer | 49,60 | 55,00 |
| Dreibettzimmer | 56,80 | 60,00 |
| Vierbettzimmer | 63,60 | 68,00 |

Zusätzlich: Auf der Website kosten Doppelzimmer 2 PAX und Zweibettzimmer unterschiedlich viel
(47,60 / 49,60), im Flyer gleich viel (beide 55,00).
Auch die Zusatzleistungen unterscheiden sich (Frühstück 9,82 netto vs. 10,80 brutto; Abendessen
12,90 vs. 15,80; Zusatzreinigung 14,55 vs. 16,00; Park&Ride 4,60 vs. 4,99).

</details>

**Zwei Punkte bleiben offen:** Der „Bleibezimmer Service" (7,27 € netto) steht nur auf der Website
und hat keine Entsprechung im Flyer — er ist deshalb **nicht** im Rechner. Und die beiden Quellen
beschreiben den Reinigungsrhythmus unterschiedlich (Flyer: wöchentlich inkludiert; Website: nach
2 Wochen). Die Seite folgt dem Flyer, weil auch die Preise von dort stammen.

### 2. Apartment oder Hotelzimmer? — beantwortet

Es sind **zwei Produkte**, nicht ein Widerspruch: **Mini-Apartments mit eigener Küche** und
**Apartmentzimmer mit geteilter Küche**. Beide Quellen hatten recht, nur über Verschiedenes.
Die Seite führt sie als zwei Angebote nebeneinander.

### 3. Schreibweise der Adresse

Flyer-Textblock: „Wurmbsstraße 36". Flyer-Karte und Website: „Wurmbstraße 36".
Die Seite verwendet **Wurmbstraße 36** (zwei Quellen gegen eine).

### 4. Kaputter Telefonlink auf der Live-Website

Die übermittelte Website-Fassung verlinkt die Telefonnummer auf `tel:202-555-0188` — eine
Platzhalternummer aus einem Template. Angezeigt wird die richtige Nummer, gewählt die falsche.
**Auf dieser Seite korrigiert**, auf der Live-Website vermutlich noch offen.

### 5. Kleinere Unstimmigkeiten im Flyer

- Die Spalte „Ø €/Pers./Nacht" beim Wochenpreis führt Werte pro Zimmer, nicht pro Person
  (z. B. 329,00 ÷ 7 = 47,00 — das ist der Zimmerpreis, bei 2 PAX wären es 23,50).
- Einzelzimmer-Monatspreis: 798,00 ÷ 30 = 26,60, angegeben sind 27,00.

### 6. Eine Eigenheit der Preisstaffel

Sechs Nächte im Einzelzimmer kosten 288 €, sieben nur 287 €. Bei 29 gegen 30 Nächten sind es
398 € Unterschied. Das ist die Staffel des Betreibers, keine Rechenfehler — der Rechner glättet
sie nicht still, sondern blendet einen Hinweis ein („30 Nächte kosten 398 € weniger als 29 —
übernehmen?"). Falls das so nicht gewollt ist, gehört die Staffel angepasst, nicht der Rechner.

### 7. Weiterhin nicht übermittelt

- URL der Buchungsmaschine des Hotels (alles andere läuft ohnehin über Anfrage)
- Namen, Adressen und Preise der **weiteren Standorte** — der Betreiber möchte dafür werben,
  es liegen aber keine Angaben vor
- Check-in/Check-out-Zeiten, Zahlungsarten
- Impressum und Datenschutzerklärung für *Living*. Ein Impressum von einer anderen Seite zu
  kopieren geht nicht: Es muss den tatsächlichen Betreiber mit Firmenbuchnummer, UID und
  Geschäftsführung nennen. Eine Datenschutzerklärung ist zusätzlich nötig.
- Google-Bewertungen als zitierbarer Text (ein eingebettetes Google-Widget würde fremde Skripte
  laden und einen Cookie-Banner nach sich ziehen)
- Gehzeiten zu Bahnhof Meidling & Co. — das Material nennt keine, erfunden wird keine
- englische Fassung: der Betreiber will DE **und** EN, die Übersetzungen liegen nicht vor
- **echtes Bildmaterial der Räume.** 13 Fotos im Drive-Ordner sind größer als 10 MB und damit
  über den Connector nicht erreichbar; die 14 ladbaren zeigen alle das InnSider Restaurant.

---

## Nachtrag — das Living-Webdokument

`DoStepInn-Living_Web_English.docx` hat das Fundament verschoben und einiges
beantwortet, was vorher offen war. **Es gilt jetzt als führende Quelle für
Produkt, Standorte und Preise**, weil es die Living-Webinhalte selbst sind.

### Vier Standorte, nicht einer

| Standort | Adresse | Bahnhof |
|---|---|---|
| Do Step Inn Hotel (Hauptstandort) | Felberstraße 20, 1150 Wien | Westbahnhof · 3 Min zu Fuß |
| Do Step Inn Meidling | Wurmbstraße 36, 1120 Wien | Wien Meidling · 3 Min zu Fuß |
| Do Step Inn Central | Südtiroler Platz 3, 1040 Wien | Hauptbahnhof · gegenüber |
| Do Step Inn Kollergasse | Kollergasse 9, 1030 Wien | Wien Mitte · in der Nähe |

Damit sind auch die **Gehzeiten belegt** — sie stammen aus dem Dokument des
Betreibers, nicht aus einer Schätzung.

### Vier Zimmertypen statt sechs Kategorien

Standard Zimmer · Standard Zimmer mit Hochbett · Premium Zimmer · Mini-Apartment.
Die früheren Kategorien des Firmenflyers (Einzel-, Doppel-, Zwei-, Drei-,
Vierbettzimmer) sind ein anderes Modell und passen nicht dazu.

### Die dritte Preisliste — und warum sie gilt

Es liegen inzwischen **drei** Preisstände vor:

1. Website netto (Einzelzimmer 39,60 €/Nacht)
2. Firmenflyer brutto (Einzelzimmer 48,00 €/Nacht, 798 €/Monat)
3. **Living-Webdokument** (Standard 1 Person: 37 € Tag / 175 € Woche / 528 € Monat)

Der Betreiber hatte zuvor den Firmenflyer als verbindlich benannt. Das war,
bevor dieses Dokument vorlag. Der Rechner arbeitet jetzt mit **Liste 3**, weil
nur sie zu den vier Zimmertypen und den vier Standorten passt — mit den
Flyer-Kategorien ließe sich der Rechner gar nicht bauen. **Das gehört
bestätigt.** Ein Wechsel zurück ist eine Änderung in `content.js`, sonst nichts.

Regeln aus dem Dokument: Einzelne Tage sind nicht buchbar, der Tagespreis
verlängert nur einen Wochen- oder Monatsaufenthalt. Wochenpreis ab 7 Nächten.
Monatspreis immer für 30 Nächte. Preise inklusive aller Steuern und
Serviceleistungen, Strom und Instandhaltung inbegriffen. Keine Kaution außer
40 € Schlüsselkaution, die zurückerstattet wird.

### Wie der Rechner staffelt

Er sucht die **günstigste Kombination**, die den Aufenthalt abdeckt, nicht die
naheliegendste. 13 Nächte werden als zwei Wochen abgerechnet (350 €), weil eine
Woche plus sechs Tage 397 € kosten würde. 49 Nächte als Monat plus drei Wochen
(1.053 €) statt als zwei Monate (1.056 €). Das ist bewusst so: Eine gierige
Rechnung von der größten Einheit abwärts stellt Gästen regelmäßig zu viel in
Rechnung. Geprüft wird das in `scripts/test-preis.mjs` — unter anderem, dass
kein längerer Aufenthalt je billiger ist als ein kürzerer.

### Was das Dokument noch offen lässt

- Ein **FAQ** und ein **„Über uns"** sind im Dokument als Wunsch vermerkt, aber
  ohne Inhalt („[Reiter] Kontakt + [Reiter] FAQ — fehlt").
- Der Wunsch nach einem **Stadtplan** bei den Standorten ist notiert. Eine
  eingebettete Karte lädt fremde Skripte und zieht einen Cookie-Banner nach
  sich — dazu braucht es eine Entscheidung.
- Die **deutschen Fassungen** der Standort- und Zimmertexte sind Übersetzungen
  des englischen Originals durch Claude und **nicht freigegeben**.
- Das Dokument nennt den Copyright-Platzhalter „XXXX" und verweist auf
  Impressum, AGB und Datenschutz — die Inhalte fehlen weiterhin.

---

## Nachtrag 2 — Entscheidungen des Betreibers

**Preise: Firmenflyer, endgültig.** Der Rechner arbeitet mit der Flyer-Tabelle
(Einzelzimmer 48 / 287 / 798 usw.) und den sechs Zusatzleistungen des Flyers.
Die Netto-Liste der Website und die Staffel aus dem Living-Webdokument sind
damit vom Tisch. Die Zimmertypen (Standard, Standard mit Hochbett, Premium,
Mini-Apartment) bleiben als **Ausstattungsbeschreibung** stehen; die Kategorien
im Rechner beschreiben die **Belegung**. Auf der Seite steht ein Satz, der
genau das erklärt — sonst wirkt es wie ein Widerspruch.

**Rechtsseiten liegen jetzt im eigenen Design** unter `/impressum`,
`/datenschutz` und `/agb`, nicht mehr als Fremdlinks:

- *Impressum* trägt die Angaben aus dem veröffentlichten Impressum der Kern
  Beherbergungsbetriebs GmbH — dieselbe Gesellschaft, dieselbe Adresse wie der
  Living-Hauptstandort Felberstraße 20.
- *Datenschutzerklärung* beschreibt, was diese Seite technisch tatsächlich tut:
  keine Cookies, keine Analyse, kein Formular, Hosting bei Vercel, Schriften von
  Google. Kurz, weil die Seite wenig tut.
- *AGB* sind **absichtlich unfertig** — nur die Gliederung, die ein
  Beherbergungsvertrag üblicherweise abdeckt. Vertragsbedingungen erfindet hier
  niemand.

Alle drei tragen einen sichtbaren Hinweis, dass sie juristisch zu prüfen sind.

**Räumlichkeit ohne WebGL.** Karten kippen unter dem Zeiger, die Galerie dreht
sich beim Scrollen leicht in den Raum, der Hero atmet mit der Maus, der
Hauptknopf zieht den Zeiger an, Überschriften werden hinter einer Maske
aufgedeckt. Alles CSS-3D auf dem Compositor — kein zusätzliches Ladegewicht,
und auf Touch sowie bei `prefers-reduced-motion` fällt es ersatzlos weg.

### AGB — Entwurf statt Gliederung

Die AGB sind jetzt ausformuliert: 15 Paragraphen, 49 Absätze. Ausgeschrieben ist,
was das Material des Betreibers deckt — Preise und Ortstaxe aus dem Firmenflyer,
die 40-€-Schlüsselkaution, Kündigung zum Monatsende, Rauchverbot, Haustiere und
Barrierefreiheit auf Anfrage, der Reinigungsrhythmus, die Firmenrechnung, die
vier Standorte.

**13 Stellen bleiben bewusst offen** und sind im Vertragstext sichtbar als
solche markiert, in eigener Farbe und mit eigener Marke — sie sehen absichtlich
nicht wie Vertragstext aus, weil sie keiner sind:

| Paragraph | Was fehlt |
|---|---|
| § 2 Vertragsabschluss | Bindungsfrist eines Angebots |
| § 5 Zahlung | Zahlungszeitpunkt, Zahlungsziel, Zahlungsarten, Anzahlung, Verzugsfolgen |
| § 6 Kaution | Höhe bei Nebenwohnsitz |
| § 7 Aufenthalt | Check-in- und Check-out-Zeiten, Selbst-Check-in, späterer Check-out |
| § 8 Kündigung | Kündigungsfrist und Form |
| § 9 Storno | Fristen und Sätze, Ersatzperson, Nichtanreise |
| § 10 Hausordnung | Ruhezeiten, Besuchsregeln, verlorene Schlüssel |
| § 12 Haftung | Formulierung gegenüber Verbrauchern |
| § 15 Schluss | Gerichtsstand |

Fristen, Beträge und die Rechtswahl sind unternehmerische Entscheidungen. Eine
erfundene Zahl in einem Vertragstext bindet später jemanden — deshalb steht dort
keine. Der gesamte Text gehört vor einer Veröffentlichung anwaltlich geprüft;
besonders § 9 und § 12, weil Stornosätze und Haftungsausschlüsse gegenüber
Verbraucherinnen und Verbrauchern nur eingeschränkt zulässig sind.

Die englische Fassung trägt den Hinweis, dass im Zweifel die deutsche gilt.

## Nachtrag 3 — Bildmaterial: Hotelzimmer und Apartmentzimmer sehen anders aus

Vom Betreiber am 02.11.2026 bestätigt, nachdem beide Serien nebeneinander lagen:

- **Hotelzimmer** — helle Dachzimmer, weiße und hellgraue Wände, helles Holz,
  Fenster oder Dachfenster mit Stadtblick, kühles Tageslicht. Das sind die
  Aufnahmen aus dem Drive-Ordner „Do Step Inn Living Haus und HotelZimmer"
  (`2.jpg`, `3.jpg`, `9.jpg`, `DSC06150.jpg`), die jetzt im Bildband der
  Zimmer-Sektion liegen.
- **Apartmentzimmer** — gelbe Wände, Hochbett mit Holzleiter, Holzdecke,
  dunkler Boden, Kunstlicht. Dazu die Gemeinschaftsküche mit Ziegelwand und
  der geteilte Sanitärbereich.

Das ist kein Stilunterschied zwischen zwei Fotografen, sondern **zwei
Produkte**. Bilder der einen Serie dürfen nicht für die andere stehen, und ein
Bildband ohne Angabe, welche Serie es zeigt, wird als Abbildung der vier
Zimmertypen gelesen. Deshalb trägt das Band in der Zimmer-Sektion die Zeile
„Aufnahmen aus den Hotelzimmern" (`ZIMMER_BILDER_HINWEIS`).

**Noch offen:** welcher Standort zu welcher Serie gehört. Der Standorttext zu
Meidling nennt „viele Standard Zimmer mit Hochbett", was zu den gelben Zimmern
passen würde — bestätigt ist das nicht, also steht es nirgends auf der Seite.
Ebenso offen, welcher der vier Zimmertypen auf welchem Foto zu sehen ist.

## Nachtrag 4 — Standorte: Hotels und Apartmentwohnungen sind nicht dasselbe

Vom Betreiber am 02.11.2026 korrigiert: Kollergasse ist **kein Do Step Inn**,
sondern eine Apartmentwohnung. Dasselbe gilt für den Südtiroler Platz.
Apartmentwohnungen gibt es außerdem in der Felberstraße, also am selben Ort wie
das Hotel.

Auf der Seite standen beide fälschlich als „Do Step Inn Kollergasse" und
„Do Step Inn Central" — das liest sich wie zwei weitere Hotels. Jetzt:

| Adresse | Was es ist |
|---|---|
| Felberstraße 20, 1150 | Do Step Inn Hotel **und** Apartmentwohnungen |
| Wurmbstraße 36, 1120 | Do Step Inn Meidling (Hotel) |
| Südtiroler Platz 3, 1040 | Apartmentwohnung |
| Kollergasse 9, 1030 | Apartmentwohnung |

**Noch offen:** wie die Apartmentwohnungen offiziell heißen. „Apartmentwohnung
<Adresse>" ist meine Behelfsbezeichnung, damit nichts fälschlich als Hotel
firmiert — kein Name, den der Betreiber bestätigt hätte.

## Nachtrag 5 — Buchungsmaschine

Betreiber hat den Einbettungscode geliefert (uphotel.agency, Schlüssel in
`content.js` unter `IBE`). Skript und Stylesheet liegen in `website/index.html`,
die Maske steht im Abschnitt „Buchen" vor dem Preisrechner.

Drei Dinge, die daran hängen:

1. **Nur Hotelzimmer sind online buchbar.** Apartment- und Langzeitzimmer
   laufen über Anfrage — steht als Hinweis über der Maske.
2. **Die Datenschutzerklärung musste geändert werden.** Sie behauptete „keine
   Cookies, keine Analyse". Die Maske lädt von einem fremden Server, überträgt
   dabei die IP-Adresse und setzt für den Buchungsvorgang in der Regel Cookies.
   Der Abschnitt heißt jetzt „Keine Analyse, kein Tracking" und es gibt einen
   eigenen Abschnitt „Buchungsmaske", als Warnung markiert.
3. **Nicht getestet.** `ibe.uphotel.agency` ist in der Entwicklungsumgebung per
   Netzwerk-Policy gesperrt. Geprüft ist nur, dass das Element im DOM steht und
   dass der Auffangfall greift, wenn das Skript nicht lädt. Ob die Maske
   richtig aussieht und funktioniert, muss am Livestand geprüft werden.

**Noch offen für die Rechtsprüfung:** wer der Anbieter firmenrechtlich ist
(Name, Adresse), ob ein Auftragsverarbeitungsvertrag besteht, und ob die Maske
erst nach einer Einwilligung geladen werden darf statt sofort.

### Entscheidung zur Einwilligung (02.11.2026)

Gefragt, ob die Buchungsmaske erst nach einer Einwilligung geladen werden darf:
**Betreiber hat „sofort laden" entschieden.** So ist es gebaut — Skript und
Stylesheet liegen in `index.html` und laufen bei jedem Seitenaufruf.

Die Entscheidung ändert nichts an der Sachlage, die in der
Datenschutzerklärung steht: die Maske lädt von einem fremden Server und
überträgt die IP-Adresse jedes Besuchers, auch wenn er sie nicht benutzt. Der
Abschnitt „Buchungsmaske" bleibt deshalb markiert, damit die Rechtsprüfung ihn
sieht. Offen bleiben dort weiterhin: Firma und Adresse des Anbieters sowie der
Auftragsverarbeitungsvertrag.

## Nachtrag 6 — Warum die Buchungsmaske nicht startete (01.12.2026)

Mit Netzzugang zum Anbieter aufgeklärt. Es waren **zwei** Ursachen, nicht eine.

**1. Die Maske ist kein Custom Element, sondern eine Angular-Anwendung.**
`ibe.min.js` enthält kein einziges `customElements.define`. Stattdessen:

    var t = document.querySelector("ibe-up");
    if (t) { var n = t.getAttribute("ibe-key"); … }

Das läuft **einmal beim Start**. Unser Skript steht am Ende des Body, React
rendert aber erst danach — Angular fand nichts und startete nie. Das Element
steht jetzt fest in `index.html`, außerhalb des Sichtfelds, und React holt es
nach dem Mounten an seinen Platz im Abschnitt „Buchen". Deshalb darf dort auch
kein `<ibe-up>` mehr aus JSX kommen.

**2. Der Zugangsschlüssel ist auf eine Domain beschränkt.** Nach dem Start ruft
Angular `https://ibe-server.myibe.com/api/ibe/connect` und bekommt:

    {"name":"IbeDomainNotWhiteListed","status":403,
     "message":"Access Denied. The domain … has not been whitelisted"}

Direkt gegen die Schnittstelle geprüft, mit dem Schlüssel aus `content.js`:

| Herkunft | Antwort |
|---|---|
| `https://dostepinn-living.at` | besteht die Prüfung (406, kein 403) |
| `https://www.dostepinn-living.at` | nicht freigeschaltet |
| `https://dostepinn.at`, `https://www.dostepinn.at` | nicht freigeschaltet |
| `https://do-step-inn-living-web.vercel.app` | nicht freigeschaltet |

**Freigeschaltet ist genau `dostepinn-living.at`, ohne www.** Jede andere
Adresse — die Vercel-Adresse, eine neue Subdomain, auch `www.` davor — muss der
Anbieter zusätzlich eintragen, sonst bleibt die Maske leer.

Lehnt die Schnittstelle ab, zeichnet Angular eine eigene Fehlerbox
(`.ibe-load-error`). Die ist per CSS verborgen und zählt in `App.jsx`
ausdrücklich **nicht** als gestartete Maske — an ihrer Stelle steht der Weg
über die Anfrage.

## Nachtrag 7 — Kopfbilder: Diashow statt Band (04.12.2026)

Die vier Kopfbilder lagen zuerst als schmales Band nebeneinander. In einem
Band von rund 1100 px Breite bleiben pro Bild keine 270 px — ein Hochformat
wird darin auf einen Streifen beschnitten, und weil die Dateien zusätzlich
auf 1400 px und Qualität 82 herunterexportiert waren, war die Kompression
sichtbar. Beides zusammen hat die Bilder billig aussehen lassen.

Jetzt:

- **Eine Diashow**, ein Bild groß in der rechten Hero-Spalte. Alle fünf
  Sekunden wird überblendet (Deckkraft, nicht Quellwechsel — das läuft auf
  dem Compositor und ruckelt nicht). Pfeile und Punkte zum Weiterklicken,
  Pause beim Darüberfahren, Stillstand bei reduzierter Bewegung.
- **Neu exportiert** aus den Originalen: 2000 px lange Kante, Qualität 90,
  volles Farb-Sampling (4:4:4), leichtes Nachschärfen. Zusammen 1,6 MB für
  vier Bilder; nur das erste lädt sofort, die übrigen faul.
- **Rahmen nach Gerät:** am Desktop trägt die feste Hero-Höhe die Bühne,
  unter 1100 px ein 4:3-Rahmen, unter 700 px ein quadratischer. Quadratisch
  deshalb, weil Hoch- und Querformate im selben Rahmen liegen — ein
  Querformat-Rahmen würde die Hochformate köpfen und umgekehrt.

Regel für künftige Bilder: Ein Bild, das groß gezeigt wird, braucht
mindestens die doppelte Anzeigebreite in Pixeln. Lieber ein Bild groß als
vier klein.

**Noch am selben Tag umgestellt:** Die Diashow steht nicht mehr als Kachel
neben der Schlagzeile, sondern vollflächig dahinter, und läuft schneller
(2,6 Sekunden statt 5) und ohne Bedienelemente durch — ein Hintergrund,
den man ansieht, nicht bedient.

Dafür liegt ein weißer Schleier über den Bildern, links dichter als rechts,
weil dort die Schlagzeile steht; am Telefon gleichmäßig, weil die Schrift
dort über die ganze Breite läuft. Gemessen am schlechtesten Bildpunkt hinter
der Schrift, über alle vier Bilder: Kontrast nie unter 11:1 (gefordert sind
4,5:1). Der Schleier endet unten in Papierweiß, damit der Übergang in den
ersten Abschnitt nicht als Kante sichtbar wird.

## Nachtrag 8 — Warum die Seite in WordPress zu klein aussah (04.12.2026)

Die eingefügte Seite füllte den Bildschirm nicht und sah stellenweise fremd
aus. Vier Ursachen, alle in der Gastseite, keine davon in der Seite selbst:

1. **Elementor hält den Inhalt in einer Spalte.** Der HTML-Baustein steckt in
   einem „boxed container" mit `max-width: 1140px`. Bei 1440 px Fenster blieben
   links und rechts je 150 px leer — genau der Eindruck „zu klein".
2. **Astra verkleinert die Schriftbasis.** Am Telefon setzt das Theme
   `html { font-size: 91,2 % }`. Weil unser gesamtes Maß in rem steht, kam die
   Seite dort um knapp ein Zehntel geschrumpft heraus — jede Schrift, jeder
   Abstand, jede Schaltfläche.
3. **Das Theme gewinnt bei gleichem Gewicht.** Unsere Regeln standen nackt auf
   `h1`, die von Astra unter `.elementor-kit-4506 h1`. Eine Klasse wiegt mehr
   als ein Element, also setzte sich die Theme-Schrift durch: die Schlagzeile
   kam in DM Sans statt Playfair Display heraus, in Dunkelblau statt Schwarz.
4. **Kopf und Fuß der WordPress-Seite standen noch da.** Der Kopf schob den
   Inhalt um 90 px nach unten und ließ seine Telefonnummer durch unsere Leiste
   schimmern.

Die Einzeldatei bringt jetzt drei Schichten mit (`scripts/einbettung.mjs`):

- **Vorspann** — fängt ab, was das Theme nackten Elementen aufdrückt.
- **Unser Stylesheet, auf `#root` begrenzt.** Jede Regel bekommt beim Bau
  `#root` davor. Das wiegt schwerer als jede Klassenregel des Themes und sperrt
  die Seite zugleich auf unseren Baum ein — sie färbt nicht mehr auf den Rest
  der WordPress-Seite ab.
- **Nachspann** — Ausbruch aus der Spalte (`margin-left: calc(50% - 50vw)`),
  Schriftbasis zurück auf 100 %, Theme-Kopf und -Fuß ausgeblendet.

Geprüft wurde gegen eine Kopie der echten WordPress-Seite, in die die neue
Datei an die Stelle der alten eingesetzt wurde. Verglichen über 24 Elemente und
31 Eigenschaften gegen die Vercel-Fassung: von 27 Abweichungen am Rechner und
119 am Telefon blieben je 4 — und die sind gewollt (der Ausbruchblock selbst).

Für künftige Einbettungen: Diese Datei gilt in einer fremden Seite nie allein.
Wer sie ändert, muss sie gegen die Gastseite prüfen, nicht nur gegen Vercel.

## Nachtrag 9 — Einbetten ohne Einfügen (15.12.2026)

Die Einzeldatei von 430 KB ließ sich im Code-Feld des Seitenbaukastens
nicht einfügen. Auf dem iPhone kommt dort gar kein Einsetzen-Menü.

Es gibt jetzt drei Wege, alle gleichwertig im Ergebnis:

1. **Eine Zeile** — `copy/wordpress-eine-zeile.html`, 74 Zeichen. Lädt
   `/start.js`, das sich Schriften, Stylesheets, den Wurzelknoten, das Element
   der Buchungsmaske und die beiden Dateien unter `/einbettung/` selbst holt.
   Notfalls abtippbar.
2. **Dreizehn Zeilen** — `copy/wordpress-schnipsel.html`, 1 KB. Dasselbe,
   aber ohne Umweg über ein Skript; nachvollziehbarer für jemanden, der in
   die Seite schaut.
3. **Die ganze Datei** — unverändert als Rückfallebene, wenn die Seite ohne
   Verbindung zu Vercel auskommen muss.

Der eigentliche Gewinn liegt nicht in der Länge: Weg 1 und 2 verweisen auf
**feste Dateinamen**. Jede spätere Änderung ist nach dem nächsten Deploy von
selbst drin — niemand muss noch einmal etwas einfügen. Dafür legt der Bau bei
jedem Durchlauf `/einbettung/app.css` und `/einbettung/app.js` ab (siehe
`scripts/einbettung-bauen.mjs`), und `website/vercel.json` setzt darauf
`Access-Control-Allow-Origin` — ein Modul-Skript von fremder Herkunft wird
ohne CORS gar nicht erst geladen.

Preis dafür: Die Seite hängt an Vercel. Das tat sie schon vorher, Bilder und
Film kamen immer von dort; neu ist, dass auch Gerüst und Aussehen von dort
kommen.

Geprüft gegen eine Kopie der echten WordPress-Seite, alle drei Wege im
Vergleich: identisches Verhalten, volle Breite und kein Querlauf bei 1440,
1024, 768, 390 und 320 px, Schrift und Farbe richtig, Hero bei 0, Diashow
läuft, Küchenfotos laden, Film spult, Theme-Kopf ausgeblendet, keine
JS-Fehler.

## Nachtrag 10 — Fotos an den Zimmertypen (21.12.2026)

Die Zimmertypen waren reine Textkarten. Sie tragen jetzt ein optionales Feld
`bilder`, das als Raster in der Karte erscheint — nach demselben Muster wie
die Ausstattungsbilder: Rahmen im Seitenverhältnis 3:2, Bild deckend,
Beschriftung im Verlauf darauf. Karten ohne Fotos bleiben unverändert.

**Zuordnung, wie vom Betreiber bestimmt:** Die Aufnahmen kamen in Stapeln,
beschriftet nach Belegung („4 Bett", „5 Bett", „Apartmentzimmer 3 Personen",
„Apartmentzimmer 4 Personen", „DZ Mini-Apartment", „Hotel"). Diese
Beschriftungen sind nicht die Zimmertypen der Seite. Verteilt wird auf genau
drei Typen:

- **Apartmentzimmer** (geteiltes Bad) — die Mehrbettaufnahmen, dazu Vorraum,
  Dusche und WC der geteilten Anlage.
- **Apartmentzimmer mit Hochbett** — die Hochbettaufnahmen aus beiden Stapeln,
  dazu Dusche und WC.
- **Hotelzimmer** (eigenes Bad) — die acht Hotelaufnahmen und das
  Doppelzimmer mit eigenem Bad aus dem Stapel „DZ Mini-Apartment".

**Mini-Apartment und „Zimmer für 3 oder 4 Personen" bleiben ohne Fotos.** Der
Betreiber hat ausdrücklich gesagt, dass keine der Aufnahmen ein Mini-Apartment
zeigt.

Jede Karte trägt sechs Bilder. Die übrigen Aufnahmen liegen unter
`assets/fotos-zimmer-neu` — darunter zwei Küchenbilder aus dem Hochbett-Stapel,
die eine Gemeinschaftsküche zeigen und deshalb in keine Zimmerkarte gehören.

Regel: Die Stapelbeschriftung des Betreibers beschreibt die Belegung, nicht den
Zimmertyp. Bei neuen Fotos erst zuordnen lassen, dann einbauen.

## Nachtrag 11 — Bilder anklicken, Unterschriften weg (21.12.2026)

Die Fotos der Zimmertypen und der Ausstattung lassen sich anklicken und
erscheinen gross über der Seite. Die Bildunterschriften sind dort entfallen.

- **Vorschau ist ein Knopf**, kein Bild in einem `div`. Sonst wäre sie mit der
  Tastatur nicht erreichbar. Der Knopf trägt den Titel des Bildes als
  `aria-label`, das Bild selbst seinen Alternativtext.
- **Gross geöffnet hängt das Bild per Portal direkt unter `#root`** — nicht in
  der Karte. Die Zimmerkarten werden beim Darüberfahren gekippt, und ein
  `transform` am Vorfahren nimmt jedem `position: fixed` darunter den Bezug
  zum Fenster. In der Karte gerendert wäre die Lightbox mitgekippt und
  beschnitten.
- **Lenis wird angehalten**, solange ein Bild offen ist. `overflow: hidden` am
  Rumpf reicht nicht: Lenis scrollt selbst und würde die Seite unter dem Bild
  weiterziehen.
- Escape und ein Klick daneben schliessen, die Pfeiltasten blättern durch die
  Bilder derselben Karte, der Fokus springt beim Öffnen auf „Schliessen" und
  beim Schliessen zurück auf das angeklickte Bild.
- Für die grosse Ansicht liegt je Bild eine zweite Fassung mit 1800 px daneben
  (`…-gross.jpg`). Sie wird erst geladen, wenn jemand das Bild öffnet; fehlt
  sie, fällt die Ansicht auf die Vorschau zurück.

Die Alternativtexte bleiben im Code — sie sind nicht sichtbar, aber sie sind
das, was Screenreader vorlesen und was Suchmaschinen lesen.

**Nachgezogen:** Die Zimmerschau und die InnSider-Galerie sind jetzt ebenfalls
anklickbar. Ihre Bildunterschriften bleiben, weil sie dort Inhalt tragen (bei
den Speisen: welcher Gang zu sehen ist); die Unterschriften sind nur dort
entfallen, wo ausdrücklich danach gefragt wurde.

Die Lightbox steckt dafür in einem eigenen Haken (`useLichtkasten`), nicht in
einer gemeinsamen Komponente: Die vier Galerien hängen an verschiedenen
Effekten — Kippen, Parallaxe, waagrechte Bühne — und vertragen keinen
gemeinsamen Rahmen. Geteilt wird die Logik, nicht das Markup.

Wo die Galerie ihren eigenen Rahmen behält, sitzt der Knopf **innerhalb** der
`figure`, um das Bild herum. So bleibt die `figcaption` gültiges HTML und die
Effekte bleiben an der `figure`. Die Beschriftung bekommt `pointer-events:
none`, sonst würde sie Klicks auf ihrem Streifen schlucken.
