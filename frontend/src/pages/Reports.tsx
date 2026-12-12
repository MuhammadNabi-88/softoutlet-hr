import DataState from '../components/DataState';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { useEmployees } from '../context/EmployeesContext';
import { downloadCsv } from '../lib/csv';
import { STATUS_LABEL, STATUS_ORDER } from '../lib/constants';
import { countBy, tenureYears } from '../lib/employees';
import { formatPercent } from '../lib/format';

const STATUS_COLOR = { AKTIV: 'var(--primary)', URLAUB: 'var(--amber)', INAKTIV: 'var(--slate)' } as const;

function Donut({ parts }: { parts: { label: string; value: number; color: string }[] }) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const r = 52;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg viewBox="0 0 140 140" className="donut" role="img" aria-label={parts.map((p) => `${p.label}: ${p.value}`).join(', ')}>
      <circle cx="70" cy="70" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="18" />
      {total > 0 &&
        parts.map((p) => {
          const len = (p.value / total) * c;
          const el = (
            <circle key={p.label} cx="70" cy="70" r={r} fill="none" stroke={p.color} strokeWidth="18" strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset} transform="rotate(-90 70 70)" />
          );
          offset += len;
          return el;
        })}
      <text x="70" y="70" textAnchor="middle" className="donut-n">{total}</text>
      <text x="70" y="88" textAnchor="middle" className="donut-l">Gesamt</text>
    </svg>
  );
}

function Bars({ rows }: { rows: [string, number][] }) {
  const max = Math.max(1, ...rows.map(([, n]) => n));
  return (
    <ul className="bar-list">
      {rows.map(([name, n]) => (
        <li key={name}><span>{name}</span><div className="bar"><i style={{ width: `${(n / max) * 100}%` }} /></div><b>{n}</b></li>
      ))}
      {!rows.length && <li className="empty">Keine Daten vorhanden.</li>}
    </ul>
  );
}

export default function Reports() {
  const { employees } = useEmployees();
  const now = new Date();
  const total = employees.length;
  const active = employees.filter((e) => e.status === 'AKTIV').length;
  const avgTenure = total ? employees.reduce((s, e) => s + tenureYears(e.hireDate, now), 0) / total : 0;
  const thisYear = employees.filter((e) => e.hireDate.startsWith(String(now.getFullYear()))).length;

  const years = employees.map((e) => Number(e.hireDate.slice(0, 4))).filter(Boolean);
  const from = years.length ? Math.min(...years) : now.getFullYear();
  const hires = Array.from({ length: now.getFullYear() - from + 1 }, (_, i) => {
    const y = from + i;
    return { year: y, n: employees.filter((e) => e.hireDate.startsWith(String(y))).length };
  });
  const maxHires = Math.max(1, ...hires.map((h) => h.n));

  const kpis: [string, string, string][] = [
    ['Mitarbeitende', String(total), 'im Unternehmen'],
    ['Aktivquote', `${formatPercent(active, total)} %`, `${active} von ${total} aktiv`],
    ['Betriebszugehörigkeit', avgTenure.toLocaleString('de-DE', { maximumFractionDigits: 1 }), 'Jahre im Durchschnitt'],
    [`Eintritte ${now.getFullYear()}`, String(thisYear), 'neu im laufenden Jahr'],
  ];

  return (
    <>
      <PageHeader title="Berichte & Analysen" subtitle="Kennzahlen, live berechnet aus den aktuellen Mitarbeiterdaten.">
        <button className="btn btn-ghost" onClick={() => downloadCsv(employees)} disabled={!total}>
          <Icon name="download" size={18} />
          CSV exportieren
        </button>
      </PageHeader>
      <DataState />

      <dl className="metrics">
        {kpis.map(([label, value, hint]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd><small>{hint}</small></div>
        ))}
      </dl>

      <div className="grid-2">
        <section className="panel">
          <header className="panel-head"><div><h2>Beschäftigungsstatus</h2><p>Anteile an der Belegschaft</p></div></header>
          <div className="donut-wrap">
            <Donut parts={STATUS_ORDER.map((s) => ({ label: STATUS_LABEL[s], value: employees.filter((e) => e.status === s).length, color: STATUS_COLOR[s] }))} />
            <ul className="legend">
              {STATUS_ORDER.map((s) => (
                <li key={s}><i style={{ background: STATUS_COLOR[s] }} />{STATUS_LABEL[s]}<b>{employees.filter((e) => e.status === s).length}</b></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="panel">
          <header className="panel-head"><div><h2>Eintritte pro Jahr</h2><p>Seit {from}</p></div></header>
          <div className="columns" role="img" aria-label={hires.map((h) => `${h.year}: ${h.n}`).join(', ')}>
            {hires.map((h) => (
              <div key={h.year}>
                <b>{h.n}</b>
                <i style={{ height: `${(h.n / maxHires) * 100}%` }} />
                <span>{h.year}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <header className="panel-head"><div><h2>Nach Abteilung</h2><p>Teamgröße je Bereich</p></div></header>
          <Bars rows={countBy(employees, (e) => e.department)} />
        </section>

        <section className="panel">
          <header className="panel-head"><div><h2>Nach Standort</h2><p>Verteilung auf die Standorte</p></div></header>
          <Bars rows={countBy(employees, (e) => e.location)} />
        </section>
      </div>
    </>
  );
}
