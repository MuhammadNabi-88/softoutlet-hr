import { initials } from '../lib/employees';
import type { Employee } from '../types';

export default function Avatar({ employee, size = 38 }: { employee: Employee; size?: number }) {
  return (
    <span className={`avatar tone-${(employee.id ?? 0) % 5}`} style={{ width: size, height: size, fontSize: size * 0.34 }} aria-hidden="true">
      {initials(employee)}
    </span>
  );
}
