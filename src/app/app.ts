import { Component, signal } from '@angular/core';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
value : string = 'contact';


tab: string = "home";

categories: string = '';
 
updateCategories = (newCategories: string) => {
  this.categories = newCategories.toLowerCase();
 }


}
