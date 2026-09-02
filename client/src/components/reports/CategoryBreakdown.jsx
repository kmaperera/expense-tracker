import {
    Badge,
    Card,
    Table
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function CategoryBreakdown({
    categories = []
}) {

    return (
        <Card
            className="
                border-0
                shadow-sm
                h-100
                report-breakdown-card
            "
        >

            <Card.Body>

                <div className="mb-3">

                    <h5 className="fw-semibold mb-1">
                        Category Breakdown
                    </h5>

                    <p className="text-muted small mb-0">
                        Income and expense totals
                        grouped by category.
                    </p>

                </div>


                {categories.length === 0 ? (

                    <div
                        className="
                            text-center
                            py-5
                        "
                    >

                        <div className="fs-2 mb-2">
                            📊
                        </div>

                        <h6 className="mb-1">
                            No category data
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
                            report-breakdown-table-wrapper
                        "
                    >

                        <Table
                            hover
                            className="
                                align-middle
                                mb-0
                                report-breakdown-table
                            "
                        >

                            <thead>

                                <tr>

                                    <th>
                                        Category
                                    </th>

                                    <th>
                                        Type
                                    </th>

                                    <th className="d-none d-md-table-cell">
                                        Transactions
                                    </th>

                                    <th className="text-end">
                                        Total
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {categories.map(
                                    (category) => (

                                        <tr
                                            key={
                                                category.categoryId
                                            }
                                        >

                                            <td className="report-category-name-column">

                                                <span
                                                    className="
                                                        fw-semibold
                                                        report-category-name
                                                    "
                                                >
                                                    {
                                                        category.categoryName
                                                    }
                                                </span>

                                            </td>


                                            <td>

                                                <Badge
                                                    bg={
                                                        category.type ===
                                                        "Income"
                                                            ? "success"
                                                            : "danger"
                                                    }
                                                >
                                                    {category.type}
                                                </Badge>

                                            </td>


                                            <td className="d-none d-md-table-cell">
                                                {category.transactionCount}
                                            </td>


                                            <td
                                                className={`
                                                    text-end
                                                    fw-semibold
                                                    report-currency-column
                                                    ${
                                                        category.type ===
                                                        "Income"
                                                            ? "text-success"
                                                            : "text-danger"
                                                    }
                                                `}
                                            >

                                                {formatCurrency(
                                                    category.totalAmount
                                                )}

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

export default CategoryBreakdown;