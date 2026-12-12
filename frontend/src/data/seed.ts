import type { Employee } from '../types';

export const SEED_EMPLOYEES: Employee[] = [
  { id: 1, firstName: 'Ali', lastName: 'Ahmed', email: 'ali@softoutlet.de', role: 'Developer', department: 'IT', location: 'Stuttgart', status: 'AKTIV', hireDate: '2023-04-10' },
  { id: 2, firstName: 'Jemmy', lastName: 'Bline', email: 'jemmy@softoutlet.de', role: 'Geschäftsführer', department: 'Management', location: 'Stuttgart', status: 'AKTIV', hireDate: '2021-01-15' },
  { id: 3, firstName: 'Max', lastName: 'Schmidt', email: 'max@softoutlet.de', role: 'HR Manager', department: 'HR', location: 'Berlin', status: 'AKTIV', hireDate: '2022-08-01' },
  { id: 4, firstName: 'Sara', lastName: 'Müller', email: 'sara@softoutlet.de', role: 'Designerin', department: 'Marketing', location: 'München', status: 'URLAUB', hireDate: '2024-02-12' },
  { id: 5, firstName: 'Sawera', lastName: 'Nabi', email: 'sawera@softoutlet.de', role: 'Managerin', department: 'Management', location: 'Donaueschingen', status: 'AKTIV', hireDate: '2020-06-01' },
];

export type Stage = 'NEU' | 'AUSWAHL' | 'GESPRAECH' | 'ANGEBOT';
export const STAGES: { id: Stage; label: string }[] = [
  { id: 'NEU', label: 'Neue Bewerbungen' },
  { id: 'AUSWAHL', label: 'Im Auswahlprozess' },
  { id: 'GESPRAECH', label: 'Vorstellungsgespräch' },
  { id: 'ANGEBOT', label: 'Angebot erstellt' },
];

export interface Candidate {
  id: number;
  name: string;
  position: string;
  location: string;
  received: string;
  stage: Stage;
}

/** Demo-Bewerbungen (keine echten Bewerberdaten). */
export const SEED_CANDIDATES: Candidate[] = [
  { id: 1, name: 'Lea Becker', position: 'Product Designer', location: 'Stuttgart', received: 'vor 1 Tag', stage: 'NEU' },
  { id: 2, name: 'Tom Hartmann', position: 'Backend-Entwickler', location: 'Donaueschingen', received: 'vor 2 Tagen', stage: 'NEU' },
  { id: 3, name: 'Nina Vogel', position: 'HR Business Partner', location: 'Berlin', received: 'vor 3 Tagen', stage: 'NEU' },
  { id: 4, name: 'Jonas Keller', position: 'Backend-Entwickler', location: 'Reutlingen', received: 'vor 5 Tagen', stage: 'AUSWAHL' },
  { id: 5, name: 'Mira Yilmaz', position: 'Marketing Managerin', location: 'München', received: 'vor 6 Tagen', stage: 'AUSWAHL' },
  { id: 6, name: 'Paul Reiter', position: 'Vertriebsleiter', location: 'Stuttgart', received: 'vor 8 Tagen', stage: 'GESPRAECH' },
  { id: 7, name: 'Hanna Fuchs', position: 'Finanzbuchhalterin', location: 'Donaueschingen', received: 'vor 10 Tagen', stage: 'GESPRAECH' },
  { id: 8, name: 'David Roth', position: 'Frontend-Entwickler', location: 'Berlin', received: 'vor 12 Tagen', stage: 'ANGEBOT' },
];

export interface Message {
  id: number;
  from: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export const SEED_MESSAGES: Message[] = [
  { id: 1, from: 'System', title: 'Willkommen bei Soft Outlet', body: 'Dein HR-Arbeitsbereich ist bereit. Lege Mitarbeitende an, ordne sie Abteilungen und Standorten zu und behalte den Beschäftigungsstatus im Blick.', time: 'Heute, 09:00', read: false },
  { id: 2, from: 'Max Schmidt', title: 'Team-Update', body: 'Bitte prüfe die aktuellen Mitarbeiterprofile und korrigiere veraltete Positionen oder Standorte, bevor der Monatsabschluss startet.', time: 'Gestern, 14:30', read: false },
  { id: 3, from: 'System', title: 'Monatsübersicht verfügbar', body: 'Die Personalübersicht für diesen Monat steht unter „Berichte & Analysen“ bereit. Den CSV-Export findest du in der Mitarbeiterverwaltung.', time: '02.12.2026', read: false },
];
