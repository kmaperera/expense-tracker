import Card from "react-bootstrap/Card";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function ExpenseBreakdown({
    expenses = []
}) {

    return (
        <Card
            className="
                border-0
                shadow-sm
                h-100
                dashboard-expense-breakdown
            "
        >

            <Card.Body>

                <h5 className="fw-semibold mb-4">
                    Expenses by Category
                </h5>


                {expenses.length === 0 ? (

                    <p className="text-muted mb-0">
                        No expense data available.
                    </p>

                ) : (

                    expenses.map(
                        (expense, index) => {

                            const categoryName =
                                expense.categoryName ??
                                expense.category_name ??
                                expense.category ??
                                "Category";

                            const amount =
                                expense.totalAmount ??
                                expense.total_amount ??
                                expense.totalExpense ??
                                expense.total_expense ??
                                expense.total ??
                                expense.amount ??
                                0;

                            return (
                                <div
                                    key={
                                        expense.categoryId ??
                                        expense.category_id ??
                                        categoryName ??
                                        index
                                    }
                                    className="
                                        d-flex
                                        justify-content-between
                                        align-items-center
                                        gap-3
                                        border-bottom
                                        py-3
                                        dashboard-expense-row
                                    "
                                >

                                    <p
                                        className="
                                            mb-0
                                            fw-medium
                                            dashboard-expense-name
                                        "
                                    >
                                        {categoryName}
                                    </p>

                                    <strong className="dashboard-expense-amount">
                                        {formatCurrency(amount)}
                                    </strong>

                                </div>
                            );

                        }
                    )

                )}

            </Card.Body>

        </Card>
    );

}

export default ExpenseBreakdown;