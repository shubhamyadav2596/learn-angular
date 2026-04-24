import { Component, signal } from '@angular/core';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

count = signal(0);     // signal created
val = 20;

increment(){
    this.count.update(value => value + 1)   // updating signal value
  }
  
  decrement(){
    this.count.update(value => value - 1)
  }
  
  reset(){
    this.count.set(0)
  }

  

}
