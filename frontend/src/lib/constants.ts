import type { EmployeeStatus } from '../types';

export const DEPARTMENTS = ['IT', 'HR', 'Marketing', 'Finanzen', 'Management', 'Vertrieb'];
export const LOCATIONS = ['Donaueschingen', 'Stuttgart', 'München', 'Berlin', 'Reutlingen'];
export const STATUS_ORDER: EmployeeStatus[] = ['AKTIV', 'URLAUB', 'INAKTIV'];
export const STATUS_LABEL: Record<EmployeeStatus, string> = {
  AKTIV: 'Aktiv',
  URLAUB: 'Im Urlaub',
  INAKTIV: 'Inaktiv',
};
