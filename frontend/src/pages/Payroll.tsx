import DataState from '../components/DataState';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { useEmployees } from '../context/EmployeesContext';

type StepState = 'done' | 'current' | 'open';

const STEPS: { title: string; text: string; state: StepState }[] = [
  { title: 'Stammdaten prüfen', text: 'Positionen, Standorte und Eintrittsdaten aller Mitarbeitenden sind aktuell.', state: 'done' },
  { title: 'Abwesenheiten abgleichen', text: 'Urlaub und Krankheitstage des Monats werden mit den Stammdaten verglichen.', state: 'current' },
  { title: 'Abrechnung freigeben', text: 'Die Geschäftsführung bestätigt den Monatslauf.', state: 'open' },
  { title: 'Auszahlung veranlassen', text: 'Die Zahlungsdatei wird an die Bank übergeben.', state: 'open' },
];
const LABEL: Record<StepState, string> = { done: 'Erledigt', current: 'In Arbeit', open: 'Offen' };

export default function Payroll() {
  const { employees } = useEmployees();
  const active = employees.filter((e) => e.status === 'AKTIV').length;
  const away = employees.filter((e) => e.status === 'URLAUB').length;

  return (
    <>
      <PageHeader title="Gehaltsabrechnung" subtitle="Der Monatslauf Dezember 2026 auf einen Blick." />
      <DataState />
      <div className="split">
        <section className="panel">
          <header className="panel-head"><div><h2>Ablauf des Monatslaufs</h2><p>Vier Schritte bis zur Auszahlung</p></div></header>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.title} className={`step step-${s.state}`}>
                <span className="step-mark" aria-hidden="true">{s.state === 'done' && <Icon name="check" size={16} />}</span>
                <div><b>{s.title}</b><p>{s.text}</p></div>
                <span className="chip">{LABEL[s.state]}</span>
              </li>
            ))}
          </ol>
        </section>
        <aside className="stack">
          <div className="panel stat"><span>Im Lauf enthalten</span><b>{active}</b><small>aktive Mitarbeitende</small></div>
          <div className="panel stat"><span>Abwesend</span><b>{away}</b><small>aktuell im Urlaub</small></div>
          <div className="panel note">
            <h3>Keine Gehaltsdaten gespeichert</h3>
            <p>Diese Ansicht zeigt nur den Ablauf. Verbinde dein Abrechnungssystem und ergänze rollenbasierte Zugriffe, bevor echte Gehaltsdaten verarbeitet werden.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
