export const mapGoal = (goal) => {

    if (!goal) return null;

    const targetAmount =
        Number(goal.target_amount);

    const savedAmount =
        Number(goal.saved_amount);

    const remainingAmount =
        Number(
            Math.max(
                targetAmount - savedAmount,
                0
            ).toFixed(2)
        );

    const progressPercentage =
        targetAmount > 0
            ? Number(
                (
                    (savedAmount / targetAmount) * 100
                ).toFixed(2)
            )
            : 0;

    let status = "IN_PROGRESS";

    if (savedAmount >= targetAmount) {

        status = "COMPLETED";

    } else {

        const today =
            new Date();

        today.setHours(
            0,
            0,
            0,
            0
        );

        const targetDate =
            new Date(goal.target_date);

        targetDate.setHours(
            0,
            0,
            0,
            0
        );

        if (targetDate < today) {

            status = "OVERDUE";

        }

    }

    return {

        id: goal.id,

        title: goal.title,

        targetAmount,

        savedAmount,

        remainingAmount,

        progressPercentage,

        status,

        targetDate:
            goal.target_date,

        description:
            goal.description,

        createdAt:
            goal.created_at,

        updatedAt:
            goal.updated_at

    };

};