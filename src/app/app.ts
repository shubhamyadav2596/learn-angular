import { Component, computed, signal } from '@angular/core';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

// count = signal<number>(2)

// doubleCount = computed<number>(() => this.count() * 2)
// tripleCount = computed<number>(() => this.count() * 3)

// increment = () => this.count.update(value => value + 1)




// price = signal<number[]>([10,20,30,40,50,60,70])

// total = computed<number>(() => {
//   let sum = 0;
//   for (let i = 0; i < this.price().length; i++) {
//     sum += this.price()[i];
//   }
//   return sum;
// })


firstName = signal<string>('John')
lastName = signal<string>('Doe')

fullName = computed<string>(() => `${this.firstName()} ${this.lastName()}`)
}
