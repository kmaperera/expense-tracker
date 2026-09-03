import {
    Col,
    Row
} from "react-bootstrap";

import RecurringTransactionCard
    from "./RecurringTransactionCard";


function RecurringTransactionList({
    recurringTransactions = [],
    onEdit,
    onDelete
}) {

    if (
        recurringTransactions.length === 0
    ) {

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
                    🔁
                </div>


                <h5 className="mb-1">
                    No recurring transactions yet
                </h5>


                <p className="text-muted mb-0">
                    Create your first recurring transaction
                    to automate repeated income or expenses.
                </p>

            </div>
        );

    }


    return (
        <Row className="g-3 recurring-transaction-list">

            {recurringTransactions.map(
                (recurring) => (

                    <Col
                        key={
                            recurring.id
                        }
                        xs={12}
                        md={6}
                        xl={4}
                    >

                        <RecurringTransactionCard
                            recurring={
                                recurring
                            }

                            onEdit={
                                onEdit
                            }

                            onDelete={
                                onDelete
                            }

                        />

                    </Col>

                )
            )}

        </Row>
    );

}

export default RecurringTransactionList;