CREATE TABLE inventory (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    product_variant_id BIGINT NOT NULL UNIQUE,

    quantity INTEGER NOT NULL DEFAULT 0,

    reserved_quantity INTEGER NOT NULL DEFAULT 0,

    low_stock_threshold INTEGER NOT NULL DEFAULT 5,

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT inventory_variant_fk
        FOREIGN KEY (product_variant_id)
        REFERENCES product_variants(id)
        ON DELETE CASCADE,

    CONSTRAINT inventory_quantity_check
        CHECK (quantity >= 0),

    CONSTRAINT inventory_reserved_quantity_check
        CHECK (reserved_quantity >= 0),

    CONSTRAINT inventory_reserved_not_exceed_quantity
        CHECK (reserved_quantity <= quantity),

    CONSTRAINT inventory_threshold_check
        CHECK (low_stock_threshold >= 0)
);