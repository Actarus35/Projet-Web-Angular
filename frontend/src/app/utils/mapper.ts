import { PlainTile, TreeTile, WaterTile } from "../models/biome-tile";
import { MapCreateDTO, MapDTO, MapModel } from "../models/map";
import { Tile } from "../models/tile";

/**
 * Fonction permettant de convertir un MapDTO en MapModel pour les données arrivant du backend
 */
export function mapDtoToModel(dto: MapDTO): MapModel {
  const map = new MapModel();
  map.setName(dto.name);
  map.grid = [];

  map.grid = Array.from({ length: map.size }, () => Array<Tile>(map.size).fill(null as any));

  dto.tiles.forEach(tileDto => {
    const { x, y, type } = tileDto
    switch (type.toString().toLowerCase()) {
      case "plain":
        map.grid[y][x] = new PlainTile(x, y);
        break;
      case "tree":
        map.grid[y][x] = new TreeTile(x, y);
        break;
      case "water":
        map.grid[y][x] = new WaterTile(x, y);
        break;
      default:
        map.grid[y][x] = new PlainTile(x, y);
    }})
  return map;
}

/**
 * Fonction permettant de convertir un MapModel en MapCreateDTO pour envoyer des données au backend afin de créer une map
 */
export function mapModelToCreateDto(model: MapModel): MapCreateDTO {
  const tiles = model.grid.flat().map(tile => ({
    x: tile.getX(),
    y: tile.getY(),
    type: tile.getType(),
    img: tile.getImage()
  }));
  const name = model.getName();

  return {
    name,
    tiles
  };
}

