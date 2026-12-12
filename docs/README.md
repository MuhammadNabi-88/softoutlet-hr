# Soft Outlet – Personalverwaltung

React-18-Frontend (TypeScript, Vite, React Router, reines CSS), Spring-Boot-3.5-REST-API und MySQL. Das Repository enthält bewusst **kein `node_modules`** und keinen Maven-Build-Ordner.

## Voraussetzungen
- Node.js 20 LTS oder 22 LTS + npm
- Java 17 oder neuer (Spring Boot 3.5)
- Maven 3.9+ (oder Maven Wrapper ergänzen)
- MySQL 8+

## Schnellstart – Demo ohne Backend
1. Terminal öffnen und in `frontend` wechseln.
2. `npm install`
3. `npm run dev`
4. Browser: `http://localhost:4200`

Der Demo-Modus ist standardmäßig aktiv. Daten werden im Browser in `localStorage` gespeichert (unter Einstellungen lassen sie sich zurücksetzen). Der Demo-Modus eignet sich für UI-Tests, nicht für echte Personalakten oder mehrere Benutzer.

## MySQL + Backend starten
1. MySQL starten und `database/schema.sql` in MySQL Workbench oder mit `mysql -u root -p < database/schema.sql` ausführen.
2. In `backend/src/main/resources/application.yml` DB-Zugangsdaten setzen oder die Umgebungsvariablen `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` verwenden.
3. Backend starten: `cd backend` und `mvn spring-boot:run`.
4. API läuft auf `http://localhost:8080`; Basis: `http://localhost:8080/api/employees`.
5. Im Ordner `frontend` die Datei `.env.example` nach `.env.local` kopieren und `VITE_DEMO_MODE=false` setzen. Danach `npm run dev` neu starten.

Der Vite-Dev-Server nutzt wie zuvor Port 4200, daher funktionieren die vorhandenen CORS-Regeln des Backends ohne Änderung. Bei einem anderen Port müssen `EmployeeController`, `DashboardController` und `WebConfig` angepasst werden.

## Supabase-ähnliche Option
Die Datei `database/supabase-schema.sql` ist ein alternatives PostgreSQL-Schema für Supabase. Nicht zusammen mit MySQL verwenden. Das Frontend enthält absichtlich keine fest eingebauten Supabase-Schlüssel. Niemals Service-Role-Keys im Frontend ablegen. Die aktuelle produktive API-Variante ist Spring Boot + MySQL.

## Frontend-Struktur
```
frontend/src
├── components/   Layout, Modal, Formular, Icons, Badges
├── context/      Mitarbeiter-, Theme-, Posteingang- und Toast-Zustand
├── data/         Demo-Daten (Mitarbeiter, Bewerbungen, Mitteilungen)
├── lib/          Filter/Sortierung, CSV-Export, Validierung, Formatierung (+ Tests)
├── pages/        Dashboard, Mitarbeiter, Abteilungen, Standorte, Gehaltsabrechnung,
│                 Rekrutierung, Berichte, Posteingang, Einstellungen
├── services/     employeeService (Demo/localStorage oder REST-API)
└── styles/       app.css (Designsystem mit hellem und dunklem Farbschema)
```

Befehle: `npm run dev` (Entwicklung), `npm run build` (Produktions-Build), `npm test` (Unit-Tests).

## Funktionen
- Dashboard mit Belegschaftsübersicht nach Status, Abteilungen, Standorten und neuesten Eintritten
- Mitarbeiter anlegen, bearbeiten, löschen, suchen, filtern, sortieren, paginieren
- Status: Aktiv, Inaktiv, Im Urlaub
- Abteilungs- und Standortübersicht mit Direktlink in die gefilterte Mitarbeiterliste
- Rekrutierungs-Board (Demo) und Berichte mit Diagrammen aus den Live-Daten
- CSV-Export mit UTF-8-BOM und Semikolon (Excel-kompatibel)
- Hell/Dunkel-Modus mit gespeicherter Präferenz, responsive für Desktop, Tablet und Mobil
- Bean Validation im Backend und Formularvalidierung im Frontend

## Sicherheitshinweise
Das Projekt ist ein Entwicklungs-/Demo-Grundgerüst. Vor realem Einsatz bitte Authentifizierung, Rollen-/Rechtekonzept, Audit-Logs, CSRF-/CORS-Strategie, Verschlüsselung, Backups, Datenschutz-/DSGVO-Prozesse und sichere Geheimnisverwaltung ergänzen. Gehaltsabrechnung und Recruiting zeigen Demo-Platzhalter und verarbeiten keine echten Gehalts- oder Bewerberdaten.
