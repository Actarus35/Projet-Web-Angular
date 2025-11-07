package game.mapper;

import org.springframework.stereotype.Component;

import game.dto.*;
import game.entity.*;


@Component
public class MapMapper {

    public MapEntity toEntity(MapCreateDTO dto) {
        MapEntity e = new MapEntity();
        e.setName(dto.name());
        e.setTiles(dto.tiles().stream().map(this::toEmbeddable).toList());
        return e;
    }

    public MapDTO toDTO(MapEntity e) {
        return new MapDTO(e.getId(), e.getName(), e.getTiles().stream().map(this::toTileDTO).toList());
    }

    public MapNameDTO toNameDTO(MapEntity e) {
        return new MapNameDTO(e.getId(), e.getName());
    }

    private TileEmbeddable toEmbeddable(TileDTO t) {
        TileEmbeddable emb = new TileEmbeddable();
        emb.setX(t.x());
        emb.setY(t.y());
        emb.setType(t.type());
        emb.setImg(t.img());
        return emb;
    }

    private TileDTO toTileDTO(TileEmbeddable emb) {
        return new TileDTO(emb.getX(), emb.getY(), emb.getType(), emb.getImg());
    }
}
