import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  user = signal<{ name: string; age: number }>({
    name: 'Shubham',
    age: 29,
  });

  updateName = (Val: string) => {
    this.user.update((user) => ({ ...user, name: Val }));
  };

  updateAge = () => {
    this.user.update((user) => ({ ...user, age: user.age +1}));
  };
}
