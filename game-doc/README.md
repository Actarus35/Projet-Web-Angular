# Documentation du jeu

## Frontend

```mermaid
classDiagram 

%% ========================
%%        Classes
%% ========================

class Tile {
  <<abstract>>
  - int x
  - int y
  - string type
  - string img 
}

class AnimalTile

class BiomeTile

class ToolBox {
  - int[] stock
  + updateStock(AnimalTile a)
}

class ScoreService {
  - int points
  - int goal
  - int turn
  + updateTotal()
  + updateTurn()
  + updateGoal()
}

class GameService

class RestService

class Player {
    - int id
    - String playerName
    + setPlayerName(String name)
}

class Map {
  - String mapName
  + generateMap()
  + playMap()
}

class History{
    <<Interacto>>
}

%% ========================
%%        Relations
%% ========================

Tile <|-- AnimalTile
Tile <|-- BiomeTile

AnimalTile <|-- BearTile
AnimalTile <|-- FoxTile
AnimalTile <|-- FishType

BiomeTile <|-- PlainTile
BiomeTile <|-- TreeTile
BiomeTile <|-- WaterTile

ToolBox "1" <-- "0..*" AnimalTile

Map "1" *-- "64" Tile : map
Map "1" *-- "0..5" ScoreService : topFive
GameService "1" *-- "1" Player : player
GameService "1" *-- "1" ToolBox : toolbox
GameService "1" *-- "1" Map : map
GameService "1" *-- "1" ScoreService : score
GameService "1" *-- "1" RestService : restService
GameService "1" *-- "1" History : history
```

## Backend

```mermaid
classDiagram 

%% ========================
%%        Classes
%% ========================

class GameApplication

class RestController

class MapModel {
    - int id
    - String mapName
}

class MapDTO

class MapService

class MapRepository {<<interface>>}

%% ========================
%%        Relations
%% ========================
GameApplication "1" -- "1" RestController
RestController -- MapModel
RestController "1" *-- "1" MapService : service
MapService "1" *-- "1" MapRepository : repository
MapService --  MapModel
MapRepository "1" -- "*" MapModel
MapRepository --|> CrudRepository~MapDTO, Int~
```

## API

### Swagger

```yaml
openapi: 3.1.0
info:
  title: Routes du projet web
  description: |-
    Ce projet de Web a pour but de nous faire maîtriser les bases du développement d'une application web en créant un jeu du taquin
  version: 1.0.12
  
servers:
  - url: "http://localhost:4444/api/game"
    
tags:
  - name: Map
    description: Gestion des maps
      
paths:
  /map:
    post:
      tags:
        - Map
      summary: Création d'une map
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/MapCreate"
      responses:
        '201':
          description: Map created successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Map'
        '400':
          description: Invalid Input
    get:
      tags:
        - Map
      summary: Récupère la liste de map existantes
      responses:
        '200':
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ListMapName'
  /map/{id}:
    get:
      tags:
        - Map
      summary: Récupère la map souhaitée
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: integer
            format: int64
      responses:
        '200':
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Map'
        '404':
          description: ID Not Found
    delete:
      tags:
        - Map
      summary: Supprime une map
      operationId: deleteMap
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: integer
            format: int64
      responses:
        '200':
          description: OK
        '404':
          description: ID Not Found


components:
  schemas:
    MapCreate:
      type: object
      required:
        - name
        - tiles
      properties:
        name:
          type: string
          examples: ["SuperMap", "MeilleureMap"]
        tiles:
          type: array
          items:
            $ref: '#/components/schemas/Tile'
          minItems: 64
          maxItems: 64
    MapName:
      type: object
      required:
        - id
        - name
      properties:
        id:
          type: integer
          format: int64
          examples: [10, 1]
        name:
          type: string
          examples: ["SuperMap", "MeilleureMap"]
    Map:
      type: object
      allOf:
        - $ref: '#/components/schemas/MapName'
        - $ref: '#/components/schemas/MapCreate'
    Tile:
      type: object
      properties:
        x:
          type: integer
          format: int64
          minimum: 0
          maximum: 7
        y:
          type: integer
          format: int64
          minimum: 0
          maximum: 7
        type:
          type: string
          examples: ["plain", "tree", "water", "bear", "fox", "fish"]
        img:
          type: string
          examples: ["/plain.svg", "/tree.svg", "/water.svg", "/bear.svg", "/fox.svg", "/fish.svg"]
    ListMapName:
      type: array
      items:
        $ref: '#/components/schemas/MapName'
```

### Diagrammes de séquence

#### POST /map

```mermaid
sequenceDiagram
    Front->>RestController: POST /map (MapCreateDTO)
    RestController->>MapService: createMap(MapCreateDTO)
    MapService->>MapRepository: save(MapModel)
    alt MapModel != null
        MapRepository-->> MapService: MapModel (avec id)
        MapService-->>RestController: MapModel
        RestController-->>Front: MapDTO (JSON)
    else MapModel == null
        MapRepository-->>MapService: IllegalArgumentException
        MapService-->>RestController: IllegalArgumentException
        RestController-->>Front: HTTP 400 (Invalid Input)
    end
```

#### GET /map

```mermaid
sequenceDiagram
    Front->>RestController: GET /map
    RestController->>MapService: getListMap()
    MapService->>MapRepository: findAll()
    MapRepository-->> MapService: List<MapModel>
    MapService-->>RestController: List<MapModel>
    RestController-->>Front: List<MapNameDTO> (JSON)
```

#### GET /map/{id}

```mermaid
sequenceDiagram
    Front->>RestController: GET /map/{id}
    RestController->>MapService: getMap(id)
        MapService->>MapRepository: findById(id)
    alt existById
        MapRepository-->> MapService:MapModel
        MapService-->>RestController: MapModel
        RestController-->>Front: MapDTO (JSON)
    else !existById
        MapRepository-->>MapService: Optional Empty()
        MapService-->>RestController: NotFoundException
        RestController-->>Front: HTTP 404 (ID Not Found)
    end
```

#### DELETE /map/{id}

```mermaid
sequenceDiagram
    Front->>RestController: DELETE /map/{id}
    RestController->>MapService: deleteMap(id)
        MapService->>MapRepository: findById(id)
    alt existById
        MapRepository-->> MapService:MapModel
        MapService->>MapRepository: deleteById(id)
        MapService-->>RestController: MapDeletedSuccessfully
        RestController-->>Front: HTTP 200 (Success)
    else !existById
        MapRepository-->>MapService: Optional Empty()
        MapService-->>RestController: NotFoundException
        RestController-->>Front: HTTP 404 (ID Not Found)
    end
```
