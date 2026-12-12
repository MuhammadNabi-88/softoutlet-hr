import GroupOverview from '../components/GroupOverview';
import { DEPARTMENTS } from '../lib/constants';

export default function Departments() {
  return <GroupOverview title="Abteilungen" subtitle="Organisationsstruktur und Teamgröße im Überblick." icon="building" queryKey="abteilung" names={DEPARTMENTS} pick={(e) => e.department} />;
}
