package com.krushi.bazar.controller;

import com.krushi.bazar.model.Labour;
import com.krushi.bazar.repository.LabourRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/labour")
@CrossOrigin(origins = "*")
public class LabourController {

    @Autowired private LabourRepository repo;

    @GetMapping
    public ResponseEntity<List<Labour>> all() {
        return ResponseEntity.ok(repo.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Labour> one(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Labour> create(@Valid @RequestBody Labour l) {
        l.recalc();
        return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(l));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Labour> update(@PathVariable Long id, @Valid @RequestBody Labour l) {
        return repo.findById(id).map(existing -> {
            l.setId(id);
            l.setCreatedAt(existing.getCreatedAt());
            l.recalc();
            return ResponseEntity.ok(repo.save(l));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
