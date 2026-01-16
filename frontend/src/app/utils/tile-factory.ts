import { Tile } from '../models/tile';
import { BearTile, FoxTile, FishTile } from '../models/animal-tile';
import { PlainTile, TreeTile, WaterTile } from '../models/biome-tile';

/**
 * Factory permettant de créer une instance d'une Tile en fonction de son type et de ses coordonnées
 */
export class TileFactory {

  static fromType(type: string, x: number, y: number): Tile {
    switch (type) {
      case 'bear': return new BearTile(x, y);
      case 'fox': return new FoxTile(x, y);
      case 'fish': return new FishTile(x, y);
      case 'plain': return new PlainTile(x, y);
      case 'tree': return new TreeTile(x, y);
      case 'water': return new WaterTile(x, y);
      default:
        throw new Error(`Invalid tile type: ${type}`);
    }
  }
}
