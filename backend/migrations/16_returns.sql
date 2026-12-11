CREATE TABLE returns (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    order_id BIGINT NOT NULL,

    order_item_id BIGINT NOT NULL,

    user_id BIGINT NOT NULL,

    reason VARCHAR(255) NOT NULL,

    status VARCHAR(30) NOT NULL DEFAULT 'REQUESTED',

    quantity INTEGER NOT NULL,

    requested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    approved_at TIMESTAMPTZ,

    completed_at TIMESTAMPTZ,

    CONSTRAINT returns_order_fk
        FOREIGN KEY (order_id)
        REFERENCES orders(id)
        ON DELETE RESTRICT,

    CONSTRAINT returns_order_item_fk
        FOREIGN KEY (order_item_id)
        REFERENCES order_items(id)
        ON DELETE RESTRICT,

    CONSTRAINT returns_user_fk
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT returns_status_check
        CHECK (
            status IN (
                'REQUESTED',
                'APPROVED',
                'REJECTED',
                'PICKUP_SCHEDULED',
                'RECEIVED',
                'COMPLETED',
                'CANCELLED'
            )
        ),

    CONSTRAINT returns_quantity_check
        CHECK (quantity > 0)
);

CREATE INDEX idx_returns_order_id
ON returns(order_id);

CREATE INDEX idx_returns_order_item_id
ON returns(order_item_id);

CREATE INDEX idx_returns_user_id
ON returns(user_id);

CREATE INDEX idx_returns_status
ON returns(status);