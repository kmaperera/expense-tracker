import {
    useState
} from "react";

import {
    Button,
    Card,
    Form
} from "react-bootstrap";


function Reports() {

    const [
        reportType,
        setReportType
    ] = useState("monthly");


    return (
        <div>

            <div className="mb-4">

                <h2 className="fw-bold mb-1">
                    Reports & Analytics
                </h2>

                <p className="text-muted mb-0">
                    Analyze your income, expenses,
                    and financial activity.
                </p>

            </div>


            <Card
                className="
                    border-0
                    shadow-sm
                    mb-4
                "
            >

                <Card.Body>

                    <div
                        className="
                            d-flex
                            gap-2
                            flex-wrap
                        "
                    >

                        <Button
                            variant={
                                reportType === "monthly"
                                    ? "primary"
                                    : "outline-primary"
                            }
                            onClick={() =>
                                setReportType(
                                    "monthly"
                                )
                            }
                        >
                            Monthly
                        </Button>


                        <Button
                            variant={
                                reportType === "yearly"
                                    ? "primary"
                                    : "outline-primary"
                            }
                            onClick={() =>
                                setReportType(
                                    "yearly"
                                )
                            }
                        >
                            Yearly
                        </Button>


                        <Button
                            variant={
                                reportType === "custom"
                                    ? "primary"
                                    : "outline-primary"
                            }
                            onClick={() =>
                                setReportType(
                                    "custom"
                                )
                            }
                        >
                            Custom Range
                        </Button>

                    </div>

                </Card.Body>

            </Card>


            <Card
                className="
                    border-0
                    shadow-sm
                "
            >

                <Card.Body>

                    {reportType === "monthly" && (

                        <div>

                            <h5 className="fw-semibold">
                                Monthly Report
                            </h5>

                            <p className="text-muted mb-0">
                                Select a month and year
                                to generate your monthly report.
                            </p>

                        </div>

                    )}


                    {reportType === "yearly" && (

                        <div>

                            <h5 className="fw-semibold">
                                Yearly Report
                            </h5>

                            <p className="text-muted mb-0">
                                Select a year to generate
                                your yearly report.
                            </p>

                        </div>

                    )}


                    {reportType === "custom" && (

                        <div>

                            <h5 className="fw-semibold">
                                Custom Date Range
                            </h5>

                            <p className="text-muted mb-0">
                                Select a start date and
                                end date to generate a report.
                            </p>

                        </div>

                    )}

                </Card.Body>

            </Card>

        </div>
    );

}

export default Reports;