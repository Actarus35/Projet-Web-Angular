import { Component } from '@angular/core';
import { Map as MapComponent } from '../map/map';
import { Toolbox } from '../toolbox/toolbox';
import { Router } from '@angular/router';
import { GameService } from '../../services/game-service';
import { Score } from '../score/score';

@Component({
  selector: 'app-map-page',
  imports: [MapComponent, Toolbox, Score],
  templateUrl: './map-page.html',
  styleUrl: './map-page.css'
})
export class MapPage {
  mapName: string = "";

  constructor(private gameService: GameService, private router: Router) {}

  ngOnInit() {
    const map = this.gameService.map();

    if (map) {
      this.mapName = map.getName();
    }
  }

  backToMenu() {
    this.router.navigate(['/menu']);
  }
}
