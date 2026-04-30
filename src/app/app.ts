import { Component, signal } from '@angular/core';
// import { Counter } from './core/store/counter';
// import { Login } from './login/login';


import { UserStore } from './core/store/user';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

// constructor(public counterStore: Counter) { }
constructor(public UserStore: UserStore) { }




}
