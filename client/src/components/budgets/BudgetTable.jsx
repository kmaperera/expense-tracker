import {
    Badge,
    Button,
    Table
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function BudgetTable({
    budgets = [],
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
            "
        >

            <div className="table-responsive">

                <Table
                    hover
                    className="
                        align-middle
                        mb-0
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
                                Start Date
                            </th>

                            <th>
                                End Date
                            </th>

                            <th>
                                Type
                            </th>

                            <th className="text-end">
                                Actions
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {budgets.map(
                            (budget) => (

                                <tr
                                    key={
                                        budget.id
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


                                    <td>

                                        <span className="fw-semibold">
                                            {formatCurrency(
                                                budget.amount
                                            )}
                                        </span>

                                    </td>


                                    <td>
                                        {formatDate(
                                            budget.startDate
                                        )}
                                    </td>


                                    <td>
                                        {formatDate(
                                            budget.endDate
                                        )}
                                    </td>


                                    <td>

                                        <Badge bg="danger">
                                            {
                                                budget.category
                                                    ?.type ||
                                                "Expense"
                                            }
                                        </Badge>

                                    </td>


                                    <td className="text-end">

                                        <div
                                            className="
                                                d-flex
                                                justify-content-end
                                                gap-2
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

                            )
                        )}

                    </tbody>

                </Table>

            </div>

        </div>
    );

}

export default BudgetTable;