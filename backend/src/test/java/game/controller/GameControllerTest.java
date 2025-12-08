package game.controller;

import game.dto.MapCreateDTO;
import game.dto.MapDTO;
import game.dto.MapNameDTO;
import game.dto.TileDTO;
import game.service.MapService;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.doNothing;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(GameController.class)
class GameControllerTest {

    @Autowired
    private MockMvc mvc;

    @MockBean
    private MapService map;

    // --------------------------
    //        GET /map
    // --------------------------
    @Test
    void getListName() throws Exception {
        when(map.getListMap()).thenReturn(List.of(
            new MapNameDTO(1L, "First Map"),
            new MapNameDTO(2L, "Second Map")
        ));

        mvc.perform(get("/api/game/map"))
            .andExpect(status().isOk())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
            .andExpect(jsonPath("$[0].id").value(1))
            .andExpect(jsonPath("$[0].name").value("First Map"))
            .andExpect(jsonPath("$[1].id").value(2))
            .andExpect(jsonPath("$[1].name").value("Second Map"));
    }

    // --------------------------
    //     POST /map
    // --------------------------
    @Test
    void createMap() throws Exception {
        List<TileDTO> tiles = List.of(
            new TileDTO(0, 0, "plain", "/plain.svg"),
            new TileDTO(0, 1, "water", "/water.svg")
        );

        MapDTO created = new MapDTO(1L, "My Map", tiles);

        when(map.createMap(any(MapCreateDTO.class))).thenReturn(created);

        String json = """
        {
            "name": "My Map",
            "tiles": [
                {"x":0,"y":0,"type":"plain","img":"/plain.svg"},
                {"x":0,"y":1,"type":"water","img":"/water.svg"}
            ]
        }
        """;

        mvc.perform(post("/api/game/map")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").value(1))
            .andExpect(jsonPath("$.name").value("My Map"))
            .andExpect(jsonPath("$.tiles[0].x").value(0))
            .andExpect(jsonPath("$.tiles[0].y").value(0))
            .andExpect(jsonPath("$.tiles[0].type").value("plain"))
            .andExpect(jsonPath("$.tiles[0].img").value("/plain.svg"))
            .andExpect(jsonPath("$.tiles[1].x").value(0))
            .andExpect(jsonPath("$.tiles[1].y").value(1))
            .andExpect(jsonPath("$.tiles[1].type").value("water"))
            .andExpect(jsonPath("$.tiles[1].img").value("/water.svg"));
    }

    // --------------------------
    //     GET /map/{id}
    // --------------------------
    @Test
    void getMapById() throws Exception {
        List<TileDTO> tiles = List.of(
            new TileDTO(1, 0, "tree", "/tree.svg")
        );

        MapDTO dto = new MapDTO(5L, "TestMap", tiles);

        when(map.getMap(5L)).thenReturn(dto);

        mvc.perform(get("/api/game/map/5"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(5))
            .andExpect(jsonPath("$.name").value("TestMap"))
            .andExpect(jsonPath("$.tiles[0].x").value(1))
            .andExpect(jsonPath("$.tiles[0].y").value(0))
            .andExpect(jsonPath("$.tiles[0].type").value("tree"))
            .andExpect(jsonPath("$.tiles[0].img").value("/tree.svg"));
    }

    // --------------------------
    //     DELETE /map/{id}
    // --------------------------
    @Test
    void deleteMap() throws Exception {
        doNothing().when(map).deleteMap(7L);

        mvc.perform(delete("/api/game/map/7"))
            .andExpect(status().isOk());
    }
}
