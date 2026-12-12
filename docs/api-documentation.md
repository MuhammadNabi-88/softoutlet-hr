# REST API

Basis-URL: `http://localhost:8080/api`

| Methode | Pfad | Beschreibung |
|---|---|---|
| GET | `/employees` | Mitarbeiterliste, Filter und Pagination |
| GET | `/employees/{id}` | Einzelprofil |
| POST | `/employees` | Mitarbeiter anlegen |
| PUT | `/employees/{id}` | Mitarbeiter aktualisieren |
| DELETE | `/employees/{id}` | Mitarbeiter löschen |
| GET | `/dashboard/summary` | KPI-, Status-, Abteilungs- und Standortübersicht |

## GET /employees Parameter
`q`, `status`, `department`, `location`, `page` (0-basiert), `size` (max. 100), `sort` (z. B. `lastName`). Antwort ist ein Spring-Page-Objekt.

## POST /employees Beispiel
```json
{
  "firstName": "Lea",
  "lastName": "Becker",
  "email": "lea.becker@softoutlet.de",
  "role": "Product Designer",
  "department": "Marketing",
  "location": "Stuttgart",
  "status": "AKTIV",
  "hireDate": "2026-01-15",
  "phone": "+49 711 123456"
}
```
Statuswerte: `AKTIV`, `INAKTIV`, `URLAUB`. Ungültige Eingaben werden durch Jakarta Bean Validation zurückgewiesen. Doppelte E-Mail-Adressen führen zu HTTP 409.
