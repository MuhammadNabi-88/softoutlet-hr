import { config } from "../config";
import { SEED_EMPLOYEES } from "../data/seed";
import type { Employee, EmployeeInput } from "../types";

const KEY = "softoutlet.employees";

function readLocal(): Employee[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? (parsed as Employee[]) : [...SEED_EMPLOYEES];
  } catch {
    return [...SEED_EMPLOYEES];
  }
}

const writeLocal = (items: Employee[]) =>
  localStorage.setItem(KEY, JSON.stringify(items));

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${config.apiUrl}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    if (res.status === 409)
      throw new Error("Diese E-Mail-Adresse ist bereits vergeben.");
    if (res.status === 400)
      throw new Error(
        "Der Server hat die Eingaben abgelehnt. Bitte prüfe die Felder.",
      );
    throw new Error(`Der Server antwortete mit Status ${res.status}.`);
  }
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export const employeeService = {
  async list(): Promise<Employee[]> {
    if (config.demoMode) return readLocal();
    const data = await api<Employee[] | { content?: Employee[] }>(
      "/employees?size=100",
    );
    return Array.isArray(data) ? data : (data.content ?? []);
  },

  async create(input: EmployeeInput): Promise<Employee> {
    if (config.demoMode) {
      const items = readLocal();
      const saved: Employee = {
        ...input,
        id: Math.max(0, ...items.map((x) => x.id ?? 0)) + 1,
      };
      writeLocal([...items, saved]);
      return saved;
    }
    return api<Employee>("/employees", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  async update(id: number, input: EmployeeInput): Promise<Employee> {
    if (config.demoMode) {
      const saved: Employee = { ...input, id };
      writeLocal(readLocal().map((x) => (x.id === id ? saved : x)));
      return saved;
    }
    return api<Employee>(`/employees/${id}`, {
      method: "PUT",
      body: JSON.stringify(input),
    });
  },

  async remove(id: number): Promise<void> {
    if (config.demoMode) {
      writeLocal(readLocal().filter((x) => x.id !== id));
      return;
    }
    await api<void>(`/employees/${id}`, { method: "DELETE" });
  },

  resetDemo() {
    localStorage.removeItem(KEY);
  },
};
