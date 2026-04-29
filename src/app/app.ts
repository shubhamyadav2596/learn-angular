import { Component, signal } from '@angular/core';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // items = signal<string[]>(['Angular', 'React', 'Vue']);

  // addItems = (item: string) => {
  //   this.items.update(items => [...items, item]);
  // }

  role = signal<'admin' | 'user'>('user');

  features = signal<string[]>(['Dashboard', 'Settings', 'Profile']);

  makeAdmin = () => {
    this.role.set('admin');
    this.features.set(['Dashboard', 'Settings', 'Profile', 'Admin Panel', 'User Management']);
  };
  makeUser = () => {
    this.role.set('user');
    this.features.set(['Dashboard', 'Settings', 'Profile']);
  };
}


