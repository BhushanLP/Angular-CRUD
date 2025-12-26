import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HomeComponent } from '../components/home/home.component';
import { AboutComponent } from '../components/about/about.component';
import { ContactComponent } from '../components/contact/contact.component';
import { ControlflowComponent } from '../controlflow/controlflow.component';
import { FormComponent } from '../form/form.component';
import { ReactiveFormComponent } from '../reactive-form/reactive-form.component';
import { ErrorComponent } from '../error/error.component';
import { DynamicformComponent } from '../dynamicform/dynamicform.component';
import { DynamicValiComponent } from '../dynamic-vali/dynamic-vali.component';
import { MatFormsComponent } from '../matComponents/mat-forms/mat-forms.component';

@Component({
  selector: 'app-nav',
  imports: [RouterLink,RouterOutlet, HomeComponent,AboutComponent,ContactComponent,ControlflowComponent, FormComponent,ReactiveFormComponent,ErrorComponent,DynamicformComponent,DynamicValiComponent, MatFormsComponent],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
   a: number = 0.259;
  b: number = 1.3495;
  name = 'bhushan';
  empid = 'BHU123';
  today: number = Date.now();
  company = 'acme corporation';
  purchasedOn = '2024-07-08';
  obj1 = {"name":"John", "age":30, "car":null}

}
