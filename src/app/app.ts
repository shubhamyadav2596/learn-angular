import { Component, signal } from '@angular/core';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  newTodo = signal('');

  todos = signal<{ text: string; done: boolean }[]>([]);

  addTodo() {
    const text = this.newTodo();
    if (text === '') {
      return;
    }
    this.todos.update((list) => [...list, { text, done: false }]);
    this.newTodo.set('');
    console.log(this.todos());
  }

  toggleTodo(index: number) {
    this.todos.update((list) =>
      list.map((item, i) => (i === index ? { ...item, done: !item.done } : item)),
    );
    console.log(this.todos());
  }

  deleteTodo(index: number) {
    this.todos.update((list) => list.filter((_, i) => i !== index));
  }
}
