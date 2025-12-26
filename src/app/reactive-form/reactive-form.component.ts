import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.css'
})
export class ReactiveFormComponent {

employeeForm:FormGroup = new FormGroup({
  firstName: new FormControl('',[Validators.required,Validators.minLength(5)]),
  lastName: new FormControl('',[Validators.required,Validators.minLength(5)]),
  email: new FormControl('',[Validators.required,Validators.email]),
  password: new FormControl('',[Validators.required,Validators.minLength(8)]),
  confirmPassword: new FormControl('',[Validators.required,Validators.minLength(8)])
})


employees: any[] = [];   
  editIndex: number = -1;   

get passwordsNotMatch(): boolean {
    const p = this.employeeForm.get('password')?.value;
    const c = this.employeeForm.get('confirmPassword')?.value;
    return !!p && !!c && p !== c;
  }



onSubmit() {
    if (this.employeeForm.invalid || this.passwordsNotMatch) return;
    console.log(this.employeeForm.value);

     const v: any = this.employeeForm.value;
    //  this.employees.push({
    //   firstName: v.firstName,
    //   lastName: v.lastName,
    //   email: v.email,
    //   password: v.password,
    //   confirmPassword: v.confirmPassword,
    // });

    const rowData = {
      firstName: v.firstName,
      lastName: v.lastName,
      email: v.email,
      password: v.password,
      confirmPassword: v.confirmPassword,
    };

 
    if (this.editIndex >= 0) {
      this.employees[this.editIndex] = rowData;
      this.editIndex = -1;
    }
    else {
      this.employees.push(rowData);
    }
    this.employeeForm.reset();
  }

  onEdit(i: number) {
    this.editIndex = i;
    const e = this.employees[i];

    this.employeeForm.patchValue({
      firstName: e.firstName,
      lastName: e.lastName,
      email: e.email,
      password: e.password,
      confirmPassword: e.confirmPassword,
    });
  }

  onDelete(i: number) {
    const ok = confirm('Do you want to delete?');
    if (!ok) return;

    this.employees.splice(i, 1);

    // if deleting currently edited row
    if (this.editIndex === i) {
      this.editIndex = -1;
      this.employeeForm.reset();
    } else if (this.editIndex > i) {
      this.editIndex = this.editIndex - 1;
    }
  }
}
