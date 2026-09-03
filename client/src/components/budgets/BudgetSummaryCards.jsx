import {
    Card,
    Col,
    ProgressBar,
    Row
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function BudgetSummaryCards({
    summary
}) {

    const totalBudgeted =
        Number(
            summary?.totalBudgeted ||
            0
        );


    const totalActual =
        Number(
            summary?.totalActual ||
            0
        );


    const totalVariance =
        Number(
            summary?.totalVariance ||
            0
        );


    const overallUtilization =
        Number(
            summary?.overallUtilization ||
            0
        );


    const progressValue =
        Math.min(
            overallUtilization,
            100
        );


    let progressVariant =
        "success";


    if (
        overallUtilization >= 100
    ) {

        progressVariant =
            "danger";

    } else if (
        overallUtilization >= 80
    ) {

        progressVariant =
            "warning";

    }


    return (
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
                        budget-summary-card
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
                            Total Budgeted
                        </p>


                        <h4
                            className="
                                fw-bold
                                mb-0
                                budget-summary-value
                            "
                        >
                            {formatCurrency(
                                totalBudgeted
                            )}
                        </h4>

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
                        budget-summary-card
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
                            Actual Spending
                        </p>


                        <h4
                            className="
                                fw-bold
                                mb-0
                                budget-summary-value
                            "
                        >
                            {formatCurrency(
                                totalActual
                            )}
                        </h4>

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
                        budget-summary-card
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
                            Total Variance
                        </p>


                        <h4
                            className={
                                `
                                fw-bold
                                mb-1
                                budget-summary-value
                                ${
                                    totalVariance >= 0
                                        ? "text-success"
                                        : "text-danger"
                                }
                                `
                            }
                        >
                            {formatCurrency(
                                totalVariance
                            )}
                        </h4>


                        <small className="text-muted">

                            {totalVariance >= 0
                                ? "Remaining within budget"
                                : "Amount over budget"}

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
                        budget-summary-card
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
                            Overall Utilization
                        </p>


                        <div
                            className="
                                d-flex
                                justify-content-between
                                align-items-center
                                mb-2
                            "
                        >

                            <h4
                                className="
                                    fw-bold
                                    mb-0
                                    budget-summary-value
                                "
                            >
                                {
                                    overallUtilization.toFixed(
                                        1
                                    )
                                }%
                            </h4>

                        </div>


                        <ProgressBar
                            now={
                                progressValue
                            }
                            variant={
                                progressVariant
                            }
                            style={{
                                height: "8px"
                            }}
                        />

                    </Card.Body>

                </Card>

            </Col>

        </Row>
    );

}

export default BudgetSummaryCards;