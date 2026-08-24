export const TRANSACTION_SELECT = `
    SELECT
        t.id,
        t.user_id,
        t.title,
        t.amount,
        t.description,
        DATE_FORMAT(
            t.transaction_date,
            '%Y-%m-%d'
        ) AS transaction_date,

        c.id AS category_id,
        c.name AS category_name,
        c.type AS category_type,

        t.created_at,
        t.updated_at

    FROM transactions t

    INNER JOIN categories c
        ON c.id = t.category_id
`;