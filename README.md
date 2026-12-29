# Raum-Aufmaß

Installierbare Web-App (PWA) zum Aufmessen von Räumen mit Smartphone und Laser-Entfernungsmesser.

- Kontur mit beliebigen Ecken zeichnen, Wände und Diagonalen über große Tasten eingeben
- Ausgleichsrechnung prüft Maße auf Widersprüche und schlägt die nächste Messung vor
- Regeln wie im CAD, Türen, Fenster, Träger und benannte Bereiche
- läuft offline, alle Räume bleiben auf dem Gerät; Export und Import als JSON

Kein Build nötig: Der Ordner ist die fertige App. `solver.js` rechnet, `plan.js` bildet Bereiche und Träger, `index.html` enthält die Oberfläche. Nach jeder Änderung an einer Datei die Versionskennung in `sw.js` ändern, sonst behalten installierte Apps die alte Fassung.

Schriften: Architects Daughter und Barlow Semi Condensed, beide SIL Open Font License.
