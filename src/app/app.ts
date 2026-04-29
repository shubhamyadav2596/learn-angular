import { Component, signal } from '@angular/core';
import { Child } from './child/child';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [Child],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
// username : string = "Angular";





}
