import { Component, inject, signal } from '@angular/core';
import { User } from './user';
import { toSignal } from '@angular/core/rxjs-interop';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  // users: any[] = [];

  // constructor(private userService: User) {  }

  // ngOnInit () {
  //   this.userService.getUsers().subscribe((data: any) => {
  //     this.users = data;
  //   });
  // }




  // with signal
  userService = inject(User)

  users: any = toSignal(this.userService.getUsers())

}
