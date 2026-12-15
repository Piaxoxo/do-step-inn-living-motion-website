# Warum hier eine Datei doppelt liegt

`kueche-arbeitsflaeche.jpg` ist inhaltsgleich mit `kueche-ziegelwand.jpg` und
wird von der Website selbst nicht mehr verwendet.

Sie liegt hier, weil in der WordPress-Seite noch eine ältere, fest
einkopierte Fassung der Seite steht. Die verweist auf den alten Dateinamen.
Als der beim Fotowechsel am 10.12.2026 verschwand, zeigte die eingebaute
Seite an dieser Stelle ein kaputtes Bild.

Sobald in WordPress der Lade-Schnipsel steht (`copy/wordpress-eine-zeile.html`)
und die eingebaute Seite ihre Dateien selbst von hier holt, kann diese Datei
weg — dann verweist nichts mehr auf den alten Namen.

Lehre daraus: Solange irgendwo eine einkopierte Fassung lebt, ist jeder
Dateiname unter `/img/` ein öffentlicher Vertrag. Umbenennen heisst: die alte
Datei liegen lassen, bis die einkopierte Fassung ersetzt ist.
