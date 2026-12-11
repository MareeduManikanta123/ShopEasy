CREATE TABLE product_specifications (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    product_id BIGINT NOT NULL,

    specification_name VARCHAR(150) NOT NULL,

    specification_value TEXT NOT NULL,

    display_order INTEGER NOT NULL DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT product_specifications_product_fk
        FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE CASCADE,

    CONSTRAINT product_specifications_display_order_check
        CHECK (display_order >= 0)
);

CREATE INDEX idx_product_specifications_product_id
    ON product_specifications(product_id);

CREATE INDEX idx_product_specifications_display_order
    ON product_specifications(product_id, display_order);