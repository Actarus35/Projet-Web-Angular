package game.dto;

import java.util.List;

public record MapDTO(Long id, String name, List<TileDTO> tiles) {}
