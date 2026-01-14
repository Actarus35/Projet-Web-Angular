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
  showPopup = false;
  newMapName = '';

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

  openPopup() {
    this.newMapName = '';
    this.showPopup = true;
  }

  closePopup() {
    this.showPopup = false;
  }

  async confirmCreate() {
    if (!this.newMapName.trim()) return;

    this.showPopup = false;
    this.isLoading = true;

    await this.gameService.createAndSaveMap(this.newMapName.trim());

    this.router.navigate([`/map/${this.gameService.currentId()}`]);
    this.isLoading = false;
  }

  // async genRandomMap(name: string) {
  //   if (this.isLoading) return;
  //   this.isLoading = true;
  //
  //   await this.gameService.createAndSaveMap(name);
  //
  //   this.router.navigate([`/map/${this.gameService.currentId()}`]);
  //   this.isLoading = false;
  // }

  async genExistingMap(map : MapNameDTO) {
    if (this.isLoading) return;
    this.isLoading = true;

    await this.gameService.loadExistingMap(map.id);

    this.router.navigate([`/map/${this.gameService.currentId()}`]);
    this.isLoading = false;
  }

  async delMap(map : MapNameDTO) {
    if (this.isLoading) return;

    await this.gameService.delExistingMap(map.id);

    this.maps = this.maps.filter(m => m.id !== map.id);
  }

}
