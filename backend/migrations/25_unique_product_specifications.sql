CREATE UNIQUE INDEX idx_product_specifications_unique_name
ON product_specifications (
    product_id,
    LOWER(TRIM(specification_name))
);
npm run migrate for the running the migratin file
npm run dev for the runnign the project
