import {
    Alert,
    Badge
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function SpendingAlerts({
    data
}) {

    const summary =
        data?.summary || {
            totalAlerts: 0,
            warnings: 0,
            limitReached: 0,
            overspent: 0
        };


    const alerts =
        Array.isArray(
            data?.alerts
        )
            ? data.alerts
            : [];


    const getVariant = (
        alertType
    ) => {

        if (
            alertType ===
            "OVERSPENT"
        ) {
            return "danger";
        }


        if (
            alertType ===
            "LIMIT_REACHED"
        ) {
            return "danger";
        }


        return "warning";

    };


    const getLabel = (
        alertType
    ) => {

        if (
            alertType ===
            "OVERSPENT"
        ) {
            return "Overspent";
        }


        if (
            alertType ===
            "LIMIT_REACHED"
        ) {
            return "Limit Reached";
        }


        return "Warning";

    };


    if (
        summary.totalAlerts === 0
    ) {

        return (
            <Alert
                variant="success"
                className="mb-0"
            >

                <div className="fw-semibold mb-1">
                    Budgets are on track
                </div>

                <div className="small">
                    No spending alerts at the moment.
                </div>

            </Alert>
        );

    }


    return (
        <div className="budget-alerts">

            <div
                className="
                    d-flex
                    justify-content-between
                    align-items-center
                    flex-wrap
                    gap-2
                    mb-3
                    budget-alerts-header
                "
            >

                <div>

                    <h5 className="fw-semibold mb-1">
                        Spending Alerts
                    </h5>

                    <p className="text-muted small mb-0">
                        Budgets that are near or above
                        their spending limits.
                    </p>

                </div>


                <div
                    className="
                        d-flex
                        gap-2
                        flex-wrap
                        budget-alert-summary
                    "
                >

                    <Badge bg="warning" text="dark">
                        Warnings: {
                            summary.warnings
                        }
                    </Badge>


                    <Badge bg="danger">
                        Limit Reached: {
                            summary.limitReached
                        }
                    </Badge>


                    <Badge bg="danger">
                        Overspent: {
                            summary.overspent
                        }
                    </Badge>

                </div>

            </div>


            {alerts.map(
                (alert) => (

                    <Alert
                        key={
                            `${alert.budgetId}-${alert.alertType}`
                        }
                        variant={
                            getVariant(
                                alert.alertType
                            )
                        }
                        className="mb-3"
                    >

                        <div
                            className="
                                d-flex
                                justify-content-between
                                align-items-start
                                flex-wrap
                                gap-2
                                budget-alert-content
                            "
                        >

                            <div>

                                <div
                                    className="
                                        fw-semibold
                                        mb-1
                                    "
                                >
                                    {
                                        alert.category
                                            ?.name ||
                                        "Budget"
                                    }
                                </div>


                                <div className="mb-2">
                                    {
                                        alert.message
                                    }
                                </div>


                                <div className="small budget-alert-details">

                                    Budgeted:{" "}
                                    <strong>
                                        {
                                            formatCurrency(
                                                alert.budgeted
                                            )
                                        }
                                    </strong>

                                    {" • "}

                                    Spent:{" "}
                                    <strong>
                                        {
                                            formatCurrency(
                                                alert.spent
                                            )
                                        }
                                    </strong>

                                    {" • "}

                                    Used:{" "}
                                    <strong>
                                        {
                                            Number(
                                                alert.percentage ||
                                                0
                                            ).toFixed(1)
                                        }%
                                    </strong>

                                </div>


                                {
                                    alert.alertType ===
                                    "OVERSPENT"
                                    && (

                                        <div
                                            className="
                                                small
                                                mt-1
                                                fw-semibold
                                            "
                                        >
                                            Overspent by:{" "}
                                            {
                                                formatCurrency(
                                                    alert.overspent
                                                )
                                            }
                                        </div>

                                    )
                                }

                            </div>


                            <Badge
                                bg={
                                    getVariant(
                                        alert.alertType
                                    )
                                }
                                text={
                                    alert.alertType ===
                                    "WARNING"
                                        ? "dark"
                                        : undefined
                                }
                            >
                                {
                                    getLabel(
                                        alert.alertType
                                    )
                                }
                            </Badge>

                        </div>

                    </Alert>

                )
            )}

        </div>
    );

}

export default SpendingAlerts;