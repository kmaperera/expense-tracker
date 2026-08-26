import {
    useState
} from "react";

import {
    Button,
    Card,
} from "react-bootstrap";

import MonthlyReportForm
    from "../../components/reports/MonthlyReportForm";

import YearlyReportForm
    from "../../components/reports/YearlyReportForm";

import CustomReportForm
    from "../../components/reports/CustomReportForm";


function Reports() {

    const [
        reportType,
        setReportType
    ] = useState("monthly");

    const [
        report,
        setReport
    ] = useState(null);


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
                            onClick={() => {
                                setReportType(
                                    "monthly"
                                );
                                setReport(null);
                            }}
                        >
                            Monthly
                        </Button>


                        <Button
                            variant={
                                reportType === "yearly"
                                    ? "primary"
                                    : "outline-primary"
                            }
                            onClick={() => {
                                setReportType(
                                    "yearly"
                                );
                                setReport(null);
                            }}
                        >
                            Yearly
                        </Button>


                        <Button
                            variant={
                                reportType === "custom"
                                    ? "primary"
                                    : "outline-primary"
                            }
                            onClick={() => {
                                setReportType(
                                    "custom"
                                );
                                setReport(null);
                            }}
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

                            <div className="mb-4">

                                <h5 className="fw-semibold mb-1">
                                    Monthly Report
                                </h5>

                                <p className="text-muted mb-0">
                                    Select a month and year
                                    to analyze your financial activity.
                                </p>

                            </div>


                            <MonthlyReportForm
                                onReportGenerated={
                                    setReport
                                }
                            />

                            {report && (

                                <pre
                                    className="
                                        bg-light
                                        border
                                        rounded
                                        p-3
                                        mt-4
                                    "
                                >
                                    {JSON.stringify(
                                        report,
                                        null,
                                        2
                                    )}
                                </pre>

                            )}

                        </div>

                    )}


                    {reportType === "yearly" && (

                        <div>

                            <div className="mb-4">

                                <h5 className="fw-semibold mb-1">
                                    Yearly Report
                                </h5>

                                <p className="text-muted mb-0">
                                    Select a year to analyze
                                    your financial activity.
                                </p>

                            </div>


                            <YearlyReportForm
                                onReportGenerated={
                                    setReport
                                }
                            />


                            {report && (

                                <pre
                                    className="
                                        bg-light
                                        border
                                        rounded
                                        p-3
                                        mt-4
                                    "
                                >
                                    {JSON.stringify(
                                        report,
                                        null,
                                        2
                                    )}
                                </pre>

                            )}

                        </div>

                    )}


                    {reportType === "custom" && (

                        <div>

                            <div className="mb-4">

                                <h5 className="fw-semibold mb-1">
                                    Custom Date Range Report
                                </h5>

                                <p className="text-muted mb-0">
                                    Select a start date and end date
                                    to analyze your financial activity.
                                </p>

                            </div>


                            <CustomReportForm
                                onReportGenerated={
                                    setReport
                                }
                            />


                            {report && (

                                <pre
                                    className="
                                        bg-light
                                        border
                                        rounded
                                        p-3
                                        mt-4
                                    "
                                >
                                    {JSON.stringify(
                                        report,
                                        null,
                                        2
                                    )}
                                </pre>

                            )}

                        </div>

                    )}

                </Card.Body>

            </Card>

        </div>
    );

}

export default Reports;