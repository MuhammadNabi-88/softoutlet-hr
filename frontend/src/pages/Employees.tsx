import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Avatar from '../components/Avatar';
import ConfirmDialog from '../components/ConfirmDialog';
import DataState from '../components/DataState';
import EmployeeForm from '../components/EmployeeForm';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useEmployees } from '../context/EmployeesContext';
import { useToast } from '../context/ToastContext';
import { downloadCsv } from '../lib/csv';
import { STATUS_LABEL, STATUS_ORDER } from '../lib/constants';
import { filterEmployees, fullName, type Filters, type SortKey } from '../lib/employees';
import { formatDate } from '../lib/format';
import type { Employee, EmployeeStatus } from '../types';

const PAGE_SIZE = 8;

export default function Employees() {
  const { employees, create, update, remove } = useEmployees();
  const notify = useToast();
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState<Filters>({
    q: params.get('q') ?? '',
    status: 'ALLE',
    department: params.get('abteilung') ?? 'ALLE',
    location: params.get('standort') ?? 'ALLE',
    sortBy: 'lastName',
  });
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(params.get('neu') === '1');
  const [editing, setEditing] = useState<Employee | null>(null);
  const [deleting, setDeleting] = useState<Employee | null>(null);

  // Übergebene Link-Parameter nur einmal auswerten, danach die Adresse säubern.
  useEffect(() => {
    if ([...params.keys()].length) setParams({}, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const patch = (p: Partial<Filters>) => {
    setFilters((f) => ({ ...f, ...p }));
    setPage(1);
  };

  const departments = [...new Set(employees.map((e) => e.department))].sort((a, b) => a.localeCompare(b, 'de'));
  const locations = [...new Set(employees.map((e) => e.location))].sort((a, b) => a.localeCompare(b, 'de'));
  const filtered = filterEmployees(employees, filters);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const count = (s: EmployeeStatus) => employees.filter((e) => e.status === s).length;

  return (
    <>
      <PageHeader title="Mitarbeiter" subtitle="Verwalte dein Team, Profile und den Beschäftigungsstatus an einem Ort.">
        <button className="btn btn-primary" onClick={() => setFormOpen(true)}>
          <Icon name="plus" size={18} />
          Neuer Mitarbeiter
        </button>
      </PageHeader>
      <DataState />

      <dl className="metrics">
        <div><dt>Gesamt</dt><dd>{employees.length}</dd></div>
        <div><dt>Aktiv</dt><dd>{count('AKTIV')}</dd></div>
        <div><dt>Im Urlaub</dt><dd>{count('URLAUB')}</dd></div>
        <div><dt>Abteilungen</dt><dd>{departments.length}</dd></div>
      </dl>

      <section className="panel flush">
        <div className="toolbar">
          <label className="search">
            <Icon name="search" size={18} />
            <input value={filters.q} onChange={(e) => patch({ q: e.target.value })} placeholder="Name, E-Mail oder Position suchen" aria-label="Mitarbeiter suchen" />
          </label>
          <select aria-label="Nach Status filtern" value={filters.status} onChange={(e) => patch({ status: e.target.value as Filters['status'] })}>
            <option value="ALLE">Alle Status</option>
            {STATUS_ORDER.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
          </select>
          <select aria-label="Nach Abteilung filtern" value={filters.department} onChange={(e) => patch({ department: e.target.value })}>
            <option value="ALLE">Alle Abteilungen</option>
            {departments.map((d) => <option key={d}>{d}</option>)}
          </select>
          <select aria-label="Nach Standort filtern" value={filters.location} onChange={(e) => patch({ location: e.target.value })}>
            <option value="ALLE">Alle Standorte</option>
            {locations.map((l) => <option key={l}>{l}</option>)}
          </select>
          <select aria-label="Sortierung" value={filters.sortBy} onChange={(e) => patch({ sortBy: e.target.value as SortKey })}>
            <option value="lastName">Name A bis Z</option>
            <option value="department">Abteilung</option>
            <option value="location">Standort</option>
            <option value="hireDate">Neueste zuerst</option>
          </select>
          <button className="btn btn-ghost" onClick={() => downloadCsv(filtered)} disabled={!filtered.length}>
            <Icon name="download" size={18} />
            CSV exportieren
          </button>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Mitarbeiter</th><th>E-Mail</th><th>Position</th><th>Standort</th><th>Status</th><th><span className="sr-only">Aktionen</span></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((e) => (
                <tr key={e.id}>
                  <td>
                    <div className="person">
                      <Avatar employee={e} />
                      <div><b>{fullName(e)}</b><small>Seit {formatDate(e.hireDate)}</small></div>
                    </div>
                  </td>
                  <td>{e.email}</td>
                  <td><b>{e.role}</b><small className="block">{e.department}</small></td>
                  <td>{e.location}</td>
                  <td><StatusBadge status={e.status} /></td>
                  <td>
                    <div className="row-actions">
                      <button className="icon-btn" onClick={() => setEditing(e)} aria-label={`${fullName(e)} bearbeiten`}><Icon name="edit" size={18} /></button>
                      <button className="icon-btn danger" onClick={() => setDeleting(e)} aria-label={`${fullName(e)} löschen`}><Icon name="trash" size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!visible.length && (
                <tr>
                  <td colSpan={6}>
                    <p className="empty">Keine passenden Mitarbeitenden gefunden. Passe Suche oder Filter an.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <footer className="table-foot">
          <span>{filtered.length} Ergebnisse, Seite {current} von {pages}</span>
          <div className="pager">
            <button className="btn btn-ghost" disabled={current === 1} onClick={() => setPage(current - 1)}><Icon name="left" size={16} />Zurück</button>
            <button className="btn btn-ghost" disabled={current >= pages} onClick={() => setPage(current + 1)}>Weiter<Icon name="right" size={16} /></button>
          </div>
        </footer>
      </section>

      {(formOpen || editing) && (
        <EmployeeForm
          employee={editing}
          onClose={() => { setFormOpen(false); setEditing(null); }}
          onSubmit={async (input) => {
            if (editing?.id != null) {
              await update(editing.id, input);
              notify('Änderungen gespeichert');
            } else {
              await create(input);
              notify('Mitarbeiter gespeichert');
            }
          }}
        />
      )}
      {deleting && (
        <ConfirmDialog
          title="Mitarbeiter löschen?"
          message={`${fullName(deleting)} wird dauerhaft aus der Personalverwaltung entfernt. Das lässt sich nicht rückgängig machen.`}
          confirmLabel="Endgültig löschen"
          onClose={() => setDeleting(null)}
          onConfirm={async () => {
            await remove(deleting.id!);
            notify('Mitarbeiter gelöscht');
          }}
        />
      )}
    </>
  );
}
