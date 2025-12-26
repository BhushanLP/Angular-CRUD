import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-about',
  imports: [CommonModule,FormsModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
 showData = true;
  num1: number | null = 1;
  num2: number | null = null;
  selectedValue: string = '';
  city:string[] = ['Mumbai', 'Delhi', 'Nagpur', 'Pune']
  Fname:string[] = ['Bhushan', 'Ataliq', 'Aman', 'Sujit']
  Lname:string[] = ['Paradkar', 'Warsi', 'Sharma', 'Makwana']

  users: Array<any> = [ 
    { id: 1, label: 'Fabio', gender: 'M', 
      url: 'http://www.fabiobiondi.com' },
    { id: 2, label: 'Filippo', gender: 'M', 
      url: 'http://www.google.com' },
    { id: 3, label: 'Silvia', gender: 'F', 
      url: 'http://www.apple.com' },
    { id: 5, label: 'Fabiola', gender: 'F', 
      url: 'http://www.apple.com' },
  ];

showData1(){
  this.showData = true
}
hideData(){
  this.showData = false

}
toggel(){
  this.showData = !this.showData

}

}
