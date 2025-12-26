import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { ControlflowComponent } from './controlflow/controlflow.component';
import { NavComponent } from './nav/nav.component';
import { FormComponent } from './form/form.component';
import { ReactiveFormComponent } from './reactive-form/reactive-form.component';
import { ErrorComponent } from './error/error.component';
import { DynamicformComponent } from './dynamicform/dynamicform.component';
import { DynamicValiComponent } from './dynamic-vali/dynamic-vali.component';
import { MatFormsComponent } from './matComponents/mat-forms/mat-forms.component';

export const routes: Routes = [
    {path:'Home', component:HomeComponent},
    {path:'About', component:AboutComponent},
    {path:'Contact', component:ContactComponent},
    {path:'Controlflow', component:ControlflowComponent},
    {path:'Nav', component:NavComponent},
    {path:'Form', component:FormComponent},
    {path:'ControlFlow', component:ControlflowComponent},
    {path:'Form', component:FormComponent},
    {path:'ReactiveForm', component:ReactiveFormComponent},
    {path:'Dynamicform', component:DynamicformComponent},
    {path:'DynamicVali', component:DynamicValiComponent},
    {path:'MatComponents', component:MatFormsComponent},
    {path:'', component:HomeComponent},
    {path:'**', component:ErrorComponent},

];
