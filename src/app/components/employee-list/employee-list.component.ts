import { Component, computed, input, output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-list',
  imports: [DatePipe],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css',
})
export class EmployeeListComponent {
  employees = input.required<Employee[]>();
  selectedEmployeeId = input<string | null>(null);
  editEmployee = output<Employee>();
  deleteEmployee = output<string>();

  readonly searchTerm = signal('');
  readonly filteredEmployees = computed(() => {
    const term = this.searchTerm().trim().toLocaleLowerCase('es');
    if (!term) {
      return this.employees();
    }

    return this.employees().filter((employee) =>
      [
        employee.employeeNumber,
        employee.name,
        employee.email,
        employee.phone,
        employee.position,
      ].some((value) => String(value).toLocaleLowerCase('es').includes(term)),
    );
  });

  updateSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  initials(name: string): string {
    return name
      .split(' ')
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join('')
      .toUpperCase();
  }
}
