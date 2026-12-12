import { Link } from 'react-router-dom';
import { useEmployees } from '../context/EmployeesContext';
import { formatPercent } from '../lib/format';
import type { Employee } from '../types';
import Avatar from './Avatar';
import DataState from './DataState';
import Icon, { type IconName } from './Icon';
import PageHeader from './PageHeader';

interface Props {
  title: string;
  subtitle: string;
  icon: IconName;
  queryKey: 'abteilung' | 'standort';
  names: string[];
  pick: (e: Employee) => string;
}

/** Gemeinsame Kartenansicht für Abteilungen und Standorte. */
export default function GroupOverview({ title, subtitle, icon, queryKey, names, pick }: Props) {
  const { employees } = useEmployees();
  const groups = [...new Set([...names, ...employees.map(pick)])].map((name) => ({
    name,
    members: employees.filter((e) => pick(e) === name),
  }));

  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <DataState />
      <div className="card-grid">
        {groups.map((g) => (
          <article className="panel group-card" key={g.name}>
            <header>
              <span className="group-icon"><Icon name={icon} size={20} /></span>
              <div>
                <h2>{g.name}</h2>
                <p>{g.members.length === 1 ? '1 Mitarbeiter:in' : `${g.members.length} Mitarbeitende`}</p>
              </div>
            </header>
            <div className="meter" role="img" aria-label={`${formatPercent(g.members.length, employees.length)} Prozent der Belegschaft`}>
              <i style={{ width: `${formatPercent(g.members.length, employees.length)}%` }} />
            </div>
            <footer>
              {g.members.length ? (
                <div className="avatar-stack">
                  {g.members.slice(0, 4).map((m) => <Avatar key={m.id} employee={m} size={30} />)}
                  {g.members.length > 4 && <span className="more">+{g.members.length - 4}</span>}
                </div>
              ) : (
                <span className="muted small">Noch niemand zugeordnet</span>
              )}
              {g.members.length > 0 && (
                <Link className="text-link" to={`/mitarbeiter?${queryKey}=${encodeURIComponent(g.name)}`}>
                  Anzeigen
                </Link>
              )}
            </footer>
          </article>
        ))}
      </div>
    </>
  );
}
