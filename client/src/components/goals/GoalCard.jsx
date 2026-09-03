import {
    Badge,
    Button,
    Card,
    ProgressBar
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function GoalCard({
    goal,
    onEdit,
    onDelete,
    onProgress
}) {

    const formatDate = (
        date
    ) => {

        if (!date) {
            return "-";
        }


        const dateOnly =
            String(date)
                .split("T")[0];


        const [
            year,
            month,
            day
        ] = dateOnly.split("-");


        if (
            !year ||
            !month ||
            !day
        ) {
            return dateOnly;
        }


        return `${day}/${month}/${year}`;

    };


    const getStatusVariant = (
        status
    ) => {

        if (
            status ===
            "COMPLETED"
        ) {
            return "success";
        }


        if (
            status ===
            "OVERDUE"
        ) {
            return "danger";
        }


        return "primary";

    };


    const getStatusLabel = (
        status
    ) => {

        if (
            status ===
            "COMPLETED"
        ) {
            return "Completed";
        }


        if (
            status ===
            "OVERDUE"
        ) {
            return "Overdue";
        }


        return "In Progress";

    };

    const progressPercentage =
        Number(
            goal.progressPercentage ||
            0
        );


    const progressValue =
        Math.min(
            progressPercentage,
            100
        );


    const getProgressVariant = () => {

        if (
            goal.status ===
            "COMPLETED"
        ) {
            return "success";
        }


        if (
            goal.status ===
            "OVERDUE"
        ) {
            return "danger";
        }


        if (
            progressPercentage >= 75
        ) {
            return "success";
        }


        if (
            progressPercentage >= 40
        ) {
            return "primary";
        }


        return "warning";

    };


    return (
        <Card
            className="
                h-100
                border-0
                shadow-sm
                goal-card
            "
        >

            <Card.Body>

                <div
                    className="
                        d-flex
                        justify-content-between
                        align-items-start
                        gap-2
                        mb-3
                        goal-card-header
                    "
                >

                    <div className="goal-card-heading">

                        <h5
                            className="
                                fw-semibold
                                mb-1
                                goal-card-title
                            "
                        >
                            {goal.title}
                        </h5>


                        <small className="text-muted">
                            Target Date:{" "}
                            {formatDate(
                                goal.targetDate
                            )}
                        </small>

                    </div>


                    <Badge
                        className="goal-status-badge"
                        bg={
                            getStatusVariant(
                                goal.status
                            )
                        }
                    >
                        {
                            getStatusLabel(
                                goal.status
                            )
                        }
                    </Badge>

                </div>


                {goal.description && (

                    <p
                        className="
                            text-muted
                            small
                            mb-3
                            goal-description
                        "
                    >
                        {goal.description}
                    </p>

                )}


                <div className="mb-2">

                    <small className="text-muted">
                        Target Amount
                    </small>

                    <div className="fw-semibold goal-amount-value">
                        {formatCurrency(
                            goal.targetAmount
                        )}
                    </div>

                </div>


                <div className="mb-2">

                    <small className="text-muted">
                        Saved Amount
                    </small>

                    <div className="fw-semibold">
                        {formatCurrency(
                            goal.savedAmount
                        )}
                    </div>

                </div>


                <div>

                    <small className="text-muted">
                        Remaining Amount
                    </small>

                    <div className="fw-semibold">
                        {formatCurrency(
                            goal.remainingAmount
                        )}
                    </div>

                </div>

                <div className="mt-4 goal-progress-section">

                    <div
                        className="
                            d-flex
                            justify-content-between
                            align-items-center
                            mb-2
                        "
                    >

                        <span
                            className="
                                small
                                text-muted
                            "
                        >
                            Progress
                        </span>


                        <span
                            className="
                                small
                                fw-semibold
                            "
                        >
                            {
                                progressPercentage.toFixed(
                                    1
                                )
                            }%
                        </span>

                    </div>


                    <ProgressBar
                        now={
                            progressValue
                        }
                        variant={
                            getProgressVariant()
                        }
                        style={{
                            height: "8px"
                        }}
                    />

                </div>

                <div
                    className="
                        d-flex
                        justify-content-end
                        gap-2
                        mt-3
                        flex-wrap
                        goal-card-actions
                    "
                >

                    <Button
                        size="sm"
                        variant="outline-success"
                        onClick={() =>
                            onProgress?.(goal)
                        }
                        disabled={
                            goal.status === "COMPLETED"
                        }
                    >
                        Add Savings
                    </Button>


                    <Button
                        size="sm"
                        variant="outline-primary"
                        onClick={() =>
                            onEdit?.(goal)
                        }
                    >
                        Edit
                    </Button>


                    <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() =>
                            onDelete?.(goal)
                        }
                    >
                        Delete
                    </Button>

                </div>

            </Card.Body>

        </Card>
    );

}

export default GoalCard;