import {
    Alert
} from "react-bootstrap";

import ReportSummaryCards
    from "./ReportSummaryCards";

import CategoryBreakdown
    from "./CategoryBreakdown";

import ReportTransactions
    from "./ReportTransactions";

import YearlyTrendChart
    from "../charts/YearlyTrendChart";

import ReportCategoryChart
    from "../charts/ReportCategoryChart";


function ReportResults({
    report,
    showYearlyTrend = false
}) {

    if (!report) {
        return null;
    }


    const transactionCount =
        Number(
            report.summary?.transactionCount || 0
        );


    const hasTransactions =
        transactionCount > 0;


    return (
        <div className="mt-4 report-results">

            <ReportSummaryCards
                summary={
                    report.summary
                }
            />


            {!hasTransactions && (

                <Alert
                    variant="info"
                    className="mt-4 mb-0"
                >
                    No transactions were found
                    for the selected report period.
                </Alert>

            )}


            {hasTransactions && (

                <>

                    {showYearlyTrend &&
                        Array.isArray(
                            report.monthlyBreakdown
                        ) && (

                            <div className="mt-4 report-result-section">

                                <YearlyTrendChart
                                    data={
                                        report.monthlyBreakdown
                                    }
                                />

                            </div>

                    )}

                    <div className="mt-4 report-result-section">

                        <ReportCategoryChart
                            data={
                                report.categoryBreakdown ||
                                []
                            }
                        />

                    </div>

                    <div className="mt-4 report-result-section">

                        <CategoryBreakdown
                            categories={
                                report.categoryBreakdown ||
                                []
                            }
                        />

                    </div>


                    {Array.isArray(
                        report.transactions
                    ) && (

                        <div className="mt-4 report-result-section">

                            <ReportTransactions
                                transactions={
                                    report.transactions
                                }
                            />

                        </div>

                    )}

                </>

            )}

        </div>
    );

}

export default ReportResults;