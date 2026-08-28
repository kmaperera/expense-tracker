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
                    "
                >

                    <div>

                        <h5
                            className="
                                fw-semibold
                                mb-1
                            "
                        >
                            {recurring.title}
                        </h5>


                        <div
                            className="
                                d-flex
                                gap-2
                                flex-wrap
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
                                    recurring.isActive
                                        ? "primary"
                                        : "secondary"
                                }
                            >
                                {
                                    recurring.isActive
                                        ? "Active"
                                        : "Inactive"
                                }
                            </Badge>

                        </div>

                    </div>


                    <div
                        className="
                            text-end
                            fw-bold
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

                    <div className="fw-semibold">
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

                    <div className="fw-semibold">
                        {formatDate(
                            recurring.startDate
                        )}
                    </div>

                </div>


                <div className="mb-2">

                    <small className="text-muted">
                        Next Run Date
                    </small>

                    <div className="fw-semibold">
                        {formatDate(
                            recurring.nextRunDate
                        )}
                    </div>

                </div>


                <div className="mb-2">

                    <small className="text-muted">
                        End Date
                    </small>

                    <div className="fw-semibold">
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