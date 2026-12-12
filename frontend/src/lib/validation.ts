import type { EmployeeInput } from '../types';

export type FormErrors = Partial<Record<keyof EmployeeInput, string>>;

export function validateEmployee(v: EmployeeInput): FormErrors {
  const errors: FormErrors = {};
  if (v.firstName.trim().length < 2) errors.firstName = 'Bitte mindestens 2 Zeichen eingeben.';
  if (v.lastName.trim().length < 2) errors.lastName = 'Bitte mindestens 2 Zeichen eingeben.';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) errors.email = 'Bitte eine gültige E-Mail-Adresse eingeben.';
  if (!v.role.trim()) errors.role = 'Bitte eine Position eingeben.';
  if (!v.hireDate) errors.hireDate = 'Bitte ein Eintrittsdatum wählen.';
  return errors;
}
