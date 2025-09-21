import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {GymView} from './gym-view/gym-view';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GymView],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'iti0302-2025-frontend';
}
