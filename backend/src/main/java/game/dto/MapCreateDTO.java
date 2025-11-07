package game.dto;

import java.util.List;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

public record MapCreateDTO(
    @NotBlank String name,
    @NotNull List<TileDTO> tiles) {}
