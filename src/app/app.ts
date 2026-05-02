import { Component, signal } from '@angular/core';
import { Child } from './child/child';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [Child],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = signal('Hello for component app');
  show = signal(true);

  changeTitle = () => {
    this.title.set('Title changed');
  };

  toggle = () => {
    this.show.update((value) => !value);
  };
}
