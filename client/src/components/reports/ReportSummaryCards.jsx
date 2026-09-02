import {
    Card,
    Col,
    Row
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function ReportSummaryCards({
    summary
}) {

    if (!summary) {
        return null;
    }


    return (
        <Row className="g-3">

            <Col
                xs={12}
                md={6}
                xl={3}
            >

                <Card
                    className="
                        border-0
                        shadow-sm
                        h-100
                        report-summary-card
                    "
                >

                    <Card.Body>

                        <div
                            className="
                                text-muted
                                small
                                mb-2
                            "
                        >
                            Total Income
                        </div>


                        <h4
                            className="
                                fw-bold
                                text-success
                                mb-0
                                report-summary-value
                            "
                        >
                            {formatCurrency(
                                summary.totalIncome
                            )}
                        </h4>

                    </Card.Body>

                </Card>

            </Col>


            <Col
                xs={12}
                md={6}
                xl={3}
            >

                <Card
                    className="
                        border-0
                        shadow-sm
                        h-100
                        report-summary-card
                    "
                >

                    <Card.Body>

                        <div
                            className="
                                text-muted
                                small
                                mb-2
                            "
                        >
                            Total Expense
                        </div>


                        <h4
                            className="
                                fw-bold
                                text-danger
                                mb-0
                                report-summary-value
                            "
                        >
                            {formatCurrency(
                                summary.totalExpense
                            )}
                        </h4>

                    </Card.Body>

                </Card>

            </Col>


            <Col
                xs={12}
                md={6}
                xl={3}
            >

                <Card
                    className="
                        border-0
                        shadow-sm
                        h-100
                        report-summary-card
                    "
                >

                    <Card.Body>

                        <div
                            className="
                                text-muted
                                small
                                mb-2
                            "
                        >
                            Balance
                        </div>


                        <h4
                            className={`
                                fw-bold
                                mb-0
                                report-summary-value
                                ${
                                    Number(
                                        summary.balance
                                    ) >= 0
                                        ? "text-success"
                                        : "text-danger"
                                }
                            `}
                        >
                            {formatCurrency(
                                summary.balance
                            )}
                        </h4>

                    </Card.Body>

                </Card>

            </Col>


            <Col
                xs={12}
                md={6}
                xl={3}
            >

                <Card
                    className="
                        border-0
                        shadow-sm
                        h-100
                        report-summary-card
                    "
                >

                    <Card.Body>

                        <div
                            className="
                                text-muted
                                small
                                mb-2
                            "
                        >
                            Transactions
                        </div>


                        <h4
                            className="
                                fw-bold
                                mb-0
                                report-summary-value
                            "
                        >
                            {Number(
                                summary.transactionCount || 0
                            )}
                        </h4>

                    </Card.Body>

                </Card>

            </Col>

        </Row>
    );

}

export default ReportSummaryCards;