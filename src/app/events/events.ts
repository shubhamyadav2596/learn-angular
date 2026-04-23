import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-events',
  imports: [],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  // count = 0;
  count = signal(0)
  isDisabled = false;

 

  increments = () => {
    // this.count++;
    this.count.update(e => e + 1);
    // console.log(this.count)
  }

  decrements = () => {
    // this.count--;
    this.count.update(e => e -1);
    // console.log(this.count)
  }

  reset = () => {
    this.count.set(0);
  }

  showEvents = (e: any) => {
    console.log(e);
  
  }

  username = "";
  updateUser = (value: string) => {
    this.username = value;
  }

  handlesubmit = (e: any) => {
    e.preventDefault();
    console.log("form submitted");
  }

}
