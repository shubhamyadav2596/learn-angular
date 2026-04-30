import { Component, signal } from '@angular/core';
import { Card } from './card/card';
import { Button } from './button/button';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [Card, Button],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  // title = signal('Angular Tutorial');
  // description = signal('This is a simple Angular tutorial to get you started with Angular development.');

  // saveData =() => {
  //   console.log('Data saved!');
  // }

  message = '';

  onSave = (msg: string) => {
    console.log('Data saved in parent component!');
    this.message = msg;
  }
}
