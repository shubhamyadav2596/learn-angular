import { Component, signal } from '@angular/core';
import { Events } from './events/events';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [Events],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  name = 'Angular Tutorial';
  count= 0;
  price= 199.50;
  isAdmin= true;
  getuser(){
    return 'Shubham';
  }
  address = signal("gaya nagar durg cg")


}
