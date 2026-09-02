import {
    Card,
    Table
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";

import {
    formatDate
} from "../../utils/formatDate";


function RecentTransactions({
    transactions = []
}) {

    return (
        <Card
            className="
                border-0
                shadow-sm
                h-100
                dashboard-recent-card
            "
        >

            <Card.Body>

                <div
                    className="
                        d-flex
                        justify-content-between
                        align-items-center
                        mb-3
                    "
                >

                    <h5 className="mb-0 fw-semibold">
                        Recent Transactions
                    </h5>

                </div>


                {transactions.length === 0 ? (

                    <p
                        className="
                            text-muted
                            mb-0
                        "
                    >
                        No recent transactions.
                    </p>

                ) : (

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
                                    <th>Title</th>
                                    <th className="d-none d-md-table-cell">
                                        Category
                                    </th>

                                    <th className="d-none d-sm-table-cell">
                                        Type
                                    </th>
                                    <th>Date</th>
                                    <th className="text-end">
                                        Amount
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

                                            <td className="dashboard-transaction-title">
                                                {transaction.title}
                                            </td>

                                            <td className="d-none d-md-table-cell">
                                                {
                                                    transaction.category
                                                        ?.name ||
                                                    "-"
                                                }
                                            </td>

                                            <td className="d-none d-sm-table-cell">

                                                <span
                                                    className={
                                                        transaction
                                                            .category
                                                            ?.type ===
                                                        "Income"
                                                            ? "text-success"
                                                            : "text-danger"
                                                    }
                                                >
                                                    {
                                                        transaction.category
                                                            ?.type ||
                                                        "-"
                                                    }
                                                </span>

                                            </td>

                                            <td className="dashboard-transaction-date">
                                                {
                                                    formatDate(
                                                        transaction.transactionDate
                                                    )
                                                }
                                            </td>

                                            <td
                                                className="
                                                    text-end
                                                    dashboard-transaction-amount
                                                "
                                            >
                                                {
                                                    formatCurrency(
                                                        transaction.amount
                                                    )
                                                }
                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </Table>

                    </div>

                )}

            </Card.Body>

        </Card>
    );

}

export default RecentTransactions;