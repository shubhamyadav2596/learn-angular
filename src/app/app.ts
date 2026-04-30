import { Component, signal } from '@angular/core';
import { FormField } from './form-field/form-field';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [FormField],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  email = '';

  onEmailChange = (value: string) => {
    console.log("Email value changed (parent): ", value);
    this.email = value;
  }


}
