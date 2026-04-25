import { Component, computed, effect, signal } from '@angular/core';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  count = signal<number>(4);
  price = signal<number>(7)

  // doubleCount = computed<number>(() => this.count() * 2);

  // constructor() {
  //   effect(() => console.log(`count is: ${this.count()}, double is: ${this.doubleCount()}`));
  // }

  // increment() {
  //   this.count.update((count) => count + 1);
  // }



  total = computed<number>(() => this.count() * this.price());

  constructor() {
    effect(() => {
      console.log(`Count: ${this.count()}, Price: ${this.price()}, Total: ${this.total()}`);
    })
  }

  updateCount = () => {
    this.count.update(count => count + 1);
  }

  updatePrice = () => {
    this.price.update(price => price + 1);
  }
}
