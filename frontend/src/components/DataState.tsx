import { useEmployees } from '../context/EmployeesContext';

/** Zeigt Lade- und Fehlerhinweis über dem Seiteninhalt. */
export default function DataState() {
  const { loading, error, reload } = useEmployees();
  if (error)
    return (
      <div className="banner banner-error" role="alert">
        <span>{error}</span>
        <button className="btn btn-ghost" onClick={() => void reload()}>
          Erneut versuchen
        </button>
      </div>
    );
  if (loading) return <div className="banner">Daten werden geladen …</div>;
  return null;
}
