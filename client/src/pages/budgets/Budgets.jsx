import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Button
} from "react-bootstrap";

import {
    getBudgets,
    getBudgetVsActual,
    getSpendingAlerts
} from "../../services/budget.service";

import BudgetTable
    from "../../components/budgets/BudgetTable";

import AddBudgetModal
    from "../../components/budgets/AddBudgetModal";

import EditBudgetModal
    from "../../components/budgets/EditBudgetModal";

import DeleteBudgetModal
    from "../../components/budgets/DeleteBudgetModal";

import BudgetVsActualTable
    from "../../components/budgets/BudgetVsActualTable";

import SpendingAlerts
    from "../../components/budgets/SpendingAlerts";

import BudgetSummaryCards
    from "../../components/budgets/BudgetSummaryCards";

import ErrorState
    from "../../components/common/ErrorState";

import LoadingState
    from "../../components/common/LoadingState";

import EmptyState from "../../components/common/EmptyState";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


function Budgets() {

    const [
        budgets,
        setBudgets
    ] = useState([]);

    const [
        loading,
        setLoading
    ] = useState(true);

    const [
        refreshing,
        setRefreshing
    ] = useState(false);

    const [
        error,
        setError
    ] = useState("");

    const [
        showAddModal,
        setShowAddModal
    ] = useState(false);

    const [
        selectedBudget,
        setSelectedBudget
    ] = useState(null);

    const [
        showEditModal,
        setShowEditModal
    ] = useState(false);

    const [
        showDeleteModal,
        setShowDeleteModal
    ] = useState(false);

    const [
        budgetVsActual,
        setBudgetVsActual
    ] = useState({
        summary: null,
        budgets: []
    });

    const [
        spendingAlerts,
        setSpendingAlerts
    ] = useState({
        summary: {
            totalAlerts: 0,
            warnings: 0,
            limitReached: 0,
            overspent: 0
        },
        alerts: []
    });

    const [
        budgetVsActualError,
        setBudgetVsActualError
    ] = useState("");


    const [
        spendingAlertsError,
        setSpendingAlertsError
    ] = useState("");

    const handleEdit = (
        budget
    ) => {

        setSelectedBudget(
            budget
        );

        setShowEditModal(
            true
        );

    };

    const handleBudgetCreated = async () => {

        await loadBudgets(
            true
        );

    };

    const handleBudgetUpdated = async () => {

        await loadBudgets(
            true
        );

    };

    const handleDelete = (
        budget
    ) => {

        setSelectedBudget(
            budget
        );

        setShowDeleteModal(
            true
        );

    };

    const handleBudgetDeleted = async () => {

        await loadBudgets(
            true
        );

    };

    const loadBudgets = async (
        isRefresh = false
    ) => {

        if (isRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }
        setError("");


        try {

            const data =
                await getBudgets();


            const budgetList =
                Array.isArray(data)
                    ? data
                    : [];


            setBudgets(
                budgetList
            );


            await Promise.all([
                loadBudgetVsActual(),
                loadSpendingAlerts()
            ]);

        } catch (error) {

            console.error(
                "Failed to load budgets:",
                error
            );


            if (!isRefresh) {

                setBudgets([]);

            }


            setBudgetVsActual({
                summary: null,
                budgets: []
            });


            setSpendingAlerts({
                summary: {
                    totalAlerts: 0,
                    warnings: 0,
                    limitReached: 0,
                    overspent: 0
                },
                alerts: []
            });


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to load budgets."
                )
            );

        } finally {

            if (isRefresh) {

                setRefreshing(false);

            } else {

                setLoading(false);

            }

        }

    };

    const loadBudgetVsActual = async () => {

        setBudgetVsActualError("");


        try {

            const data =
                await getBudgetVsActual();


            setBudgetVsActual({

                summary:
                    data?.summary ||
                    null,

                budgets:
                    Array.isArray(
                        data?.budgets
                    )
                        ? data.budgets
                        : []

            });

        } catch (error) {

            console.error(
                "Failed to load budget vs actual:",
                error
            );


            setBudgetVsActual({
                summary: null,
                budgets: []
            });


            setBudgetVsActualError(
                error.response?.data?.message ||
                "Budget comparison could not be loaded."
            );

        }

    };

    const loadSpendingAlerts = async () => {

        setSpendingAlertsError("");


        try {

            const data =
                await getSpendingAlerts();


            setSpendingAlerts({

                summary:
                    data?.summary || {
                        totalAlerts: 0,
                        warnings: 0,
                        limitReached: 0,
                        overspent: 0
                    },

                alerts:
                    Array.isArray(
                        data?.alerts
                    )
                        ? data.alerts
                        : []

            });

        } catch (error) {

            console.error(
                "Failed to load spending alerts:",
                error
            );


            setSpendingAlerts({
                summary: {
                    totalAlerts: 0,
                    warnings: 0,
                    limitReached: 0,
                    overspent: 0
                },
                alerts: []
            });


            setSpendingAlertsError(
                error.response?.data?.message ||
                "Spending alerts could not be loaded."
            );

        }

    };


    useEffect(() => {

        loadBudgets();

    }, []);


    if (loading) {

        return (
            <LoadingState
                message="Loading budgets..."
            />
        );

    }

    const budgetProgress =
        Object.fromEntries(
            (
                budgetVsActual.budgets ||
                []
            ).map(
                (budget) => [

                    budget.budgetId,

                    {
                        spent:
                            Number(
                                budget.actual ||
                                0
                            ),

                        remaining:
                            Math.max(
                                Number(
                                    budget.budgeted ||
                                    0
                                ) -
                                Number(
                                    budget.actual ||
                                    0
                                ),
                                0
                            ),

                        percentage:
                            Number(
                                budget.utilization ||
                                0
                            )
                    }

                ]
            )
        );


    return (
        <div>

            <div className="page-header">

                <div>

                    <h2 className="fw-bold mb-1">
                        Budgets
                    </h2>

                    <p className="text-muted mb-0">
                        Plan and track your spending
                        against category budgets.
                    </p>

                </div>


                <Button
                    onClick={() =>
                        setShowAddModal(true)
                    }
                    disabled={
                        refreshing
                    }
                >
                    Add Budget
                </Button>

            </div>


            {refreshing && (

                <div className="small text-muted mb-3">
                    Refreshing budgets...
                </div>

            )}


            {error ? (

                <ErrorState
                    title="Unable to load budgets"
                    message={
                        error
                    }
                    onRetry={
                        loadBudgets
                    }
                />

            ) : budgets.length === 0 ? (

                <EmptyState
                    icon="💰"
                    title="No budgets yet"
                    message="Create your first budget to start tracking your spending."
                    actionText="Add Budget"
                    onAction={() =>
                        setShowAddModal(true)
                    }
                />

            ) : (

                <>

                    {budgetVsActualError ? (

                        <Alert
                            variant="warning"
                            className="mb-4"
                        >

                            <div className="fw-semibold">
                                Budget analysis unavailable
                            </div>

                            <div className="small">
                                {budgetVsActualError}
                            </div>

                        </Alert>

                    ) : (

                        <div
                            className="
                                mb-4
                                budget-section
                            "
                        >

                            <BudgetSummaryCards
                                summary={
                                    budgetVsActual.summary
                                }
                            />

                        </div>

                    )}


                    {spendingAlertsError ? (

                        <Alert
                            variant="warning"
                            className="mb-4"
                        >

                            <div className="fw-semibold">
                                Spending alerts unavailable
                            </div>

                            <div className="small">
                                {spendingAlertsError}
                            </div>

                        </Alert>

                    ) : (

                        <div
                            className="
                                mb-4
                                budget-section
                            "
                        >

                            <SpendingAlerts
                                data={
                                    spendingAlerts
                                }
                            />

                        </div>

                    )}

                    <BudgetTable
                        budgets={
                            budgets
                        }
                        progress={
                            budgetProgress
                        }
                        onEdit={
                            handleEdit
                        }
                        onDelete={
                            handleDelete
                        }
                    />


                    {!budgetVsActualError && (

                        <div
                            className="
                                mb-4
                                budget-section
                            "
                        >

                            <BudgetVsActualTable
                                budgets={
                                    budgetVsActual.budgets
                                }
                            />

                        </div>

                    )}

                </>

            )}

            <AddBudgetModal
                show={
                    showAddModal
                }
                onHide={() =>
                    setShowAddModal(false)
                }
                onCreated={
                    handleBudgetCreated
                }
            />

            <EditBudgetModal
                show={
                    showEditModal
                }
                budget={
                    selectedBudget
                }
                onHide={() => {

                    setShowEditModal(false);

                    setSelectedBudget(null);

                }}
                onUpdated={
                    handleBudgetUpdated
                }
            />

            <DeleteBudgetModal
                show={
                    showDeleteModal
                }
                budget={
                    selectedBudget
                }
                onHide={() => {

                    setShowDeleteModal(false);

                    setSelectedBudget(null);

                }}
                onDeleted={
                    handleBudgetDeleted
                }
            />

        </div>
    );

}

export default Budgets;