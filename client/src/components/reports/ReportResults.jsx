import ReportSummaryCards
    from "./ReportSummaryCards";

import CategoryBreakdown
    from "./CategoryBreakdown";

import ReportTransactions
    from "./ReportTransactions";


function ReportResults({
    report
}) {

    if (!report) {
        return null;
    }


    return (
        <div className="mt-4">

            <ReportSummaryCards
                summary={
                    report.summary
                }
            />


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

        </div>
    );

}

export default ReportResults;