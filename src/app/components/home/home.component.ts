import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
ischecked:boolean = false;

onSignIn(){
  alert('Form is filled ready to submit')
}
}
