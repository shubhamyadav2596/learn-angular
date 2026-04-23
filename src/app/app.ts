import { Component, signal } from '@angular/core';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [ ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
name = "shubham";

handleClick = () => {
  let abc =  'Hii shubham';
  console.log("button clicked", abc)
  this.newFunctionn();
}

newFunctionn = () => {
   console.log("hello world")
}

}
