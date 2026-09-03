import {
    Badge,
    Button,
    ProgressBar,
    Table
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function BudgetTable({
    budgets = [],
    progress = {},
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

                <div className="fs-2 mb-2">
                    💰
                </div>

                <h5 className="mb-1">
                    No budgets yet
                </h5>

                <p className="text-muted mb-0">
                    Create your first budget
                    to start tracking your spending.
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
                budget-table-card
            "
        >

            <div
                className="
                    table-responsive
                    budget-table-wrapper
                "
            >

                <Table
                    hover
                    className="
                        align-middle
                        mb-0
                        budget-table
                    "
                >

                    <thead>

                        <tr>

                            <th>
                                Category
                            </th>

                            <th>
                                Budget Amount
                            </th>

                            <th>
                                Progress
                            </th>

                            <th className="d-none d-md-table-cell">
                                Period
                            </th>

                            <th className="d-none d-lg-table-cell">
                                Type
                            </th>

                            <th className="text-end">
                                Actions
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {budgets.map(
                            (budget) => {

                                const spending =
                                    progress[
                                        budget.id
                                    ];


                                const percentage =
                                    Number(
                                        spending?.percentage ||
                                        0
                                    );


                                const displayPercentage =
                                    Math.min(
                                        percentage,
                                        100
                                    );


                                let progressVariant =
                                    "success";


                                if (
                                    percentage >= 100
                                ) {

                                    progressVariant =
                                        "danger";

                                } else if (
                                    percentage >= 80
                                ) {

                                    progressVariant =
                                        "warning";

                                }


                                return (
                                    <tr
                                        key={
                                            budget.id
                                        }
                                    >

                                    <td className="budget-category-column budget-category-name">

                                        <span className="fw-semibold">
                                            {
                                                budget.category
                                                    ?.name ||
                                                "-"
                                            }
                                        </span>

                                    </td>


                                    <td className="budget-amount-column">

                                        <span className="fw-semibold">
                                            {formatCurrency(
                                                budget.amount
                                            )}
                                        </span>

                                    </td>


                                    <td className="budget-progress-column">

                                        {spending ? (

                                            <div>

                                                <div
                                                    className="
                                                        d-flex
                                                        justify-content-between
                                                        small
                                                        mb-1
                                                    "
                                                >

                                                    <span>
                                                        {formatCurrency(
                                                            spending.spent
                                                        )}
                                                    </span>

                                                    <span>
                                                        {percentage.toFixed(
                                                            1
                                                        )}%
                                                    </span>

                                                </div>


                                                <ProgressBar
                                                    now={
                                                        displayPercentage
                                                    }
                                                    variant={
                                                        progressVariant
                                                    }
                                                    style={{
                                                        height: "8px"
                                                    }}
                                                />


                                                <div
                                                    className="
                                                        text-muted
                                                        small
                                                        mt-1
                                                    "
                                                >
                                                    Remaining:{" "}
                                                    {formatCurrency(
                                                        spending.remaining
                                                    )}
                                                </div>

                                            </div>

                                        ) : (

                                            <span className="text-muted small">
                                                Progress unavailable
                                            </span>

                                        )}

                                    </td>


                                    <td className="d-none d-md-table-cell budget-period-column">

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


                                    <td className="d-none d-lg-table-cell">

                                        <Badge bg="danger">
                                            {
                                                budget.category
                                                    ?.type ||
                                                "Expense"
                                            }
                                        </Badge>

                                    </td>


                                    <td
                                        className="
                                            text-end
                                            budget-actions-column
                                        "
                                    >

                                        <div
                                            className="
                                                d-flex
                                                justify-content-end
                                                gap-2
                                                budget-table-actions
                                            "
                                        >

                                            <Button
                                                size="sm"
                                                variant="outline-primary"
                                                onClick={() =>
                                                    onEdit?.(
                                                        budget
                                                    )
                                                }
                                            >
                                                Edit
                                            </Button>


                                            <Button
                                                size="sm"
                                                variant="outline-danger"
                                                onClick={() =>
                                                    onDelete?.(
                                                        budget
                                                    )
                                                }
                                            >
                                                Delete
                                            </Button>

                                        </div>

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

export default BudgetTable;