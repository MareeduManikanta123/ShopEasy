CREATE TABLE payments (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    order_id BIGINT NOT NULL UNIQUE,

    payment_method VARCHAR(30) NOT NULL,

    payment_status VARCHAR(30) NOT NULL DEFAULT 'PENDING',

    transaction_id VARCHAR(255) UNIQUE,

    amount NUMERIC(12,2) NOT NULL,

    currency VARCHAR(10) NOT NULL DEFAULT 'INR',

    paid_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT payments_order_fk
        FOREIGN KEY (order_id)
        REFERENCES orders(id)
        ON DELETE RESTRICT,

    CONSTRAINT payments_method_check
        CHECK (
            payment_method IN (
                'COD',
                'UPI',
                'CARD',
                'NET_BANKING',
                'WALLET'
            )
        ),

    CONSTRAINT payments_status_check
        CHECK (
            payment_status IN (
                'PENDING',
                'AUTHORIZED',
                'PAID',
                'FAILED',
                'CANCELLED',
                'REFUNDED'
            )
        ),

    CONSTRAINT payments_amount_check
        CHECK (amount >= 0)
);

CREATE INDEX idx_payments_status
ON payments(payment_status);

CREATE INDEX idx_payments_transaction_id
ON payments(transaction_id);