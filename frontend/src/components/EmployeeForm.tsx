import { useState, type FormEvent, type InputHTMLAttributes } from 'react';
import { DEPARTMENTS, LOCATIONS, STATUS_LABEL, STATUS_ORDER } from '../lib/constants';
import { validateEmployee } from '../lib/validation';
import type { Employee, EmployeeInput, EmployeeStatus } from '../types';
import Modal from './Modal';

const blank = (): EmployeeInput => ({
  firstName: '',
  lastName: '',
  email: '',
  role: '',
  department: 'IT',
  location: 'Donaueschingen',
  status: 'AKTIV',
  hireDate: new Date().toISOString().slice(0, 10),
  phone: '',
});

interface Props {
  employee: Employee | null;
  onClose: () => void;
  onSubmit: (input: EmployeeInput) => Promise<void>;
}

export default function EmployeeForm({ employee, onClose, onSubmit }: Props) {
  const [form, setForm] = useState<EmployeeInput>(() => {
    if (!employee) return blank();
    const { id: _id, ...rest } = employee;
    return { ...blank(), ...rest, phone: rest.phone ?? '' };
  });
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const errors = validateEmployee(form);
  const show = (k: keyof EmployeeInput) => (submitted || touched.has(k) ? errors[k] : undefined);

  const set = <K extends keyof EmployeeInput>(key: K, value: EmployeeInput[K]) => setForm((f) => ({ ...f, [key]: value }));
  const blur = (k: string) => setTouched((t) => new Set(t).add(k));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;
    setBusy(true);
    setServerError(null);
    try {
      await onSubmit({ ...form, phone: form.phone?.trim() || undefined });
      onClose();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Speichern fehlgeschlagen.');
    } finally {
      setBusy(false);
    }
  }

  const field = (key: keyof EmployeeInput, label: string, props: InputHTMLAttributes<HTMLInputElement> = {}, wide = false) => (
    <label className={`field${wide ? ' wide' : ''}`}>
      <span>{label}</span>
      <input
        value={(form[key] as string) ?? ''}
        onChange={(e) => set(key, e.target.value as never)}
        onBlur={() => blur(key)}
        aria-invalid={!!show(key)}
        {...props}
      />
      {show(key) && <small className="field-error">{show(key)}</small>}
    </label>
  );

  return (
    <Modal title={employee ? 'Mitarbeiter bearbeiten' : 'Neuen Mitarbeiter anlegen'} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <div className="form-grid">
          {field('firstName', 'Vorname *', { autoFocus: true, autoComplete: 'off' })}
          {field('lastName', 'Nachname *', { autoComplete: 'off' })}
          {field('email', 'Geschäftliche E-Mail *', { type: 'email', placeholder: 'name@softoutlet.de' }, true)}
          {field('role', 'Position *')}
          <label className="field">
            <span>Abteilung *</span>
            <select value={form.department} onChange={(e) => set('department', e.target.value)}>
              {[...new Set([...DEPARTMENTS, form.department])].map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Standort *</span>
            <select value={form.location} onChange={(e) => set('location', e.target.value)}>
              {[...new Set([...LOCATIONS, form.location])].map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Status</span>
            <select value={form.status} onChange={(e) => set('status', e.target.value as EmployeeStatus)}>
              {STATUS_ORDER.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABEL[s]}
                </option>
              ))}
            </select>
          </label>
          {field('hireDate', 'Eintrittsdatum *', { type: 'date' })}
          {field('phone', 'Telefon (optional)', { type: 'tel', placeholder: '+49 …' }, true)}
        </div>
        {serverError && (
          <p className="banner banner-error" role="alert">
            {serverError}
          </p>
        )}
        <div className="dialog-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Abbrechen
          </button>
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? 'Speichern …' : employee ? 'Änderungen speichern' : 'Mitarbeiter speichern'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
