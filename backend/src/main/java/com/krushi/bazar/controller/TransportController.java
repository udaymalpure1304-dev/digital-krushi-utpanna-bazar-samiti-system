package com.krushi.bazar.controller;

import com.krushi.bazar.model.Transport;
import com.krushi.bazar.repository.TransportRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/transports")
@CrossOrigin(origins = "*")
public class TransportController {

    @Autowired private TransportRepository repo;

    @GetMapping
    public ResponseEntity<List<Transport>> all() {
        return ResponseEntity.ok(repo.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Transport> one(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/vehicle/{vehicleNumber}")
    public ResponseEntity<Transport> byVehicle(@PathVariable String vehicleNumber) {
        return repo.findByVehicleNumber(vehicleNumber.toUpperCase())
                .map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public ResponseEntity<List<Transport>> search(@RequestParam String query) {
        Set<Transport> set = new LinkedHashSet<>();
        set.addAll(repo.findByOwnerNameContainingIgnoreCase(query));
        set.addAll(repo.findByVehicleNumberContainingIgnoreCase(query));
        return ResponseEntity.ok(new ArrayList<>(set));
    }

    @PostMapping
    public ResponseEntity<?> create(@Valid @RequestBody Transport t) {
        if (t.getVehicleNumber() != null) t.setVehicleNumber(t.getVehicleNumber().toUpperCase().trim());
        if (repo.existsByVehicleNumber(t.getVehicleNumber())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "A transport with vehicle number " + t.getVehicleNumber() + " already exists"));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(t));
    }

    /** Add-or-update by vehicle number — used by the Sale form's auto-fetch flow. */
    @PostMapping("/upsert")
    public ResponseEntity<?> upsert(@Valid @RequestBody Transport t) {
        if (t.getVehicleNumber() != null) t.setVehicleNumber(t.getVehicleNumber().toUpperCase().trim());
        Optional<Transport> existing = repo.findByVehicleNumber(t.getVehicleNumber());
        if (existing.isPresent()) {
            Transport ex = existing.get();
            t.setId(ex.getId());
            t.setCreatedAt(ex.getCreatedAt());
        }
        return ResponseEntity.ok(repo.save(t));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @Valid @RequestBody Transport t) {
        return repo.findById(id).map(existing -> {
            if (t.getVehicleNumber() != null) t.setVehicleNumber(t.getVehicleNumber().toUpperCase().trim());
            if (repo.existsByVehicleNumberAndIdNot(t.getVehicleNumber(), id)) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body((Object) Map.of("error", "Another transport already uses this vehicle number"));
            }
            t.setId(id);
            t.setCreatedAt(existing.getCreatedAt());
            return ResponseEntity.ok((Object) repo.save(t));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
