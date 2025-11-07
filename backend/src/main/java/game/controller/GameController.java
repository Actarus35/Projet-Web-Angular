package game.controller;

import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import javax.validation.Valid;

import game.service.MapService;
import game.dto.*;

@RestController
@RequestMapping("api/game")
@CrossOrigin
public class GameController {

    private final MapService map;

    public GameController(final MapService map) {
        this.map = map;
    }

    @PostMapping(path = "/map", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<MapDTO> create(@Valid @RequestBody MapCreateDTO body) {
        return ResponseEntity.status(HttpStatus.CREATED).body(map.createMap(body));
    }

    @GetMapping(path = "/map")
    public List<MapNameDTO> getListName() {
        return map.getListMap();
    }

    @GetMapping(path = "/map/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public MapDTO get(@PathVariable Long id) {
        return map.getMap(id);
    }

    @DeleteMapping(path = "/map/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        map.deleteMap(id);
        return ResponseEntity.ok().build();
    }
}
