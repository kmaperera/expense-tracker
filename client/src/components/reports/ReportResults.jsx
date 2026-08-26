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
        <div className="mt-4">

            <ReportSummaryCards
                summary={
                    report.summary
                }
            />

            {showYearlyTrend &&
                Array.isArray(
                    report.monthlyBreakdown
                ) && (

                    <div className="mt-4">

                        <YearlyTrendChart
                            data={
                                report.monthlyBreakdown
                            }
                        />

                    </div>

            )}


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

                    <div className="mt-4">

                        <CategoryBreakdown
                            categories={
                                report.categoryBreakdown ||
                                []
                            }
                        />

                    </div>


                    <div className="mt-4">

                        <ReportTransactions
                            transactions={
                                report.transactions ||
                                []
                            }
                        />

                    </div>

                </>

            )}

        </div>
    );

}

export default ReportResults;