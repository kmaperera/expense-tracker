import {
    Badge,
    Button,
    Card
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function RecurringTransactionCard({
    recurring,
    onEdit,
    onDelete
}) {

    const getStatusVariant = (
        status
    ) => {

        if (
            status === "DUE"
        ) {
            return "danger";
        }


        if (
            status === "UPCOMING"
        ) {
            return "primary";
        }


        if (
            status === "ENDED"
        ) {
            return "dark";
        }


        return "secondary";

    };


    const getStatusLabel = (
        status
    ) => {

        if (
            status === "DUE"
        ) {
            return "Due";
        }


        if (
            status === "UPCOMING"
        ) {
            return "Upcoming";
        }


        if (
            status === "ENDED"
        ) {
            return "Ended";
        }


        return "Inactive";

    };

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


    const getTypeVariant = (
        type
    ) => {

        if (
            type === "Income"
        ) {
            return "success";
        }


        return "danger";

    };


    return (
        <Card
            className="
                h-100
                border-0
                shadow-sm
                recurring-card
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
                        recurring-card-header
                    "
                >

                    <div className="recurring-card-heading">

                        <h5
                            className="
                                fw-semibold
                                mb-1
                                recurring-card-title
                            "
                        >
                            {recurring.title}
                        </h5>


                        <div
                            className="
                                d-flex
                                gap-2
                                flex-wrap
                                recurring-card-badges
                            "
                        >

                            <Badge
                                bg={
                                    getTypeVariant(
                                        recurring.category?.type
                                    )
                                }
                            >
                                {
                                    recurring.category?.type ||
                                    "Unknown"
                                }
                            </Badge>


                            <Badge
                                bg={
                                    getStatusVariant(
                                        recurring.status
                                    )
                                }
                            >
                                {
                                    getStatusLabel(
                                        recurring.status
                                    )
                                }
                            </Badge>

                        </div>

                    </div>


                    <div
                        className="
                            text-end
                            fw-bold
                            recurring-card-amount
                        "
                    >
                        {formatCurrency(
                            recurring.amount
                        )}
                    </div>

                </div>


                <div className="mb-2">

                    <small className="text-muted">
                        Category
                    </small>

                    <div
                        className="
                            fw-semibold
                            recurring-category-name
                        "
                    >
                        {
                            recurring.category?.name ||
                            "-"
                        }
                    </div>

                </div>


                <div className="mb-2">

                    <small className="text-muted">
                        Frequency
                    </small>

                    <div className="fw-semibold">
                        {
                            recurring.frequency ||
                            "-"
                        }
                    </div>

                </div>


                <div className="mb-2">

                    <small className="text-muted">
                        Start Date
                    </small>

                    <div
                        className="
                            fw-semibold
                            recurring-date-value
                        "
                    >
                        {formatDate(
                            recurring.startDate
                        )}
                    </div>

                </div>


                <div className="mb-2">

                    <small className="text-muted">
                        Next Run
                    </small>


                    <div
                        className={
                            `
                            fw-semibold
                            recurring-date-value
                            ${
                                recurring.status === "DUE"
                                    ? "text-danger"
                                    : ""
                            }
                            `
                        }
                    >
                        {
                            recurring.status === "ENDED"
                                ? "No more runs"
                                : formatDate(
                                    recurring.nextRunDate
                                )
                        }
                    </div>


                    {recurring.status === "DUE" && (

                        <small className="text-danger">
                            Ready to generate
                        </small>

                    )}


                    {recurring.status === "UPCOMING" && (

                        <small className="text-muted">
                            Scheduled
                        </small>

                    )}

                    {recurring.status === "INACTIVE" && (

                        <div
                            className="
                                small
                                text-muted
                                mb-2
                                recurring-status-message
                            "
                        >
                            This recurring transaction is currently disabled.
                        </div>

                    )}

                    {recurring.status === "ENDED" && (

                        <div
                            className="
                                small
                                text-muted
                                mb-2
                                recurring-status-message
                            "
                        >
                            This recurring schedule has ended.
                        </div>

                    )}

                </div>


                <div className="mb-2">

                    <small className="text-muted">
                        End Date
                    </small>

                    <div
                        className="
                            fw-semibold
                            recurring-date-value
                        "
                    >
                        {
                            recurring.endDate
                                ? formatDate(
                                    recurring.endDate
                                )
                                : "No end date"
                        }
                    </div>

                </div>


                {recurring.description && (

                    <div className="mt-3">

                        <small className="text-muted">
                            Description
                        </small>

                        <p
                            className="
                                small
                                mb-0
                                recurring-description
                            "
                        >
                            {
                                recurring.description
                            }
                        </p>

                    </div>

                )}

                <div
                    className="
                        d-flex
                        justify-content-end
                        gap-2
                        mt-3
                        recurring-card-actions
                    "
                >

                    <Button
                        size="sm"
                        variant="outline-primary"
                        onClick={() =>
                            onEdit?.(recurring)
                        }
                    >
                        Edit
                    </Button>


                    <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() =>
                            onDelete?.(recurring)
                        }
                    >
                        Delete
                    </Button>

                </div>

            </Card.Body>

        </Card>
    );

}

export default RecurringTransactionCard;