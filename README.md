# Soft Outlet – Personalverwaltung (HR Dashboard)

Ein modernes HR-System zur Verwaltung von Mitarbeitern, Abteilungen,
Standorten und Gehaltsübersicht – mit Dashboard, Suche, Filter und CSV-Export.

**Live-Demo:** [Link einfügen] | **Tech:** React + TypeScript + Spring Boot + MySQL

![Dashboard](frontend/public/screenshot-dashboard.png)

## Was kann die App?

- **Dashboard:** Überblick über aktive Mitarbeiter, Abteilungen & Standorte
- **Mitarbeiter:** Anlegen, bearbeiten, löschen, suchen, filtern, sortieren
- **Status:** Aktiv, Inaktiv, Im Urlaub
- **Abteilungen & Standorte:** Mit Direktlink zur gefilterten Liste
- **Gehaltsabrechnung & Rekrutierung:** Übersicht & Demo-Board
- **Berichte:** Diagramme aus Live-Daten
- **Export:** CSV-Export (Excel-kompatibel, UTF-8)
- **Design:** Hell-/Dunkel-Modus, responsive für Desktop, Tablet & Mobil

## Schnellstart für HR / Demo (ohne Installation)

1. Frontend öffnen: `cd frontend`
2. `npm install`
3. `npm run dev`
4. Browser: `http://localhost:4200`

> Im Demo-Modus werden Daten nur im Browser (localStorage) gespeichert.
> Ideal zum Testen der Oberfläche – nicht für echte Daten.

## Schnellstart mit echter Datenbank (für Entwickler)

**1. Datenbank:**
```bash
mysql -u root -p < database/schema.sql