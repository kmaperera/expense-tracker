import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Col,
    Row,
    Spinner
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
        monthlyOverview,
        setMonthlyOverview
    ] = useState([]);


    useEffect(() => {

        const loadDashboard = async () => {

            setLoading(true);
            setError("");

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


                if (failedRequests.length > 0) {

                    setError(
                        "Some dashboard data could not be loaded."
                    );

                }


            } catch (error) {

                console.error(
                    "Dashboard error:",
                    error
                );

                setError(
                    "Failed to load dashboard data."
                );

            } finally {

                setLoading(false);

            }

        };


        loadDashboard();

    }, []);


    if (loading) {

        return (
            <div
                className="
                    d-flex
                    justify-content-center
                    align-items-center
                    py-5
                "
            >

                <Spinner animation="border" />

            </div>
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

                <Alert variant="danger">
                    {error}
                </Alert>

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