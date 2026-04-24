import { Component, signal } from '@angular/core';
// import { Login } from './login/login';

interface User {
  name: string;
  age: number;
}
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  count = signal<number>(0);
  name = signal<string>('Angular');
  isAdmin = signal<boolean>(true);
  number = signal<number[]>([1, 2, 3, 4, 5]);
  user = signal<User>({ name: 'John', age: 30 });

  updateNUmbers = () => {
    this.number.set([100, 300,500,600])
  };
  addNumbers = () => {
    this.number.update((prev) => [...prev, 10, 40, 60, 80])
  }

}
