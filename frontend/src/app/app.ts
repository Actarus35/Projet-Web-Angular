import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Map } from './components/map/map';
import { Toolbox } from './components/toolbox/toolbox';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Map, Toolbox],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('Web2 frontend');
}
