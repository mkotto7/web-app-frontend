import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {GymView} from './gym-view/gym-view';
import {Header} from './header/header';
import {Footer} from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GymView, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'iti0302-2025-frontend';
}
