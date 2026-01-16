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

/**
 * Composant permettant la gestion de la page de menu
 */
export class Menu {

  maps : MapNameDTO[] = [];
  isLoading : boolean = false;
  playerName : string = '';
  showPopup : boolean = false;
  newMapName : string = '';

  // Injection des dépendances : GameService et Router
  constructor(private gameService: GameService, private router: Router) {}

  // A l'initialisation de la page, on récupère toutes les maps existantes stockées dans le backend pour les afficher
  ngOnInit() : void {
    this.gameService.getAllMapNames().subscribe({
      next: (maps) => (this.maps = maps),
    })

    this.playerName = this.gameService.player();
  }

  // Fonction permettant à un utilisateur de choisir un pseudo
  onPlayerNameChange(name: string) : void {
    this.playerName = name;
    this.gameService.player.set(name);
  }

  // Ouvrir une popup pour choisir le nom d'une nouvelle map
  openPopup() : void {
    this.newMapName = '';
    this.showPopup = true;
  }

  // Fermeture de la popup ouverte grâce à la fonction précédente
  closePopup() : void {
    this.showPopup = false;
  }

  // Fonction créant une map à partir d'un nom donné par l'utilisateur
  async confirmCreate() : Promise<void> {
    if (!this.newMapName.trim()) return;

    this.showPopup = false;
    this.isLoading = true;

    await this.gameService.createAndSaveMap(this.newMapName.trim());

    this.router.navigate([`/map/${this.gameService.currentId()}`]);
    this.isLoading = false;
  }

  // Génération asynchrone d'une map choisie dans la liste des maps existantes
  async genExistingMap(map : MapNameDTO) : Promise<void> {
    if (this.isLoading) return;
    this.isLoading = true;

    await this.gameService.loadExistingMap(map.id);

    this.router.navigate([`/map/${this.gameService.currentId()}`]);
    this.isLoading = false;
  }

  // Suppression d'une map de la liste des maps existantes
  async delMap(map : MapNameDTO) : Promise<void> {
    if (this.isLoading) return;

    await this.gameService.delExistingMap(map.id);

    this.maps = this.maps.filter(m => m.id !== map.id);
  }

}
