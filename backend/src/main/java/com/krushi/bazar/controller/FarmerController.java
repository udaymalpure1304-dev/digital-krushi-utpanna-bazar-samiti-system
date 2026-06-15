package com.krushi.bazar.controller;

import com.krushi.bazar.model.Farmer;
import com.krushi.bazar.repository.FarmerRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/farmers")
@CrossOrigin(origins = "*")
public class FarmerController {

    @Autowired private FarmerRepository repo;

    @GetMapping
    public ResponseEntity<List<Farmer>> all() {
        return ResponseEntity.ok(repo.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Farmer> one(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public ResponseEntity<List<Farmer>> search(@RequestParam String name) {
        return ResponseEntity.ok(repo.findByFullNameContainingIgnoreCase(name));
    }

    @PostMapping
    public ResponseEntity<?> create(@Valid @RequestBody Farmer f) {
        if (f.getMobileNumber() != null && !f.getMobileNumber().isBlank()
                && repo.existsByMobileNumber(f.getMobileNumber())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "A farmer with this mobile number already exists"));
        }
        if (f.getFarmerCode() == null || f.getFarmerCode().isEmpty()) {
            f.setFarmerCode("F" + String.format("%04d", repo.count() + 1));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(f));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @Valid @RequestBody Farmer f) {
        return repo.findById(id).map(existing -> {
            if (f.getMobileNumber() != null && !f.getMobileNumber().isBlank()
                    && repo.existsByMobileNumberAndIdNot(f.getMobileNumber(), id)) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body((Object) Map.of("error", "Another farmer already uses this mobile number"));
            }
            f.setId(id);
            f.setFarmerCode(existing.getFarmerCode());
            f.setCreatedAt(existing.getCreatedAt());
            return ResponseEntity.ok((Object) repo.save(f));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
