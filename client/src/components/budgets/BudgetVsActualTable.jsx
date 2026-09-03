import {
    Badge,
    ProgressBar,
    Table
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function BudgetVsActualTable({
    budgets = []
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
            "Over Budget"
        ) {
            return "danger";
        }


        if (
            status ===
            "Near Limit"
        ) {
            return "warning";
        }


        return "success";

    };


    if (budgets.length === 0) {

        return (
            <div
                className="
                    text-center
                    py-5
                    bg-white
                    rounded
                    shadow-sm
                "
            >

                <h5 className="mb-1">
                    No budget comparison available
                </h5>

                <p className="text-muted mb-0">
                    Create a budget to compare
                    planned and actual spending.
                </p>

            </div>
        );

    }


    return (
        <div
            className="
                bg-white
                rounded
                shadow-sm
                p-3
                budget-vs-card
            "
        >

            <div className="mb-3">

                <h5 className="fw-semibold mb-1">
                    Budget vs Actual
                </h5>

                <p className="text-muted small mb-0">
                    Compare your planned budget
                    against actual spending.
                </p>

            </div>


            <div className="table-responsive">

                <Table
                    hover
                    className="
                        align-middle
                        mb-0
                        budget-vs-table
                    "
                >

                    <thead>

                        <tr>

                            <th>
                                Category
                            </th>

                            <th className="d-none d-lg-table-cell">
                                Period
                            </th>

                            <th className="budget-vs-currency-column">
                                Budgeted
                            </th>

                            <th className="budget-vs-currency-column">
                                Actual
                            </th>

                            <th className="d-none d-md-table-cell">
                                Variance
                            </th>

                            <th className="budget-vs-utilization-column">
                                Utilization
                            </th>

                            <th>
                                Status
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {budgets.map(
                            (budget) => {

                                const utilization =
                                    Number(
                                        budget.utilization ||
                                        0
                                    );


                                const progressValue =
                                    Math.min(
                                        utilization,
                                        100
                                    );


                                const statusVariant =
                                    getStatusVariant(
                                        budget.status
                                    );


                                return (

                                    <tr
                                        key={
                                            budget.budgetId
                                        }
                                    >

                                        <td>

                                            <span className="fw-semibold">
                                                {
                                                    budget.category
                                                        ?.name ||
                                                    "-"
                                                }
                                            </span>

                                        </td>


                                        <td className="d-none d-lg-table-cell budget-period-column">

                                            <div className="small">

                                                {formatDate(
                                                    budget.startDate
                                                )}

                                                {" - "}

                                                {formatDate(
                                                    budget.endDate
                                                )}

                                            </div>

                                        </td>


                                        <td className="budget-vs-currency-column">

                                            {formatCurrency(
                                                budget.budgeted
                                            )}

                                        </td>


                                        <td className="budget-vs-currency-column">

                                            {formatCurrency(
                                                budget.actual
                                            )}

                                        </td>


                                        <td className="d-none d-md-table-cell">

                                            <span
                                                className={
                                                    Number(
                                                        budget.variance
                                                    ) >= 0
                                                        ? "text-success"
                                                        : "text-danger"
                                                }
                                            >

                                                {formatCurrency(
                                                    budget.variance
                                                )}

                                            </span>

                                        </td>


                                        <td className="budget-vs-utilization-column">

                                            <div
                                                className="
                                                    d-flex
                                                    justify-content-between
                                                    small
                                                    mb-1
                                                "
                                            >

                                                <span>
                                                    {
                                                        utilization.toFixed(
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
                                                    statusVariant
                                                }
                                                style={{
                                                    height: "8px"
                                                }}
                                            />

                                        </td>


                                        <td>

                                            <Badge
                                                bg={
                                                    statusVariant
                                                }
                                                text={
                                                    statusVariant ===
                                                    "warning"
                                                        ? "dark"
                                                        : undefined
                                                }
                                            >
                                                {
                                                    budget.status
                                                }
                                            </Badge>

                                        </td>

                                    </tr>

                                );

                            }
                        )}

                    </tbody>

                </Table>

            </div>

        </div>
    );

}

export default BudgetVsActualTable;