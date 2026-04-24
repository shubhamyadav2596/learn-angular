import { Component, signal } from '@angular/core';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

name : string = "";
city : string = "";
email: string = "";

inputValue = (e : string) => {
  this.name = e;
}

getEmail = (value: string) => {
this.email = value;
}

}
