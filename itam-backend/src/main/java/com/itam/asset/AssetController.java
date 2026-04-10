package com.itam.asset;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/assets")
public class AssetController {

    private final AssetService service;
    private final Counter mutationsCounter;

    public AssetController(AssetService service, MeterRegistry registry) {
        this.service = service;
        this.mutationsCounter = Counter.builder("itam.asset.mutations")
                .description("Asset create/update/delete operations")
                .register(registry);
    }

    @CrossOrigin(origins = "http://localhost:3000")
    @GetMapping
    public List<Asset> list() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Asset get(@PathVariable UUID id) {
        return service.getById(id);
    }

    @PostMapping
    public ResponseEntity<Asset> create(@Valid @RequestBody Asset body) {
        mutationsCounter.increment();
        Asset saved = service.create(body);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public Asset update(@PathVariable UUID id, @RequestBody Asset body) {
        mutationsCounter.increment();
        return service.update(id, body);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        mutationsCounter.increment();
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
