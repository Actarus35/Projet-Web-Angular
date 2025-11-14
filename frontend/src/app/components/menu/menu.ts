import { Component } from '@angular/core';
import { MapNameDTO } from '../../models/map';
import { GameService } from '../../services/game-service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class Menu {
  maps: MapNameDTO[] = [];
  isLoading = false;

  constructor(private gameService: GameService, private router: Router) {}

  ngOnInit() {
    this.gameService.getAllMapNames().subscribe({
      next: (maps) => (this.maps = maps),
    })
  }

  async genRandomMap() {
    if (this.isLoading) return;
    this.isLoading = true;

    await this.gameService.createAndSaveMap(`map${this.maps.length}`);

    this.router.navigate([`/map/${this.gameService.currentId}`]);
    this.isLoading = false;
  }

  async genExistingMap(map : MapNameDTO) {
    if (this.isLoading) return;
    this.isLoading = true;

    await this.gameService.loadExistingMap(map.id);

    this.router.navigate([`/map/${this.gameService.currentId}`]);
    this.isLoading = false;
  }

}
