import GroupOverview from '../components/GroupOverview';
import { LOCATIONS } from '../lib/constants';

export default function Locations() {
  return <GroupOverview title="Standorte" subtitle="Wo dein Team arbeitet." icon="pin" queryKey="standort" names={LOCATIONS} pick={(e) => e.location} />;
}
