import {
    Badge,
    Button,
    Table
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";

import {
    formatDate
} from "../../utils/formatDate";


function TransactionTable({
    transactions = [],
    onView,
    onEdit,
    onDelete
}) {

    if (transactions.length === 0) {

        return (
            <div className="text-center py-5">

                <div
                    className="
                        fs-1
                        mb-3
                    "
                >
                    💳
                </div>

                <h5 className="mb-2">
                    No transactions yet
                </h5>

                <p className="text-muted mb-0">
                    Your income and expenses will appear here
                    once you add your first transaction.
                </p>

            </div>
        );

    }


    return (
        <div className="table-responsive transaction-table-wrapper">

            <Table
                hover
                className="
                    align-middle
                    mb-0
                    transaction-table
                "
            >

                <thead>

                    <tr>

                        <th className="transaction-date-column">
                            Date
                        </th>

                        <th>
                            Title
                        </th>

                        <th className="d-none d-md-table-cell">
                            Category
                        </th>

                        <th className="d-none d-sm-table-cell">
                            Type
                        </th>

                        <th className="text-end transaction-amount-column">
                            Amount
                        </th>

                        <th className="text-end transaction-actions-column">
                            Actions
                        </th>

                    </tr>

                </thead>


                <tbody>

                    {transactions.map(
                        (transaction) => (

                            <tr
                                key={
                                    transaction.id
                                }
                            >

                                <td className="transaction-date-column">

                                    {
                                        formatDate(
                                            transaction.transactionDate
                                        )
                                    }

                                </td>


                                <td className="transaction-title-column">

                                    <div
                                        className="
                                            fw-medium
                                            transaction-title
                                        "
                                    >
                                        {transaction.title}
                                    </div>

                                    {transaction.description && (

                                        <small
                                            className="
                                                text-muted
                                                transaction-description
                                                d-none
                                                d-lg-block
                                            "
                                        >
                                            {transaction.description}
                                        </small>

                                    )}

                                </td>


                                <td className="d-none d-md-table-cell">

                                    {
                                        transaction.category
                                            ?.name ||
                                        "-"
                                    }

                                </td>


                                <td className="d-none d-sm-table-cell">

                                    <Badge
                                        bg={
                                            transaction.category
                                                ?.type ===
                                            "Income"
                                                ? "success"
                                                : "danger"
                                        }
                                    >

                                        {
                                            transaction.category
                                                ?.type ||
                                            "-"
                                        }

                                    </Badge>

                                </td>


                                <td
                                    className="
                                        text-end
                                        fw-semibold
                                        transaction-amount-column
                                    "
                                >

                                    {
                                        formatCurrency(
                                            transaction.amount
                                        )
                                    }

                                </td>


                                <td
                                    className="
                                        text-end
                                        transaction-actions-column
                                    "
                                >

                                    <div
                                        className="
                                            transaction-table-actions
                                            justify-content-end
                                        "
                                    >

                                        <Button
                                            variant="outline-secondary"
                                            size="sm"
                                            onClick={() =>
                                                onView?.(
                                                    transaction
                                                )
                                            }
                                        >
                                            View
                                        </Button>


                                        <Button
                                            variant="outline-primary"
                                            size="sm"
                                            onClick={() =>
                                                onEdit?.(
                                                    transaction
                                                )
                                            }
                                        >
                                            Edit
                                        </Button>


                                        <Button
                                            variant="outline-danger"
                                            size="sm"
                                            onClick={() =>
                                                onDelete?.(
                                                    transaction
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
    );

}

export default TransactionTable;