import { STATUS_LABEL } from '../lib/constants';
import type { EmployeeStatus } from '../types';

export default function StatusBadge({ status }: { status: EmployeeStatus }) {
  return (
    <span className={`badge badge-${status.toLowerCase()}`}>
      <i aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}
