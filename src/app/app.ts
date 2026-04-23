import { Component, signal } from '@angular/core';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

handleClick =() => {
  console.log("button clicked")
}

onTyping = (e: any) => {
  console.log(e.target.value)
}

onKeyUp = (e: any) => {
   console.log("key pressed", e.key)
}

onmouseHover = () => {
  console.log("hover event")
}
onLeave = () => console.log("leave event")

onFocus = () => console.log("focus event")
onBlur = () => console.log("blur event")
}
