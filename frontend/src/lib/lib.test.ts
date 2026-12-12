import { describe, expect, it } from 'vitest';
import { buildCsv } from './csv';
import { countBy, filterEmployees, type Filters } from './employees';
import { validateEmployee } from './validation';
import type { Employee } from '../types';

const base: Employee[] = [
  { id: 1, firstName: 'Ali', lastName: 'Ahmed', email: 'ali@softoutlet.de', role: 'Developer', department: 'IT', location: 'Stuttgart', status: 'AKTIV', hireDate: '2023-04-10' },
  { id: 2, firstName: 'Sara', lastName: 'Müller', email: 'sara@softoutlet.de', role: 'Designerin', department: 'Marketing', location: 'München', status: 'URLAUB', hireDate: '2024-02-12' },
];
const all: Filters = { q: '', status: 'ALLE', department: 'ALLE', location: 'ALLE', sortBy: 'lastName' };

describe('Mitarbeiter-Logik', () => {
  it('filtert nach Suchbegriff und Status', () => {
    expect(filterEmployees(base, { ...all, q: 'müller' })).toHaveLength(1);
    expect(filterEmployees(base, { ...all, status: 'AKTIV' })[0].firstName).toBe('Ali');
  });
  it('zählt Abteilungen', () => {
    expect(countBy(base, (e) => e.department)).toHaveLength(2);
  });
  it('validiert Pflichtfelder', () => {
    const errors = validateEmployee({ ...base[0], email: 'kaputt', firstName: 'A' });
    expect(errors.email).toBeDefined();
    expect(errors.firstName).toBeDefined();
  });
  it('erzeugt Excel-kompatibles CSV mit BOM und Semikolon', () => {
    const csv = buildCsv(base);
    expect(csv.startsWith('\uFEFF"ID";"Vorname"')).toBe(true);
    expect(csv.split('\r\n')).toHaveLength(3);
  });
});
