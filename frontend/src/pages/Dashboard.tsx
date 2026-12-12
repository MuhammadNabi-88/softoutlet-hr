import { Link, useNavigate } from 'react-router-dom';
import Avatar from '../components/Avatar';
import DataState from '../components/DataState';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useEmployees } from '../context/EmployeesContext';
import { LOCATIONS, STATUS_LABEL, STATUS_ORDER } from '../lib/constants';
import { countBy, fullName, initials } from '../lib/employees';
import { formatDate, formatLongDate, greeting } from '../lib/format';

export default function Dashboard() {
  const { employees } = useEmployees();
  const navigate = useNavigate();

  const groups = STATUS_ORDER.map((status) => ({ status, items: employees.filter((e) => e.status === status) }));
  const departments = countBy(employees, (e) => e.department);
  const maxDept = Math.max(1, ...departments.map(([, n]) => n));
  const locations = LOCATIONS.map((name) => ({ name, count: employees.filter((e) => e.location === name).length }));
  const recent = [...employees].sort((a, b) => b.hireDate.localeCompare(a.hireDate)).slice(0, 5);
  const activeLocations = locations.filter((l) => l.count > 0).length;

  return (
    <>
      <PageHeader title={`${greeting()}, Sawera`} subtitle={formatLongDate()}>
        <Link className="btn btn-primary" to="/mitarbeiter?neu=1">
          <Icon name="plus" size={18} />
          Mitarbeiter hinzufügen
        </Link>
      </PageHeader>
      <DataState />

      <section className="panel wall" aria-labelledby="wall-title">
        <header className="panel-head">
          <div>
            <h2 id="wall-title">Belegschaft heute</h2>
            <p>
              {employees.length} Mitarbeitende in {departments.length} Abteilungen an {activeLocations} Standorten. Wähle eine Person, um ihr Profil zu finden.
            </p>
          </div>
        </header>
        <div className="wall-groups">
          {groups.map((g) => (
            <div className="wall-group" key={g.status} style={{ flexGrow: g.items.length + 1 }}>
              <h3>
                <i className={`dot dot-${g.status.toLowerCase()}`} aria-hidden="true" />
                {STATUS_LABEL[g.status]}
                <b>{g.items.length}</b>
              </h3>
              <div className="tiles">
                {g.items.map((e) => (
                  <button
                    key={e.id}
                    className={`tile tile-${e.status.toLowerCase()}`}
                    title={`${fullName(e)}, ${e.role}`}
                    aria-label={`${fullName(e)}, ${e.role}, ${STATUS_LABEL[e.status]}`}
                    onClick={() => navigate(`/mitarbeiter?q=${encodeURIComponent(e.lastName)}`)}
                  >
                    {initials(e)}
                  </button>
                ))}
                {!g.items.length && <span className="muted small">Niemand</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid-3">
        <section className="panel">
          <header className="panel-head">
            <div>
              <h2>Personal nach Abteilung</h2>
              <p>Wie sich das Team verteilt</p>
            </div>
            <Link className="text-link" to="/abteilungen">Alle Abteilungen</Link>
          </header>
          <ul className="bar-list">
            {departments.map(([name, n]) => (
              <li key={name}>
                <span>{name}</span>
                <div className="bar"><i style={{ width: `${(n / maxDept) * 100}%` }} /></div>
                <b>{n}</b>
              </li>
            ))}
            {!departments.length && <li className="empty">Noch keine Abteilungsdaten vorhanden.</li>}
          </ul>
        </section>

        <section className="panel">
          <header className="panel-head">
            <div>
              <h2>Zuletzt eingestellt</h2>
              <p>Die neuesten Teammitglieder</p>
            </div>
            <Link className="text-link" to="/mitarbeiter">Alle anzeigen</Link>
          </header>
          <ul className="people-list">
            {recent.map((e) => (
              <li key={e.id}>
                <Avatar employee={e} />
                <div>
                  <b>{fullName(e)}</b>
                  <small>{e.role}, seit {formatDate(e.hireDate)}</small>
                </div>
                <StatusBadge status={e.status} />
              </li>
            ))}
            {!recent.length && <li className="empty">Noch keine Mitarbeitenden angelegt.</li>}
          </ul>
        </section>

        <section className="panel">
          <header className="panel-head">
            <div>
              <h2>Standorte</h2>
              <p>Mitarbeitende je Ort</p>
            </div>
            <Link className="text-link" to="/standorte">Zur Übersicht</Link>
          </header>
          <ul className="place-list">
            {locations.map((l) => (
              <li key={l.name}>
                <Icon name="pin" size={18} />
                <span>{l.name}</span>
                <b>{l.count}</b>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
