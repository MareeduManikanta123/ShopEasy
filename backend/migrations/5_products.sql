CREATE TABLE products (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    seller_id BIGINT NOT NULL,

    category_id BIGINT NOT NULL,

    name VARCHAR(255) NOT NULL,

    slug VARCHAR(280) NOT NULL UNIQUE,

    description TEXT,

    brand VARCHAR(150),

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT products_seller_fk
        FOREIGN KEY (seller_id)
        REFERENCES sellers(id)
        ON DELETE RESTRICT,

    CONSTRAINT products_category_fk
        FOREIGN KEY (category_id)
        REFERENCES categories(id)
        ON DELETE RESTRICT
);

CREATE INDEX idx_products_seller_id
ON products(seller_id);

CREATE INDEX idx_products_category_id
ON products(category_id);