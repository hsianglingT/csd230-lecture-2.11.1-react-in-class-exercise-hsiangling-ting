package csd230.repositories;

import csd230.entities.AudioBookEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AudioBookRepository extends JpaRepository<AudioBookEntity, Long> {
}
