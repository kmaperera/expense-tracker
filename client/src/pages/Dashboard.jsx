import {
    useEffect,
    useState
} from "react";

import {
    Col,
    Row
} from "react-bootstrap";

import StatCard
    from "../components/dashboard/StatCard";

import RecentTransactions
    from "../components/dashboard/RecentTransactions";

import ExpenseBreakdown
    from "../components/dashboard/ExpenseBreakdown";

import {
    getDashboardSummary,
    getRecentTransactions,
    getExpenseByCategory,
    getMonthlyOverview
} from "../services/dashboard.service";

import {
    formatCurrency
} from "../utils/formatCurrency";

import IncomeExpenseChart
    from "../components/charts/IncomeExpenseChart";

import ExpenseCategoryChart
    from "../components/charts/ExpenseCategoryChart";

import LoadingState
    from "../components/common/LoadingState";

import ErrorState
    from "../components/common/ErrorState";

import {
    getApiErrorMessage
} from "../utils/getApiErrorMessage";


function Dashboard() {

    const [summary, setSummary] =
        useState(null);

    const [
        recentTransactions,
        setRecentTransactions
    ] = useState([]);

    const [
        expenseByCategory,
        setExpenseByCategory
    ] = useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [
        errorVariant,
        setErrorVariant
    ] = useState("danger");

    const [
        monthlyOverview,
        setMonthlyOverview
    ] = useState([]);


    const loadDashboard = async () => {

        setLoading(true);
        setError("");
        setErrorVariant("danger");

        try {

            const results =
                await Promise.allSettled([

                    getDashboardSummary(),
                    getRecentTransactions(),
                    getExpenseByCategory(),
                    getMonthlyOverview()

                ]);


            const [
                summaryResult,
                recentResult,
                expenseResult,
                monthlyResult
            ] = results;


            if (
                summaryResult.status ===
                "fulfilled"
            ) {

                setSummary(
                    summaryResult.value
                );

            } else {

                setSummary(null);

                console.error(
                    "Summary API failed:",
                    summaryResult.reason
                );

            }


            if (
                recentResult.status ===
                "fulfilled"
            ) {

                setRecentTransactions(
                    Array.isArray(
                        recentResult.value
                    )
                        ? recentResult.value
                        : []
                );

            } else {

                setRecentTransactions([]);

                console.error(
                    "Recent transactions API failed:",
                    recentResult.reason
                );

            }


            if (
                expenseResult.status ===
                "fulfilled"
            ) {

                setExpenseByCategory(
                    Array.isArray(
                        expenseResult.value
                    )
                        ? expenseResult.value
                        : []
                );

            } else {

                setExpenseByCategory([]);

                console.error(
                    "Expense category API failed:",
                    expenseResult.reason
                );

            }


            if (
                monthlyResult.status ===
                "fulfilled"
            ) {

                setMonthlyOverview(
                    Array.isArray(
                        monthlyResult.value
                    )
                        ? monthlyResult.value
                        : []
                );

            } else {

                setMonthlyOverview([]);

                console.error(
                    "Monthly overview API failed:",
                    monthlyResult.reason
                );

            }


            const failedRequests =
                results.filter(
                    (result) =>
                        result.status ===
                        "rejected"
                );


            if (
                failedRequests.length ===
                results.length
            ) {

                setErrorVariant(
                    "danger"
                );

                setError(
                    "Dashboard data could not be loaded."
                );

            } else if (
                failedRequests.length > 0
            ) {

                setErrorVariant(
                    "warning"
                );

                setError(
                    "Some dashboard data could not be loaded."
                );

            }

        } catch (error) {

            console.error(
                "Dashboard error:",
                error
            );


            setErrorVariant(
                "danger"
            );

            setError(
                getApiErrorMessage(
                    error,
                    "Failed to load dashboard data."
                )
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadDashboard();

    }, []);


    if (loading) {

        return (
            <LoadingState
                message="Loading dashboard..."
            />
        );

    }


    return (
        <div>

            <div className="mb-4">

                <h2
                    className="
                        fw-bold
                        mb-1
                    "
                >
                    Dashboard
                </h2>

                <p
                    className="
                        text-muted
                        mb-0
                    "
                >
                    Overview of your financial activity.
                </p>

            </div>


            {error && (

                <ErrorState
                    title={
                        errorVariant === "warning"
                            ? "Some dashboard data is unavailable"
                            : "Unable to load dashboard"
                    }
                    message={
                        error
                    }
                    onRetry={
                        loadDashboard
                    }
                    variant={
                        errorVariant
                    }
                />

            )}


            <Row className="g-3 mb-4">

                <Col
                    xs={12}
                    sm={6}
                    xl={3}
                >

                    <StatCard
                        title="Total Income"
                        value={
                            formatCurrency(
                                summary?.totalIncome
                            )
                        }
                        subtitle={
                            `${summary?.incomeTransactionCount || 0} transactions`
                        }
                    />

                </Col>


                <Col
                    xs={12}
                    sm={6}
                    xl={3}
                >

                    <StatCard
                        title="Total Expense"
                        value={
                            formatCurrency(
                                summary?.totalExpense
                            )
                        }
                        subtitle={
                            `${summary?.expenseTransactionCount || 0} transactions`
                        }
                    />

                </Col>


                <Col
                    xs={12}
                    sm={6}
                    xl={3}
                >

                    <StatCard
                        title="Current Balance"
                        value={
                            formatCurrency(
                                summary?.currentBalance
                            )
                        }
                    />

                </Col>


                <Col
                    xs={12}
                    sm={6}
                    xl={3}
                >

                    <StatCard
                        title="Total Transactions"
                        value={
                            summary
                                ?.totalTransactions ||
                            0
                        }
                    />

                </Col>

            </Row>

            <Row className="g-4 mb-4">

                <Col xs={12}>

                    <IncomeExpenseChart
                        data={
                            monthlyOverview
                        }
                    />

                </Col>

            </Row>


            <Row className="g-4 mb-4">

                <Col
                    xs={12}
                    xl={7}
                >

                    <ExpenseCategoryChart
                        data={
                            expenseByCategory
                        }
                    />

                </Col>


                <Col
                    xs={12}
                    xl={5}
                >

                    <ExpenseBreakdown
                        expenses={
                            expenseByCategory
                        }
                    />

                </Col>

            </Row>


            <Row className="g-4">

                <Col xs={12}>

                    <RecentTransactions
                        transactions={
                            recentTransactions
                        }
                    />

                </Col>

            </Row>

        </div>
    );

}

export default Dashboard;