package game.repository;

import org.springframework.stereotype.Repository;

import game.entity.MapEntity;

import org.springframework.data.repository.CrudRepository;

@Repository
public interface MapRepository extends CrudRepository<MapEntity, Long> {
}
