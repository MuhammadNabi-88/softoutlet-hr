import type { Employee, EmployeeStatus } from '../types';

export type SortKey = 'lastName' | 'department' | 'location' | 'hireDate';

export interface Filters {
  q: string;
  status: EmployeeStatus | 'ALLE';
  department: string;
  location: string;
  sortBy: SortKey;
}

export const fullName = (e: Pick<Employee, 'firstName' | 'lastName'>) => `${e.firstName} ${e.lastName}`;

export const initials = (e: Pick<Employee, 'firstName' | 'lastName'>) =>
  `${e.firstName.charAt(0)}${e.lastName.charAt(0)}`.toUpperCase();

export function filterEmployees(items: Employee[], f: Filters): Employee[] {
  const q = f.q.trim().toLowerCase();
  const list = items.filter((e) => {
    const matchesQuery =
      !q || [e.firstName, e.lastName, e.email, e.role, e.department, e.location].some((v) => v.toLowerCase().includes(q));
    return (
      matchesQuery &&
      (f.status === 'ALLE' || e.status === f.status) &&
      (f.department === 'ALLE' || e.department === f.department) &&
      (f.location === 'ALLE' || e.location === f.location)
    );
  });
  return list.sort((a, b) =>
    f.sortBy === 'hireDate'
      ? b.hireDate.localeCompare(a.hireDate)
      : String(a[f.sortBy] ?? '').localeCompare(String(b[f.sortBy] ?? ''), 'de'),
  );
}

/** Zählt Elemente je Schlüssel, absteigend nach Anzahl sortiert. */
export function countBy<T>(items: T[], key: (item: T) => string): [string, number][] {
  const map = new Map<string, number>();
  items.forEach((i) => map.set(key(i), (map.get(key(i)) ?? 0) + 1));
  return [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'de'));
}

export function tenureYears(hireDate: string, now = new Date()): number {
  return Math.max(0, (now.getTime() - new Date(hireDate).getTime()) / (365.25 * 24 * 3600 * 1000));
}
