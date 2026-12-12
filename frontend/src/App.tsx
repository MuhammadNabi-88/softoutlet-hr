import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Departments from './pages/Departments';
import Locations from './pages/Locations';
import Payroll from './pages/Payroll';
import Recruiting from './pages/Recruiting';
import Reports from './pages/Reports';
import Inbox from './pages/Inbox';
import Settings from './pages/Settings';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="mitarbeiter" element={<Employees />} />
        <Route path="abteilungen" element={<Departments />} />
        <Route path="standorte" element={<Locations />} />
        <Route path="gehaltsabrechnung" element={<Payroll />} />
        <Route path="rekrutierung" element={<Recruiting />} />
        <Route path="bericht" element={<Reports />} />
        <Route path="posteingang" element={<Inbox />} />
        <Route path="einstellungen" element={<Settings />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
