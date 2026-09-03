import {
    Card,
    Col,
    ProgressBar,
    Row
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function GoalSummaryCards({
    summary
}) {

    const totalGoals =
        Number(
            summary?.totalGoals ||
            0
        );


    const completedGoals =
        Number(
            summary?.completedGoals ||
            0
        );


    const inProgressGoals =
        Number(
            summary?.inProgressGoals ||
            0
        );


    const overdueGoals =
        Number(
            summary?.overdueGoals ||
            0
        );


    const totalTargetAmount =
        Number(
            summary?.totalTargetAmount ||
            0
        );


    const totalSavedAmount =
        Number(
            summary?.totalSavedAmount ||
            0
        );


    const totalRemainingAmount =
        Number(
            summary?.totalRemainingAmount ||
            0
        );


    const overallProgressPercentage =
        Number(
            summary?.overallProgressPercentage ||
            0
        );


    const progressValue =
        Math.min(
            overallProgressPercentage,
            100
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
                            goal-summary-card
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
                                Total Goals
                            </p>


                            <h4 className="fw-bold mb-1 goal-summary-value">
                                {totalGoals}
                            </h4>


                            <small className="text-muted">
                                All financial goals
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
                            goal-summary-card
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
                                Completed
                            </p>


                            <h4
                                className="
                                    fw-bold
                                    text-success
                                    mb-1
                                    goal-summary-value
                                "
                            >
                                {completedGoals}
                            </h4>


                            <small className="text-muted">
                                Goals achieved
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
                            goal-summary-card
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
                                In Progress
                            </p>


                            <h4
                                className="
                                    fw-bold
                                    text-primary
                                    mb-1
                                    goal-summary-value
                                "
                            >
                                {inProgressGoals}
                            </h4>


                            <small className="text-muted">
                                Active goals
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
                            goal-summary-card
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
                                Overdue
                            </p>


                            <h4
                                className={
                                    `
                                    fw-bold
                                    mb-1
                                    goal-summary-value
                                    ${
                                        overdueGoals > 0
                                            ? "text-danger"
                                            : ""
                                    }
                                    `
                                }
                            >
                                {overdueGoals}
                            </h4>


                            <small className="text-muted">
                                Past target date
                            </small>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>


            <Row className="g-3">

                <Col
                    xs={12}
                    md={4}
                >

                    <Card
                        className="
                            h-100
                            border-0
                            shadow-sm
                            goal-summary-card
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
                                Total Target
                            </p>


                            <h5 className="fw-bold mb-0 goal-summary-value">
                                {formatCurrency(
                                    totalTargetAmount
                                )}
                            </h5>

                        </Card.Body>

                    </Card>

                </Col>


                <Col
                    xs={12}
                    md={4}
                >

                    <Card
                        className="
                            h-100
                            border-0
                            shadow-sm
                            goal-summary-card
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
                                Total Saved
                            </p>


                            <h5
                                className="
                                    fw-bold
                                    text-success
                                    mb-0
                                    goal-summary-value
                                "
                            >
                                {formatCurrency(
                                    totalSavedAmount
                                )}
                            </h5>

                        </Card.Body>

                    </Card>

                </Col>


                <Col
                    xs={12}
                    md={4}
                >

                    <Card
                        className="
                            h-100
                            border-0
                            shadow-sm
                            goal-summary-card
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
                                Total Remaining
                            </p>


                            <h5 className="fw-bold mb-0 goal-summary-value">
                                {formatCurrency(
                                    totalRemainingAmount
                                )}
                            </h5>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>


            <Card
                className="
                    border-0
                    shadow-sm
                    mt-3
                    goal-overall-progress-card
                "
            >

                <Card.Body>

                    <div
                        className="
                            d-flex
                            justify-content-between
                            align-items-center
                            mb-2
                            goal-overall-progress-header
                        "
                    >

                        <div>

                            <p
                                className="
                                    text-muted
                                    small
                                    mb-1
                                "
                            >
                                Overall Goal Progress
                            </p>


                            <small className="text-muted">
                                Progress across all financial goals
                            </small>

                        </div>


                        <h5 className="fw-bold mb-0 goal-summary-value">
                            {
                                overallProgressPercentage.toFixed(
                                    1
                                )
                            }%
                        </h5>

                    </div>


                    <ProgressBar
                        now={
                            progressValue
                        }
                        variant="success"
                        style={{
                            height: "9px"
                        }}
                    />

                </Card.Body>

            </Card>

        </div>
    );

}

export default GoalSummaryCards;