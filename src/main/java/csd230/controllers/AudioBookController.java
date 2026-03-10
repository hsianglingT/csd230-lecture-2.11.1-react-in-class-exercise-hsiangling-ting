package csd230.controllers;

import csd230.entities.AudioBookEntity;
import csd230.repositories.AudioBookRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/audiobooks")
@CrossOrigin(origins = "http://localhost:5173")
public class AudioBookController {

    private final AudioBookRepository audioBookRepository;

    public AudioBookController(AudioBookRepository audioBookRepository) {
        this.audioBookRepository = audioBookRepository;
    }

    // GET all audiobooks
    @GetMapping
    public List<AudioBookEntity> getAllAudioBooks() {
        return audioBookRepository.findAll();
    }

    // GET single audiobook
    @GetMapping("/{id}")
    public ResponseEntity<AudioBookEntity> getAudioBookById(@PathVariable Long id) {
        return audioBookRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST create audiobook
    @PostMapping
    public AudioBookEntity createAudioBook(@RequestBody AudioBookEntity audioBook) {
        return audioBookRepository.save(audioBook);
    }

    // PUT update audiobook
    @PutMapping("/{id}")
    public ResponseEntity<AudioBookEntity> updateAudioBook(@PathVariable Long id, @RequestBody AudioBookEntity audioBookDetails) {
        return audioBookRepository.findById(id).map(audioBook -> {
            audioBook.setTitle(audioBookDetails.getTitle());
            audioBook.setAuthor(audioBookDetails.getAuthor());
            audioBook.setPrice(audioBookDetails.getPrice());
            audioBook.setDownloadUrl(audioBookDetails.getDownloadUrl());
            audioBook.setNarrator(audioBookDetails.getNarrator());
            return ResponseEntity.ok(audioBookRepository.save(audioBook));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE audiobook
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAudioBook(@PathVariable Long id) {
        if (audioBookRepository.existsById(id)) {
            audioBookRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}