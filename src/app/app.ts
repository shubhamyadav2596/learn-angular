import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  userSignal = signal({ name: '', email: '' });

  form: any;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: [''],
      email: [''],
    });
    this.form.valueChanges.subscribe((value: any) => {
      this.userSignal.set(value);
    });
  }

  onSubmitForm = () => {
    console.log(`User Name: ${this.userSignal().name}, User Email: ${this.userSignal().email}`);
  };
}
