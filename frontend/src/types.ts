export type EmployeeStatus = 'AKTIV' | 'INAKTIV' | 'URLAUB';

export interface Employee {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  department: string;
  location: string;
  status: EmployeeStatus;
  hireDate: string;
  phone?: string;
}

export type EmployeeInput = Omit<Employee, 'id'>;
