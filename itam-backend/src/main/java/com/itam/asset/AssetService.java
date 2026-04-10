package com.itam.asset;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class AssetService {

    private final AssetRepository repository;

    public AssetService(AssetRepository repository) {
        this.repository = repository;
    }

    public List<Asset> findAll() {
        return repository.findAll();
    }

    public Asset getById(UUID id) {
        return repository.findById(id).orElseThrow(() -> new NotFoundException("Asset not found: " + id));
    }

    @Transactional
    public Asset create(Asset asset) {
        asset.setId(null);
        return repository.save(asset);
    }

    @Transactional
    public Asset update(UUID id, Asset patch) {
        Asset existing = getById(id);
        if (patch.getName() != null) {
            existing.setName(patch.getName());
        }
        if (patch.getAssetType() != null) {
            existing.setAssetType(patch.getAssetType());
        }
        if (patch.getSerialNumber() != null) {
            existing.setSerialNumber(patch.getSerialNumber());
        }
        if (patch.getStatus() != null) {
            existing.setStatus(patch.getStatus());
        }
        if (patch.getAssignedTo() != null) {
            existing.setAssignedTo(patch.getAssignedTo());
        }
        return repository.save(existing);
    }

    @Transactional
    public void delete(UUID id) {
        if (!repository.existsById(id)) {
            throw new NotFoundException("Asset not found: " + id);
        }
        repository.deleteById(id);
    }
}
