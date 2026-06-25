import { Component, effect, input, output } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { Employee, EmployeeFormValue, Gender } from '../../models/employee.model';

type EmployeeForm = FormGroup<{
  employeeNumber: FormControl<number | null>;
  name: FormControl<string>;
  email: FormControl<string>;
  phone: FormControl<string>;
  birthDate: FormControl<string>;
  gender: FormControl<Gender>;
  position: FormControl<string>;
}>;

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css',
})
export class EmployeeFormComponent {
  employeeToEdit = input<Employee | null>(null);
  employeeNumbers = input<number[]>([]);
  saveEmployee = output<EmployeeFormValue>();
  cancelEdit = output<void>();

  readonly today = new Date().toISOString().slice(0, 10);
  readonly form: EmployeeForm = new FormGroup({
    employeeNumber: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(1)],
    }),
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^[0-9+\s()-]{8,18}$/)],
    }),
    birthDate: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    gender: new FormControl<Gender>('Masculino', { nonNullable: true }),
    position: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
  });

  constructor() {
    effect(() => {
      const employee = this.employeeToEdit();
      if (employee) {
        this.form.setValue({
          employeeNumber: employee.employeeNumber,
          name: employee.name,
          email: employee.email,
          phone: employee.phone,
          birthDate: employee.birthDate,
          gender: employee.gender,
          position: employee.position,
        });
      } else {
        this.resetForm();
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    if (value.employeeNumber === null) {
      return;
    }

    if (this.employeeNumbers().includes(value.employeeNumber)) {
      this.form.controls.employeeNumber.setErrors({ duplicate: true });
      return;
    }

    this.saveEmployee.emit({ ...value, employeeNumber: value.employeeNumber });
    this.resetForm();
  }

  cancel(): void {
    this.cancelEdit.emit();
    this.resetForm();
  }

  hasError(controlName: keyof EmployeeForm['controls']): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && control.touched;
  }

  private resetForm(): void {
    this.form.reset({
      employeeNumber: null,
      name: '',
      email: '',
      phone: '',
      birthDate: '',
      gender: 'Masculino',
      position: '',
    });
  }
}
