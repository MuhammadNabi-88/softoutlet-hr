import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { config } from '../config';
import { employeeService } from '../services/employeeService';
import type { Employee, EmployeeInput } from '../types';

interface EmployeesState {
  employees: Employee[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  create: (input: EmployeeInput) => Promise<void>;
  update: (id: number, input: EmployeeInput) => Promise<void>;
  remove: (id: number) => Promise<void>;
  resetDemo: () => Promise<void>;
}

const Ctx = createContext<EmployeesState | null>(null);

export function EmployeesProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setEmployees(await employeeService.list());
      setError(null);
    } catch {
      setError(
        config.demoMode
          ? 'Die Daten konnten nicht geladen werden.'
          : 'Das Backend ist nicht erreichbar. Prüfe, ob Spring Boot auf Port 8080 läuft, oder aktiviere den Demo-Modus.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const value = useMemo<EmployeesState>(
    () => ({
      employees,
      loading,
      error,
      reload,
      create: async (input) => {
        const saved = await employeeService.create(input);
        setEmployees((prev) => [...prev, saved]);
      },
      update: async (id, input) => {
        const saved = await employeeService.update(id, input);
        setEmployees((prev) => prev.map((x) => (x.id === id ? saved : x)));
      },
      remove: async (id) => {
        await employeeService.remove(id);
        setEmployees((prev) => prev.filter((x) => x.id !== id));
      },
      resetDemo: async () => {
        employeeService.resetDemo();
        await reload();
      },
    }),
    [employees, loading, error, reload],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useEmployees(): EmployeesState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useEmployees muss innerhalb von EmployeesProvider verwendet werden.');
  return v;
}
