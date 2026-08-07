export const mapTransaction = (row) => {

    if (!row) return null;

    return {
        id: row.id,
        title: row.title,
        amount: Number(row.amount),
        description: row.description,
        transactionDate: row.transaction_date,

        category: {
            id: row.category_id,
            name: row.category_name,
            type: row.category_type
        },

        createdAt: row.created_at,
        updatedAt: row.updated_at
    };
};