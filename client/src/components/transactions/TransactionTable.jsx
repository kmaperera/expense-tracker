import {
    Badge,
    Button,
    Table
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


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
        <div className="table-responsive">

            <Table
                hover
                className="align-middle mb-0"
            >

                <thead>

                    <tr>

                        <th>Date</th>

                        <th>Title</th>

                        <th>Category</th>

                        <th>Type</th>

                        <th className="text-end">
                            Amount
                        </th>

                        <th className="text-end">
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

                                <td>

                                    {
                                        transaction.transactionDate
                                            ? new Date(
                                                transaction.transactionDate
                                            ).toLocaleDateString(
                                                "en-GB"
                                            )
                                            : "-"
                                    }

                                </td>


                                <td>

                                    <div className="fw-medium">
                                        {transaction.title}
                                    </div>

                                    {transaction.description && (

                                        <small className="text-muted">
                                            {transaction.description}
                                        </small>

                                    )}

                                </td>


                                <td>

                                    {
                                        transaction.category
                                            ?.name ||
                                        "-"
                                    }

                                </td>


                                <td>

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
                                    "
                                >

                                    {
                                        formatCurrency(
                                            transaction.amount
                                        )
                                    }

                                </td>


                                <td className="text-end">

                                    <Button
                                        variant="outline-secondary"
                                        size="sm"
                                        className="me-2"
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
                                        className="me-2"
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