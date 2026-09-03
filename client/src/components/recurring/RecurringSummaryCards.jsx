import {
    Card,
    Col,
    Row
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function RecurringSummaryCards({
    summary
}) {

    const totalRecurringTransactions =
        Number(
            summary?.totalRecurringTransactions ||
            0
        );


    const activeRecurringTransactions =
        Number(
            summary?.activeRecurringTransactions ||
            0
        );


    const inactiveRecurringTransactions =
        Number(
            summary?.inactiveRecurringTransactions ||
            0
        );


    const dueRecurringTransactions =
        Number(
            summary?.dueRecurringTransactions ||
            0
        );


    const upcomingRecurringTransactions =
        Number(
            summary?.upcomingRecurringTransactions ||
            0
        );


    const endedRecurringTransactions =
        Number(
            summary?.endedRecurringTransactions ||
            0
        );


    const totalRecurringIncome =
        Number(
            summary?.totalRecurringIncome ||
            0
        );


    const totalRecurringExpense =
        Number(
            summary?.totalRecurringExpense ||
            0
        );


    return (
        <div>

            <Row className="g-3 mb-3">

                <Col
                    xs={12}
                    sm={6}
                    lg={3}
                >

                    <Card
                        className="
                            h-100
                            border-0
                            shadow-sm
                            recurring-summary-card
                        "
                    >

                        <Card.Body>

                            <p
                                className="
                                    text-muted
                                    small
                                    mb-2
                                "
                            >
                                Total Recurring
                            </p>


                            <h4 className="fw-bold mb-1 recurring-summary-value">
                                {
                                    totalRecurringTransactions
                                }
                            </h4>


                            <small className="text-muted">
                                All recurring transactions
                            </small>

                        </Card.Body>

                    </Card>

                </Col>


                <Col
                    xs={12}
                    sm={6}
                    lg={3}
                >

                    <Card
                        className="
                            h-100
                            border-0
                            shadow-sm
                            recurring-summary-card
                        "
                    >

                        <Card.Body>

                            <p
                                className="
                                    text-muted
                                    small
                                    mb-2
                                "
                            >
                                Active
                            </p>


                            <h4
                                className="
                                    fw-bold
                                    text-success
                                    mb-1
                                    recurring-summary-value
                                "
                            >
                                {
                                    activeRecurringTransactions
                                }
                            </h4>


                            <small className="text-muted">
                                Currently enabled
                            </small>

                        </Card.Body>

                    </Card>

                </Col>


                <Col
                    xs={12}
                    sm={6}
                    lg={3}
                >

                    <Card
                        className="
                            h-100
                            border-0
                            shadow-sm
                            recurring-summary-card
                        "
                    >

                        <Card.Body>

                            <p
                                className="
                                    text-muted
                                    small
                                    mb-2
                                "
                            >
                                Due
                            </p>


                            <h4
                                className={
                                    `
                                    fw-bold
                                    mb-1
                                    recurring-summary-value
                                    ${
                                        dueRecurringTransactions > 0
                                            ? "text-danger"
                                            : ""
                                    }
                                    `
                                }
                            >
                                {
                                    dueRecurringTransactions
                                }
                            </h4>


                            <small className="text-muted">
                                Ready to generate
                            </small>

                        </Card.Body>

                    </Card>

                </Col>


                <Col
                    xs={12}
                    sm={6}
                    lg={3}
                >

                    <Card
                        className="
                            h-100
                            border-0
                            shadow-sm
                            recurring-summary-card
                        "
                    >

                        <Card.Body>

                            <p
                                className="
                                    text-muted
                                    small
                                    mb-2
                                "
                            >
                                Upcoming
                            </p>


                            <h4
                                className="
                                    fw-bold
                                    text-primary
                                    mb-1
                                    recurring-summary-value
                                "
                            >
                                {
                                    upcomingRecurringTransactions
                                }
                            </h4>


                            <small className="text-muted">
                                Scheduled ahead
                            </small>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>


            <Row className="g-3">

                <Col
                    xs={12}
                    sm={6}
                    lg={3}
                >

                    <Card
                        className="
                            h-100
                            border-0
                            shadow-sm
                            recurring-summary-card
                        "
                    >

                        <Card.Body>

                            <p
                                className="
                                    text-muted
                                    small
                                    mb-2
                                "
                            >
                                Inactive
                            </p>


                            <h5 className="fw-bold mb-1 recurring-summary-value">
                                {
                                    inactiveRecurringTransactions
                                }
                            </h5>


                            <small className="text-muted">
                                Disabled schedules
                            </small>

                        </Card.Body>

                    </Card>

                </Col>


                <Col
                    xs={12}
                    sm={6}
                    lg={3}
                >

                    <Card
                        className="
                            h-100
                            border-0
                            shadow-sm
                            recurring-summary-card
                        "
                    >

                        <Card.Body>

                            <p
                                className="
                                    text-muted
                                    small
                                    mb-2
                                "
                            >
                                Ended
                            </p>


                            <h5 className="fw-bold mb-1 recurring-summary-value">
                                {
                                    endedRecurringTransactions
                                }
                            </h5>


                            <small className="text-muted">
                                Finished schedules
                            </small>

                        </Card.Body>

                    </Card>

                </Col>


                <Col
                    xs={12}
                    sm={6}
                    lg={3}
                >

                    <Card
                        className="
                            h-100
                            border-0
                            shadow-sm
                            recurring-summary-card
                        "
                    >

                        <Card.Body>

                            <p
                                className="
                                    text-muted
                                    small
                                    mb-2
                                "
                            >
                                Recurring Income
                            </p>


                            <h5
                                className="
                                    fw-bold
                                    text-success
                                    mb-1
                                    recurring-summary-value
                                "
                            >
                                {formatCurrency(
                                    totalRecurringIncome
                                )}
                            </h5>


                            <small className="text-muted">
                                Total scheduled income
                            </small>

                        </Card.Body>

                    </Card>

                </Col>


                <Col
                    xs={12}
                    sm={6}
                    lg={3}
                >

                    <Card
                        className="
                            h-100
                            border-0
                            shadow-sm
                            recurring-summary-card
                        "
                    >

                        <Card.Body>

                            <p
                                className="
                                    text-muted
                                    small
                                    mb-2
                                "
                            >
                                Recurring Expense
                            </p>


                            <h5
                                className="
                                    fw-bold
                                    text-danger
                                    mb-1
                                    recurring-summary-value
                                "
                            >
                                {formatCurrency(
                                    totalRecurringExpense
                                )}
                            </h5>


                            <small className="text-muted">
                                Total scheduled expenses
                            </small>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>

        </div>
    );

}

export default RecurringSummaryCards;