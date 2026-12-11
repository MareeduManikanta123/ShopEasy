CREATE TABLE coupons (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    code VARCHAR(50) NOT NULL UNIQUE,

    description TEXT,

    discount_type VARCHAR(20) NOT NULL,

    discount_value NUMERIC(12,2) NOT NULL,

    minimum_order_amount NUMERIC(12,2) NOT NULL DEFAULT 0,

    maximum_discount_amount NUMERIC(12,2),

    usage_limit INTEGER,

    used_count INTEGER NOT NULL DEFAULT 0,

    starts_at TIMESTAMPTZ NOT NULL,

    expires_at TIMESTAMPTZ NOT NULL,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT coupons_discount_type_check
        CHECK (discount_type IN ('PERCENTAGE', 'FIXED')),

    CONSTRAINT coupons_discount_value_check
        CHECK (discount_value > 0),

    CONSTRAINT coupons_minimum_order_check
        CHECK (minimum_order_amount >= 0),

    CONSTRAINT coupons_max_discount_check
        CHECK (
            maximum_discount_amount IS NULL
            OR maximum_discount_amount > 0
        ),

    CONSTRAINT coupons_usage_limit_check
        CHECK (
            usage_limit IS NULL
            OR usage_limit > 0
        ),

    CONSTRAINT coupons_used_count_check
        CHECK (used_count >= 0),

    CONSTRAINT coupons_dates_check
        CHECK (expires_at > starts_at)
);

CREATE INDEX idx_coupons_code
ON coupons(code);

CREATE INDEX idx_coupons_active_dates
ON coupons(is_active, starts_at, expires_at);