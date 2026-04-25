import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

lname = 'shubham';
uname = 'SHUBHAM';

today = new Date();

amount = 2500;

per = 0.35;

user = {
  name: "Shubham",
  age: 28
}
}
