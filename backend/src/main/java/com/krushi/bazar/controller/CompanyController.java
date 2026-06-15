package com.krushi.bazar.controller;

import com.krushi.bazar.model.Company;
import com.krushi.bazar.repository.CompanyRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/companies")
@CrossOrigin(origins = "*")
public class CompanyController {

    @Autowired private CompanyRepository repo;

    @GetMapping
    public ResponseEntity<List<Company>> all() {
        return ResponseEntity.ok(repo.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Company> one(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public ResponseEntity<List<Company>> search(@RequestParam String name) {
        return ResponseEntity.ok(repo.findByCompanyNameContainingIgnoreCase(name));
    }

    @PostMapping
    public ResponseEntity<?> create(@Valid @RequestBody Company c) {
        if (repo.existsByCompanyNameIgnoreCase(c.getCompanyName())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "A company with this name already exists"));
        }
        if (c.getCompanyCode() == null || c.getCompanyCode().isEmpty()) {
            c.setCompanyCode("C" + String.format("%04d", repo.count() + 1));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(c));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @Valid @RequestBody Company c) {
        return repo.findById(id).map(existing -> {
            if (repo.existsByCompanyNameIgnoreCaseAndIdNot(c.getCompanyName(), id)) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body((Object) Map.of("error", "Another company already uses this name"));
            }
            c.setId(id);
            c.setCompanyCode(existing.getCompanyCode());
            c.setCreatedAt(existing.getCreatedAt());
            return ResponseEntity.ok((Object) repo.save(c));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
