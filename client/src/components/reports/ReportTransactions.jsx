import {
    Badge,
    Card,
    Table
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";

import {
    formatDate
} from "../../utils/formatDate";


function ReportTransactions({
    transactions = []
}) {

    return (
        <Card
            className="
                border-0
                shadow-sm
                report-transactions-card
            "
        >

            <Card.Body>

                <div className="mb-3">

                    <h5 className="fw-semibold mb-1">
                        Transactions
                    </h5>

                    <p className="text-muted small mb-0">
                        Transactions included
                        in this report period.
                    </p>

                </div>


                {transactions.length === 0 ? (

                    <div
                        className="
                            text-center
                            py-5
                        "
                    >

                        <div className="fs-2 mb-2">
                            🧾
                        </div>

                        <h6 className="mb-1">
                            No transactions found
                        </h6>

                        <p className="text-muted small mb-0">
                            There are no transactions
                            for this report period.
                        </p>

                    </div>

                ) : (

                    <div
                        className="
                            table-responsive
                            report-transactions-table-wrapper
                        "
                    >

                        <Table
                            hover
                            className="
                                align-middle
                                mb-0
                                report-transactions-table
                            "
                        >

                            <thead>

                                <tr>

                                    <th>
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

                                    <th className="text-end">
                                        Amount
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {transactions.map(
                                    (transaction) => {

                                        const type =
                                            transaction.category?.type;

                                        return (

                                            <tr
                                                key={
                                                    transaction.id
                                                }
                                            >

                                                <td className="d-none d-md-table-cell">
                                                    {formatDate(
                                                        transaction.transactionDate
                                                    )}
                                                </td>


                                                <td className="report-transaction-title-column">

                                                    <span
                                                        className="
                                                            fw-semibold
                                                            report-transaction-title
                                                        "
                                                    >
                                                        {
                                                            transaction.title
                                                        }
                                                    </span>

                                                </td>


                                                <td className="d-none d-md-table-cell">
                                                    {
                                                        transaction
                                                            .category
                                                            ?.name ||
                                                        "-"
                                                    }
                                                </td>


                                                <td className="d-none d-md-table-cell">

                                                    <Badge
                                                        bg={
                                                            type ===
                                                            "Income"
                                                                ? "success"
                                                                : "danger"
                                                        }
                                                    >
                                                        {type || "-"}
                                                    </Badge>

                                                </td>


                                                <td
                                                    className={`
                                                        text-end
                                                        fw-semibold
                                                        report-currency-column
                                                        ${
                                                            type ===
                                                            "Income"
                                                                ? "text-success"
                                                                : "text-danger"
                                                        }
                                                    `}
                                                >

                                                    {formatCurrency(
                                                        transaction.amount
                                                    )}

                                                </td>

                                            </tr>

                                        );

                                    }
                                )}

                            </tbody>

                        </Table>

                    </div>

                )}

            </Card.Body>

        </Card>
    );

}

export default ReportTransactions;