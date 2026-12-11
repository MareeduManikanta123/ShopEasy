CREATE TABLE refunds (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    payment_id BIGINT NOT NULL,

    return_id BIGINT,

    refund_amount NUMERIC(12,2) NOT NULL,

    refund_status VARCHAR(30) NOT NULL DEFAULT 'PENDING',

    refund_transaction_id VARCHAR(255) UNIQUE,

    reason VARCHAR(255),

    processed_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT refunds_payment_fk
        FOREIGN KEY (payment_id)
        REFERENCES payments(id)
        ON DELETE RESTRICT,

    CONSTRAINT refunds_return_fk
        FOREIGN KEY (return_id)
        REFERENCES returns(id)
        ON DELETE RESTRICT,

    CONSTRAINT refunds_status_check
        CHECK (
            refund_status IN (
                'PENDING',
                'PROCESSING',
                'COMPLETED',
                'FAILED',
                'CANCELLED'
            )
        ),

    CONSTRAINT refunds_amount_check
        CHECK (refund_amount > 0)
);

CREATE INDEX idx_refunds_payment_id
ON refunds(payment_id);

CREATE INDEX idx_refunds_return_id
ON refunds(return_id);

CREATE INDEX idx_refunds_status
ON refunds(refund_status);