import { Component, signal } from '@angular/core';
import { PipeShortNamePipe } from './pipe/pipe-short-name-pipe';
import { ConvertPipe } from './pipe/convert-pipe';
import { CommonModule } from '@angular/common';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [PipeShortNamePipe, ConvertPipe, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  fullName = "Shubham Yadav";

  usd = 10;
  usdToInr = 82.5;


}
