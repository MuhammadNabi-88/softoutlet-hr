# Frontend – Soft Outlet HR Dashboard

React 18 + TypeScript + Vite + React Router + reines CSS.
Dashboard für Personalverwaltung: Mitarbeiter, Abteilungen, Standorte, Berichte.

## Schnellstart – Demo-Modus (ohne Backend)

```bash
npm install
npm run dev

Schnellstart – Echter Modus (mit Backend)
Backend muss zuerst laufen:
bash
cd backend
mvn spring-boot:run
Dann in dieser Datei src/config.ts setzen:

ts
export const config = {
  demoMode: false,
  apiUrl: "http://localhost:8080/api"
}

Danach Frontend neu starten:
bash
npm run dev

Funktionen
Dashboard mit Belegschaftsübersicht nach Status, Abteilung & Standort
Mitarbeiter anlegen, bearbeiten, löschen, suchen, filtern, sortieren
Status: Aktiv, Inaktiv, Im Urlaub
Abteilungs- & Standortübersicht mit Direktlink
Rekrutierung, Berichte, Posteingang, CSV-Export (Excel-kompatibel)
Hell-/Dunkel-Modus, responsive für Desktop, Tablet & Mobil


Struktur
src/
├── components/  Layout, Modal, Formular, Icons, Badges
├── context/     Mitarbeiter-, Theme-, Posteingang- und Toast-Zustand
├── data/        Demo-Daten
├── lib/         Filter/Sortierung, CSV-Export, Validierung
├── pages/       Dashboard, Mitarbeiter, Abteilungen, Standorte, etc.
├── services/    employeeService (Demo/localStorage oder REST-API)
└── styles/      app.css