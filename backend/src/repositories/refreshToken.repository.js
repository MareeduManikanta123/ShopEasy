import pool from "../config/database.js";

const createRefreshToken = async ({
    userId,
    tokenHash,
    expiresAt,
}) => {
    const result = await pool.query(
        `
        INSERT INTO refresh_tokens (
            user_id,
            token_hash,
            expires_at
        )
        VALUES ($1, $2, $3)
        RETURNING id, user_id, expires_at
        `,
        [userId, tokenHash, expiresAt]
    );

    return result.rows[0];
};

const findRefreshToken = async (tokenHash) => {
    const result = await pool.query(
        `
        SELECT
            id,
            user_id,
            token_hash,
            expires_at,
            revoked_at
        FROM refresh_tokens
        WHERE token_hash = $1
        `,
        [tokenHash]
    );

    return result.rows[0] || null;
};

const revokeRefreshToken = async (tokenHash) => {
    await pool.query(
        `
        UPDATE refresh_tokens
        SET revoked_at = NOW()
        WHERE token_hash = $1
        `,
        [tokenHash]
    );
};

export {
    createRefreshToken,
    findRefreshToken,
    revokeRefreshToken,
};