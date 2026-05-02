import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import {form, FormField } from '@angular/forms/signals';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormField],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

    // form model based on signal
  loginModel = signal({
    email: '',
    password: '',
  })


  // create form from signal model

  loginForm = form(this.loginModel);



  onSubmitForm = () => {
    console.log(this.loginModel())
  }


}
