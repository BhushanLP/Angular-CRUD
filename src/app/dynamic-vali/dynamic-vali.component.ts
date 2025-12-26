import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-dynamic-vali',
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './dynamic-vali.component.html',
  styleUrl: './dynamic-vali.component.css'
})
export class DynamicValiComponent {
constructor(private fb: FormBuilder) {}
  
  ngOnInit(): void {
    //build FormGroup
    this.myForm = this.fb.group({
      first_name: new FormControl('', [Validators.required]),     
      last_name: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required]),
      phone_no: new FormControl('', [Validators.required]),
      educationdata: this.fb.array([]) // add FormArray,
    });
  }
myForm!: FormGroup;  //declare a FormGroup  
  educationList: any = [];

  //FormGroup controls validation 
  validation_message = {
    first_name: [{ type: 'required', message: 'First Name is required' }],
    last_name: [{ type: 'required', message: 'Last Name is required' }],
    email: [{ type: 'required', message: 'Email is required' }],
    phone_no: [{ type: 'required', message: 'Mobile number is required' }],
  };
  validation_edumessag = {
    schoolName: [{ type: 'required', message: 'schoolName is required' }],
    degree: [{ type: 'required', message: 'Degree is required' }],
  };

get formControls() {
    return this.myForm.controls;
  }

educationdata(): FormArray {
    return this.myForm.get('educationdata') as FormArray;
  }

   neweducationdata(): FormGroup {
    return this.fb.group({
      schoolName: new FormControl('', [Validators.required]),
      degree: new FormControl('', [Validators.required]),
      fieldofstudy: new FormControl(''),
      startDt: new FormControl(''),
      endDt: new FormControl(''),
      grade: new FormControl('')
    });
  }
 //call in validation of eduction form
  educationcon(index: string | number) {
    this.educationList = this.myForm.get('educationdata') as FormArray;
    const formGroup = this.educationList.controls[index] as FormGroup;
    return formGroup;
  }


addeducationdata(){
this.educationdata().push(this.neweducationdata())
}

  removeeducationdata(i:number){
this.educationdata().removeAt(i)
  }

  onSubmit(){
    alert('Submitted')
    console.log('Bhushan')
  }
}

