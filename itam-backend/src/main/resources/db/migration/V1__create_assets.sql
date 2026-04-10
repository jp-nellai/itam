CREATE TABLE assets (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    asset_type VARCHAR(128) NOT NULL,
    serial_number VARCHAR(128),
    status VARCHAR(32) NOT NULL,
    assigned_to VARCHAR(255),
    created_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX idx_assets_status ON assets (status);
CREATE INDEX idx_assets_asset_type ON assets (asset_type);
