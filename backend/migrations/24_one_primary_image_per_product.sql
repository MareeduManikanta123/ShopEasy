-- Step 1: Rank primary images for each product.
WITH ranked_images AS (
    SELECT
        id,
        ROW_NUMBER() OVER (
            PARTITION BY product_id
            ORDER BY created_at ASC, id ASC
        ) AS image_rank
    FROM product_images
    WHERE is_primary = TRUE
)

-- Step 2: Keep the earliest primary image only.
UPDATE product_images AS pi
SET is_primary = FALSE
FROM ranked_images AS ri
WHERE pi.id = ri.id
  AND ri.image_rank > 1;

-- Step 3: Prevent multiple primary images per product.
CREATE UNIQUE INDEX idx_product_images_one_primary
ON product_images (product_id)
WHERE is_primary = TRUE;