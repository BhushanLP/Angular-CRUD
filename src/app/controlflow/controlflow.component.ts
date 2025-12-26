import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-controlflow',
  imports: [CommonModule,FormsModule],
  templateUrl: './controlflow.component.html',
  styleUrl: './controlflow.component.css'
})
export class ControlflowComponent {
isVisible:boolean =true;
selectedCity:string ='';
day:string ='';

showData(){
  this.isVisible = true
}
hideData(){
  this.isVisible = false
}
toggel(){
  this.isVisible = !this.isVisible
}
}
