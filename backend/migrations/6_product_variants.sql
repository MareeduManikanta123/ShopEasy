CREATE TABLE product_variants (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    product_id BIGINT NOT NULL,

    sku VARCHAR(100) NOT NULL UNIQUE,

    price NUMERIC(12,2) NOT NULL,

    compare_at_price NUMERIC(12,2),

    attributes JSONB NOT NULL DEFAULT '{}'::jsonb,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT product_variants_product_fk
        FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE CASCADE,

    CONSTRAINT product_variants_price_check
        CHECK (price >= 0),

    CONSTRAINT product_variants_compare_price_check
        CHECK (
            compare_at_price IS NULL
            OR compare_at_price >= price
        )
);

CREATE INDEX idx_product_variants_product_id
ON product_variants(product_id);