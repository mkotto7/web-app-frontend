import { Component } from '@angular/core';
import {Header} from './components/general/header/header';
import {Footer} from './components/general/footer/footer';
import {RouterModule} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterModule, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'iti0302-2025-frontend';
}
