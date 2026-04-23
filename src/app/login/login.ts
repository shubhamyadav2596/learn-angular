import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  title = 'Login';
  imgUrl = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcdXX4ld1hbehr6jMSnU1HM8nuDAPKSmWttJAtZkvH2A&s&ec=121638500z';
  isDisabled = true;
  username = "shubham";
  isActive = true;
  boxWidth = 100;
  boxHeight = 100;
  bgColor = 'red';
  count = signal(0)
}
