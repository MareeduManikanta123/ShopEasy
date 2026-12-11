import AppError from "../utils/AppError.js";
import pool from "../config/database.js";

import {
    createApplication,
    findApplicationByUserId,
    findApplicationBySlug,
    findPendingApplications,
} from "../repositories/sellerApplication.repository.js";


const applyAsSeller = async ({
    userId,
    storeName,
    storeSlug,
}) => {
    // Check existing application
    const existingApplication = await findApplicationByUserId(userId);

    if (existingApplication) {
        if (existingApplication.status === "PENDING") {
            throw new AppError(
                "You already have a pending seller application",
                409,
                "SELLER_APPLICATION_PENDING"
            );
        }

        if (existingApplication.status === "APPROVED") {
            throw new AppError(
                "You are already an approved seller",
                409,
                "SELLER_ALREADY_APPROVED"
            );
        }
    }

    // Check store slug
    const existingSlug = await findApplicationBySlug(storeSlug);

    if (existingSlug) {
        throw new AppError(
            "Store slug already exists",
            409,
            "STORE_SLUG_EXISTS"
        );
    }

    return createApplication({
        userId,
        storeName,
        storeSlug,
    });
};


const getPendingApplications = async () => {
    return findPendingApplications();
};


const approveSellerApplication = async ({
    applicationId,
    adminUserId,
}) => {
    const client = await pool.connect();

    try {
        // Start transaction
        await client.query("BEGIN");

        // Lock application row
        const applicationResult = await client.query(
            `
            SELECT
                id,
                user_id,
                store_name,
                store_slug,
                status
            FROM seller_applications
            WHERE id = $1
            FOR UPDATE
            `,
            [applicationId]
        );

        const application = applicationResult.rows[0];

        // Application doesn't exist
        if (!application) {
            throw new AppError(
                "Seller application not found",
                404,
                "SELLER_APPLICATION_NOT_FOUND"
            );
        }

        // Application already reviewed
        if (application.status !== "PENDING") {
            throw new AppError(
                "Seller application has already been reviewed",
                409,
                "APPLICATION_ALREADY_REVIEWED"
            );
        }

        // Change user role to SELLER
        const userResult = await client.query(
            `
            UPDATE users
            SET
                role = 'SELLER',
                updated_at = NOW()
            WHERE id = $1
            RETURNING id, role
            `,
            [application.user_id]
        );

        if (userResult.rows.length === 0) {
            throw new AppError(
                "User not found",
                404,
                "USER_NOT_FOUND"
            );
        }

        // Create seller profile
        await client.query(
            `
            INSERT INTO sellers (
                user_id,
                store_name,
                store_slug
            )
            VALUES ($1, $2, $3)
            `,
            [
                application.user_id,
                application.store_name,
                application.store_slug,
            ]
        );

        // Mark application as approved
        const updatedApplication = await client.query(
            `
            UPDATE seller_applications
            SET
                status = 'APPROVED',
                reviewed_by = $1,
                reviewed_at = NOW(),
                updated_at = NOW()
            WHERE id = $2
            RETURNING
                id,
                user_id,
                store_name,
                store_slug,
                status,
                reviewed_by,
                reviewed_at,
                updated_at
            `,
            [adminUserId, applicationId]
        );

        // Everything succeeded
        await client.query("COMMIT");

        return updatedApplication.rows[0];

    } catch (error) {

        // Something failed → undo everything
        await client.query("ROLLBACK");

        throw error;

    } finally {

        // Always release connection
        client.release();
    }
};


export {
    applyAsSeller,
    getPendingApplications,
    approveSellerApplication,
};