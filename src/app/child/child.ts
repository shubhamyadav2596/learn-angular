import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  // name = input<string>();



  message = signal('Hello parent from (siganl)');

  updatedMessage = () => this.message.set('Hello parent (signal updated)')
}
