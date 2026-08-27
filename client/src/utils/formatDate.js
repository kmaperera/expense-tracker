export const formatDate = (
    date
) => {

    if (!date) {
        return "-";
    }

    const [
        year,
        month,
        day
    ] = date.split("-");

    return rows.map(row => ({
        id: row.id,

        amount: Number(row.amount),

        startDate: row.start_date,
        endDate: row.end_date,

        category: {
            id: row.category_id,
            name: row.category_name,
            type: row.category_type
        },

        createdAt: row.created_at,
        updatedAt: row.updated_at
    }));
};