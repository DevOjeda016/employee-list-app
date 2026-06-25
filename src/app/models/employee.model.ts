export type Gender = 'Masculino' | 'Femenino' | 'Otro';

export interface EmployeeFormValue {
  employeeNumber: number;
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  gender: Gender;
  position: string;
}

export interface Employee extends EmployeeFormValue {
  id: string;
}
