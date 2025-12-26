import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [CommonModule,FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  isVisible1:boolean=false;
  isVisible2:boolean=false;

  num1: string='';
  num2:string='';

  selectCity:string='';

  cityArray:string []=['Mumbai','Pune','surat','nagpur'];

  employeeList: any[]=[
    {empId:1,name:'Amisha',city:'surat',isVisble:true},
    {empId:2,name:'Sujit',city:'Baroda',isVisble:false},
    {empId:3,name:'Vicky',city:'Vangni',isVisble:true},
    {empId:4,name:'Akshay',city:'Kalyan',isVisble:false},

  ];

  show1(){
    this.isVisible1=true;
  }

  hide1(){
    this.isVisible1=false;
  }

  toggle(){
    this.isVisible2=!this.isVisible2;
  //   if(this.isVisible2==true){
  //     this.isVisible2=false;
  //   }else{
  //     this.isVisible2=true;
  //   }
   }
}
