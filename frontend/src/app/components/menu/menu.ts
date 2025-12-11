import { Component } from '@angular/core';
import { MapNameDTO } from '../../models/map';
import { GameService } from '../../services/game-service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class Menu {
  maps: MapNameDTO[] = [];
  isLoading = false;
  playerName = '';

  constructor(private gameService: GameService, private router: Router) {}

  ngOnInit() {
    this.gameService.getAllMapNames().subscribe({
      next: (maps) => (this.maps = maps),
    })

    this.playerName = this.gameService.player();
  }

  onPlayerNameChange(name: string) {
    this.playerName = name;
    this.gameService.player.set(name);
  }

  async genRandomMap() {
    if (this.isLoading) return;
    this.isLoading = true;

    await this.gameService.createAndSaveMap(`map${this.maps.length}`);

    this.router.navigate([`/map/${this.gameService.currentId()}`]);
    this.isLoading = false;
  }

  async genExistingMap(map : MapNameDTO) {
    if (this.isLoading) return;
    this.isLoading = true;

    await this.gameService.loadExistingMap(map.id);

    this.router.navigate([`/map/${this.gameService.currentId()}`]);
    this.isLoading = false;
  }

}
