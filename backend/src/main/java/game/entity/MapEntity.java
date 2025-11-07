package game.entity;

import java.util.List;
import java.util.ArrayList;

import javax.persistence.*;

@Table(name = "map_entity")
@Entity
public class MapEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @Column(nullable = false)
    private String name;

    @ElementCollection
    @CollectionTable(name = "map_tiles", joinColumns = @JoinColumn(name = "map_id"))
    private List<TileEmbeddable> tiles = new ArrayList<>();

    public Long getId() {
        return this.id;
    }

    public String getName() {
        return this.name;
    }

    public List<TileEmbeddable> getTiles() {
        return this.tiles;
    }

    public void setTiles(List<TileEmbeddable> tiles) {
        this.tiles = tiles;
    }

    public void setName(String name) {
        this.name = name;
    }
}
