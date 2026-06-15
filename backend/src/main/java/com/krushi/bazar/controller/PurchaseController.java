package com.krushi.bazar.controller;

import com.krushi.bazar.model.*;
import com.krushi.bazar.repository.*;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/purchases")
@CrossOrigin(origins = "*")
public class PurchaseController {

    @Autowired private PurchaseRepository repo;
    @Autowired private FarmerRepository farmerRepo;

    @GetMapping
    public ResponseEntity<List<Purchase>> all() {
        return ResponseEntity.ok(repo.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Purchase> one(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<List<Purchase>> byFarmer(@PathVariable Long farmerId) {
        return ResponseEntity.ok(repo.findByFarmerId(farmerId));
    }

    @PostMapping
    public ResponseEntity<?> create(@Valid @RequestBody Purchase p) {
        if (p.getFarmer() == null || p.getFarmer().getId() == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Farmer is required"));
        }
        Optional<Farmer> farmer = farmerRepo.findById(p.getFarmer().getId());
        if (farmer.isEmpty()) return ResponseEntity.badRequest().body(Map.of("error", "Farmer not found"));
        p.setFarmer(farmer.get());
        p.recalcTotal(); // Total = Quantity x Rate, server-side authoritative calc
        return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(p));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @Valid @RequestBody Purchase p) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        if (p.getFarmer() == null || p.getFarmer().getId() == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Farmer is required"));
        }
        Optional<Farmer> farmer = farmerRepo.findById(p.getFarmer().getId());
        if (farmer.isEmpty()) return ResponseEntity.badRequest().body(Map.of("error", "Farmer not found"));
        p.setId(id);
        p.setFarmer(farmer.get());
        p.recalcTotal();
        return ResponseEntity.ok(repo.save(p));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
