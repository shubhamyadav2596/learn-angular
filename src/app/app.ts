import { Component, effect, signal } from '@angular/core';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  // count = signal(0);

  // constructor() {
  //   effect(() => {
  //     console.log("count value: ", this.count());
  //   });
  // }

  // increment() {
  //   this.count.update(value => value + 1);
  // }



  // isDarkMode = signal(false);

  // constructor() {
  //   effect(() => {
  //     if (this.isDarkMode()) {
  //       document.body.style.background = "black";
  //       document.body.style.color = "white"
  //     } else {
  //       document.body.style.background = "white";
  //       document.body.style.color = "black"
  //     }
  //   })
  // }

  // toggle = () => {
  //   this.isDarkMode.update(value => !value)
  // }



  // message = signal('')

  // constructor() {
  //   effect(() => {
  //     if(this.message()){
  //       setTimeout(() => {
  //         this.message.set('')
  //       }, 2000)
  //     }
  //   })
  // }

  // updateMessage = () => {
  //   this.message.set("Hello this is temporary message for your information purpose.")
  // }
}
