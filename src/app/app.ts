import { Component, signal } from '@angular/core';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
counter: number = 0;


// incerments = ()=> {
//   this.counter++
// }

// decrements = () => {
//   if (this.counter > 0) {
//     this.counter--
//   }
 
// }

// reset = () => {
//   this.counter = 0;
  

// }

handleClick = (value: string) => {
  if (value = 'plus') {
    this.counter++;
  }
  else if (value = 'minus' && this.counter > 0) {
    this.counter--;
  }
  else {
    this.counter = 0;
  }
}

}
