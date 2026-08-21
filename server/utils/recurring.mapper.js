export const mapRecurringTransaction = (recurring) => {

    if (!recurring) return null;

    const today = new Date();

    today.setHours(
        0,
        0,
        0,
        0
    );

    const nextRunDate =
        new Date(recurring.next_run_date);

    nextRunDate.setHours(
        0,
        0,
        0,
        0
    );

    const endDate =
        recurring.end_date
            ? new Date(recurring.end_date)
            : null;

    if (endDate) {
        endDate.setHours(
            0,
            0,
            0,
            0
        );
    }

    let status = "UPCOMING";

    if (!Boolean(recurring.is_active)) {

        status = "INACTIVE";

    } else if (
        endDate &&
        nextRunDate > endDate
    ) {

        status = "ENDED";

    } else if (
        nextRunDate <= today
    ) {

        status = "DUE";

    }

    const millisecondsPerDay =
        1000 * 60 * 60 * 24;

    const daysUntilNextRun =
        status === "UPCOMING"
            ? Math.ceil(
                (
                    nextRunDate - today
                ) / millisecondsPerDay
            )
            : 0;

    return {

        id:
            recurring.id,

        title:
            recurring.title,

        amount:
            Number(recurring.amount),

        description:
            recurring.description,

        frequency:
            recurring.frequency,

        startDate:
            recurring.start_date,

        nextRunDate:
            recurring.next_run_date,

        endDate:
            recurring.end_date,

        isActive:
            Boolean(recurring.is_active),

        status,

        daysUntilNextRun,

        category: {
            id:
                recurring.category_id,

            name:
                recurring.category_name,

            type:
                recurring.category_type
        },

        createdAt:
            recurring.created_at,

        updatedAt:
            recurring.updated_at

    };

};