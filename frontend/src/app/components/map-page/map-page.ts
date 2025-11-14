import { Component } from '@angular/core';
import { Map as MapComponent } from '../map/map';
import { Toolbox } from '../toolbox/toolbox';
import { Router } from '@angular/router';
import { GameService } from '../../services/game-service';
import { Score } from '../score/score';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-map-page',
  imports: [FormsModule, MapComponent, Toolbox, Score],
  templateUrl: './map-page.html',
  styleUrl: './map-page.css'
})
export class MapPage {
  mapName: string = "";
  player: string= "";

  constructor(private gameService: GameService, private router: Router) {}

  ngOnInit() {
    const map = this.gameService.map();

    if (map) {
      this.mapName = map.getName();
    }

    this.player = this.gameService.player();
  }

  backToMenu() {
    this.router.navigate(['/menu']);
  }

  changePlayerName(name: string) {
    this.player = name;
    this.gameService.player.set(name);
  }
}
