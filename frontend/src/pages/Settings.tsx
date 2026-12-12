import { useState } from 'react';
import ConfirmDialog from '../components/ConfirmDialog';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { config } from '../config';
import { useEmployees } from '../context/EmployeesContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { resetDemo } = useEmployees();
  const notify = useToast();
  const [confirming, setConfirming] = useState(false);

  return (
    <>
      <PageHeader title="Einstellungen" subtitle="Darstellung und Datenquelle deiner Arbeitsumgebung." />
      <div className="settings">
        <section className="panel">
          <header className="panel-head"><div><h2>Darstellung</h2><p>Wird in diesem Browser gespeichert</p></div></header>
          <div className="segmented" role="radiogroup" aria-label="Farbschema">
            {(['light', 'dark'] as const).map((t) => (
              <button key={t} role="radio" aria-checked={theme === t} className={theme === t ? 'on' : ''} onClick={() => setTheme(t)}>
                <Icon name={t === 'light' ? 'sun' : 'moon'} size={18} />
                {t === 'light' ? 'Hell' : 'Dunkel'}
              </button>
            ))}
          </div>
        </section>

        <section className="panel">
          <header className="panel-head"><div><h2>Datenquelle</h2><p>Wo Mitarbeiterdaten gespeichert werden</p></div></header>
          <dl className="facts">
            <div><dt>Modus</dt><dd>{config.demoMode ? 'Demo, lokal im Browser' : 'Backend-API'}</dd></div>
            <div><dt>API-Adresse</dt><dd>{config.apiUrl}</dd></div>
          </dl>
          <p className="muted small">Den Modus änderst du in der Datei <code>.env.local</code> mit <code>VITE_DEMO_MODE</code>.</p>
          {config.demoMode && (
            <button className="btn btn-ghost" onClick={() => setConfirming(true)}>Demo-Daten zurücksetzen</button>
          )}
        </section>
      </div>
      {confirming && (
        <ConfirmDialog
          title="Demo-Daten zurücksetzen?"
          message="Alle lokal angelegten oder geänderten Mitarbeitenden werden durch die Beispieldaten ersetzt."
          confirmLabel="Zurücksetzen"
          onClose={() => setConfirming(false)}
          onConfirm={async () => {
            await resetDemo();
            notify('Demo-Daten zurückgesetzt');
          }}
        />
      )}
    </>
  );
}
