import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  label = input<string>();
  // clicked = output<void>();
  clicked = output<string>();

  onClicked = () => {
       console.log("Card button clicked (child)");
       this.clicked.emit("Button Clicked Successfully")
  }
}
