import { Component } from '@angular/core';
import { Employee, EmployeeFormValue } from './models/employee.model';
import { HeaderComponent } from './components/header/header.component';
import { EmployeeFormComponent } from './components/employee-form/employee-form.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';

const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'employee-1',
    employeeNumber: 1001,
    name: 'Eduardo Contreras',
    email: 'eduardo@empresa.com',
    phone: '477 837 4465',
    birthDate: '2000-03-12',
    gender: 'Masculino',
    position: 'Desarrollador',
  },
  {
    id: 'employee-2',
    employeeNumber: 1002,
    name: 'Ana Torres',
    email: 'ana@empresa.com',
    phone: '477 093 6150',
    birthDate: '2003-02-10',
    gender: 'Femenino',
    position: 'Diseñadora UX',
  },
  {
    id: 'employee-3',
    employeeNumber: 1003,
    name: 'Diana Medina',
    email: 'diana@empresa.com',
    phone: '478 937 4820',
    birthDate: '2002-06-03',
    gender: 'Femenino',
    position: 'Analista',
  },
  {
    id: 'employee-4',
    employeeNumber: 1004,
    name: 'Fernando Platas',
    email: 'fernando@empresa.com',
    phone: '477 029 3847',
    birthDate: '2006-04-07',
    gender: 'Masculino',
    position: 'Soporte técnico',
  },
];

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, EmployeeFormComponent, EmployeeListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  private readonly storageKey = 'employee-list-app.employees';

  employees: Employee[] = this.loadEmployees();
  selectedEmployee: Employee | null = null;

  get employeeNumbers(): number[] {
    return this.employees
      .filter((employee) => employee.id !== this.selectedEmployee?.id)
      .map((employee) => employee.employeeNumber);
  }

  saveEmployee(value: EmployeeFormValue): void {
    if (this.selectedEmployee) {
      this.employees = this.employees.map((employee) =>
        employee.id === this.selectedEmployee?.id
          ? { ...employee, ...value }
          : employee,
      );
    } else {
      const employee: Employee = {
        ...value,
        id: globalThis.crypto?.randomUUID?.() ?? `employee-${Date.now()}`,
      };
      this.employees = [employee, ...this.employees];
    }

    this.selectedEmployee = null;
    this.persistEmployees();
  }

  startEditing(employee: Employee): void {
    this.selectedEmployee = { ...employee };
    globalThis.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit(): void {
    this.selectedEmployee = null;
  }

  deleteEmployee(employeeId: string): void {
    const employee = this.employees.find((item) => item.id === employeeId);
    if (!employee || !globalThis.confirm(`¿Eliminar a ${employee.name} del directorio?`)) {
      return;
    }

    this.employees = this.employees.filter((item) => item.id !== employeeId);
    if (this.selectedEmployee?.id === employeeId) {
      this.selectedEmployee = null;
    }
    this.persistEmployees();
  }

  private loadEmployees(): Employee[] {
    try {
      const storedEmployees = globalThis.localStorage?.getItem(this.storageKey);
      return storedEmployees ? (JSON.parse(storedEmployees) as Employee[]) : INITIAL_EMPLOYEES;
    } catch {
      return INITIAL_EMPLOYEES;
    }
  }

  private persistEmployees(): void {
    globalThis.localStorage?.setItem(this.storageKey, JSON.stringify(this.employees));
  }
}
