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

import ReportResults
    from "../../components/reports/ReportResults";

import ExportCSVButton
    from "../../components/reports/ExportCSVButton";

import ExportPDFButton
    from "../../components/reports/ExportPDFButton";

import ReportPlaceholder
    from "../../components/reports/ReportPlaceholder";


function Reports() {

    const [
        reportType,
        setReportType
    ] = useState("monthly");

    const [
        report,
        setReport
    ] = useState(null);

    const [
        exportParams,
        setExportParams
    ] = useState({});

    const handleMonthlyReportGenerated = (
        generatedReport
    ) => {

        setReport(
            generatedReport
        );

        if (!generatedReport) {

            setExportParams({});
            return;

        }

        const {
            year,
            month
        } = generatedReport.period;


        const startDate =
            `${year}-${String(
                month
            ).padStart(2, "0")}-01`;


        const lastDay =
            new Date(
                year,
                month,
                0
            ).getDate();


        const endDate =
            `${year}-${String(
                month
            ).padStart(2, "0")}-${String(
                lastDay
            ).padStart(2, "0")}`;


        setExportParams({
            startDate,
            endDate
        });

    };

    const handleYearlyReportGenerated = (
        generatedReport
    ) => {

        setReport(
            generatedReport
        );

        if (!generatedReport) {

            setExportParams({});
            return;

        }


        const {
            year
        } = generatedReport.period;


        setExportParams({

            startDate:
                `${year}-01-01`,

            endDate:
                `${year}-12-31`

        });

    };

    const handleCustomReportGenerated = (
        generatedReport
    ) => {

        setReport(
            generatedReport
        );

        if (!generatedReport) {

            setExportParams({});
            return;

        }


        setExportParams({

            startDate:
                generatedReport.period.startDate,

            endDate:
                generatedReport.period.endDate

        });

    };


    return (
        <div>

            <div
                className="
                    d-flex
                    justify-content-between
                    align-items-center
                    flex-wrap
                    gap-3
                    mb-4
                "
            >

                <div>

                    <h2 className="fw-bold mb-1">
                        Reports & Analytics
                    </h2>

                    <p className="text-muted mb-0">
                        Analyze your income, expenses,
                        and financial activity.
                    </p>

                </div>


                <div
                    className="
                        d-flex
                        gap-2
                        flex-wrap
                    "
                >

                    <ExportCSVButton
                        params={
                            exportParams
                        }
                        disabled={
                            !report
                        }
                    />


                    <ExportPDFButton
                        params={
                            exportParams
                        }
                        disabled={
                            !report
                        }
                    />

                </div>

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

                                setExportParams({});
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

                                setExportParams({});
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

                                setExportParams({});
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
                                    handleMonthlyReportGenerated
                                }
                            />

                            {!report && (
                                <ReportPlaceholder />
                            )}

                            <ReportResults
                                report={
                                    report
                                }
                            />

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
                                    handleYearlyReportGenerated
                                }
                            />

                            {!report && (
                                <ReportPlaceholder />
                            )}

                            <ReportResults
                                report={
                                    report
                                }
                                showYearlyTrend
                            />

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
                                    handleCustomReportGenerated
                                }
                            />

                            {!report && (
                                <ReportPlaceholder />
                            )}

                            <ReportResults
                                report={
                                    report
                                }
                            />

                        </div>

                    )}

                </Card.Body>

            </Card>

        </div>
    );

}

export default Reports;