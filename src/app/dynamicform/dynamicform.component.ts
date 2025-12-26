import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MaterialModule } from '../material/material.module';

@Component({
  selector: 'app-dynamicform',
  imports: [ReactiveFormsModule,CommonModule,MaterialModule],
  templateUrl: './dynamicform.component.html',
  styleUrl: './dynamicform.component.css'
})
export class DynamicformComponent {

  isSubmit:boolean = false
employeeForm: FormGroup = new FormGroup({
  firstName : new FormControl ('',[Validators.required,Validators.minLength(5)]),
  lastName : new FormControl ('',[Validators.required,Validators.minLength(5)]),
  email : new FormControl ('',[Validators.required,Validators.email,Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$')]),
  userId : new FormControl ('',[Validators.required])
})

stdForm: FormGroup = new FormGroup({
  rollNo : new FormControl ('',[Validators.required,Validators.minLength(5)]),
  section : new FormControl ('',[Validators.required,Validators.minLength(5)]),
})

onSubmit(){
  this.isSubmit = true;
}
onAccept(){
  console.log('Bhushan');
}

}
