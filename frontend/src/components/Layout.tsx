import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useInbox } from '../context/InboxContext';
import { useTheme } from '../context/ThemeContext';
import Icon, { type IconName } from './Icon';

interface NavItem {
  to: string;
  label: string;
  icon: IconName;
}

const WORKSPACE: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { to: '/mitarbeiter', label: 'Mitarbeiter', icon: 'users' },
  { to: '/abteilungen', label: 'Abteilungen', icon: 'building' },
  { to: '/standorte', label: 'Standorte', icon: 'pin' },
];
const PROCESSES: NavItem[] = [
  { to: '/gehaltsabrechnung', label: 'Gehaltsabrechnung', icon: 'euro' },
  { to: '/rekrutierung', label: 'Rekrutierung', icon: 'briefcase' },
  { to: '/bericht', label: 'Berichte & Analysen', icon: 'chart' },
  { to: '/posteingang', label: 'Posteingang', icon: 'mail' },
];
const TITLES: Record<string, string> = Object.fromEntries(
  [...WORKSPACE, ...PROCESSES, { to: '/einstellungen', label: 'Einstellungen' }].map((i) => [i.to, i.label]),
);

function Brand() {
  return (
    <NavLink to="/dashboard" className="brand" aria-label="Soft Outlet, zum Dashboard">
      <svg viewBox="0 0 32 32" width="36" height="36" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#e9a23b" />
        <path d="M7 21c3.2-7 5.6 3 9-3.5s5.2-3.5 9-7.5" fill="none" stroke="#11302c" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span>
        Soft Outlet
        <small>Personalverwaltung</small>
      </span>
    </NavLink>
  );
}

function Sidebar() {
  const { unread } = useInbox();
  const link = (i: NavItem) => (
    <NavLink key={i.to} to={i.to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
      <Icon name={i.icon} size={19} />
      <span>{i.label}</span>
      {i.to === '/posteingang' && unread > 0 && <b className="nav-count" aria-label={`${unread} ungelesen`}>{unread}</b>}
    </NavLink>
  );
  return (
    <aside className="sidebar">
      <Brand />
      <nav aria-label="Hauptnavigation">
        <p className="nav-group">Arbeitsplatz</p>
        {WORKSPACE.map(link)}
        <p className="nav-group">Personalprozesse</p>
        {PROCESSES.map(link)}
      </nav>
      <div className="sidebar-foot">
        {link({ to: '/einstellungen', label: 'Einstellungen', icon: 'settings' })}
        <div className="company">
          <b>Soft Outlet GmbH</b>
          <span>Donaueschingen, Deutschland</span>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Menü öffnen oder schließen">
        <Icon name="menu" />
      </button>
      <p className="topbar-title">{TITLES[pathname] ?? 'Soft Outlet'}</p>
      <div className="topbar-actions">
        <button className="icon-btn" onClick={toggle} aria-label={theme === 'dark' ? 'Hellmodus aktivieren' : 'Dunkelmodus aktivieren'}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
        <div className="profile">
          <span className="avatar tone-1" style={{ width: 36, height: 36 }} aria-hidden="true">SN</span>
          <span className="profile-text">
            <b>Sawera Nabi</b>
            <small>Administratorin</small>
          </span>
        </div>
      </div>
    </header>
  );
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className={`shell${open ? ' menu-open' : ''}`}>
      <Sidebar />
      <div className="main">
        <Topbar onMenu={() => setOpen((o) => !o)} />
        <main className="content">
          <Outlet />
        </main>
        <footer className="footer">
          <span>© 2026 Soft Outlet GmbH</span>
          <span>Personalverwaltung</span>
        </footer>
      </div>
      <button className="backdrop" aria-label="Menü schließen" tabIndex={-1} onClick={() => setOpen(false)} />
    </div>
  );
}
