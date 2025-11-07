package game.service;

import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;

import org.springframework.stereotype.Service;

import game.dto.MapCreateDTO;
import game.dto.MapDTO;
import game.dto.MapNameDTO;
import game.entity.MapEntity;
import game.mapper.MapMapper;
import game.repository.MapRepository;

@Service
public class MapService {

    private final MapRepository repo;
    private final MapMapper mapper;

    public MapService(MapRepository repo, MapMapper mapper) {
        this.repo = repo;
        this.mapper = mapper;
    }

    public MapDTO createMap(MapCreateDTO newMap) {
        MapEntity saved = repo.save(mapper.toEntity(newMap));
        return mapper.toDTO(saved);
    }

    public List<MapNameDTO> getListMap() {
        List<MapNameDTO> out = new ArrayList<>();
        repo.findAll().forEach(e -> out.add(mapper.toNameDTO(e)));
        return out;
    }

    public MapDTO getMap(Long id) {
        MapEntity e = repo.findById(id).orElseThrow(() -> new NoSuchElementException("ID Not Found"));
        return mapper.toDTO(e);
    }

    public void deleteMap(Long id) {
        if (!repo.existsById(id)) throw new NoSuchElementException("ID Not Found");
        repo.deleteById(id);
    }

}
