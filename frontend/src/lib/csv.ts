import type { Employee } from '../types';
import { STATUS_LABEL } from './constants';

const HEADER = ['ID', 'Vorname', 'Nachname', 'E-Mail', 'Position', 'Abteilung', 'Standort', 'Status', 'Eintrittsdatum'];

/** Excel-kompatibel: UTF-8-BOM, Semikolon als Trennzeichen, CRLF. */
export function buildCsv(items: Employee[]): string {
  const rows = items.map((e) => [e.id, e.firstName, e.lastName, e.email, e.role, e.department, e.location, STATUS_LABEL[e.status], e.hireDate]);
  const cell = (v: unknown) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
  return '\uFEFF' + [HEADER, ...rows].map((r) => r.map(cell).join(';')).join('\r\n');
}

export function downloadCsv(items: Employee[], filename = 'softoutlet-mitarbeiter.csv') {
  const blob = new Blob([buildCsv(items)], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
