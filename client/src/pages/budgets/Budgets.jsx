import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Button,
    Spinner
} from "react-bootstrap";

import {
    getBudgets,
    getBudgetById,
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
        budgetProgress,
        setBudgetProgress
    ] = useState({});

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


    const [
        budgetProgressError,
        setBudgetProgressError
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

    const handleBudgetUpdated = async () => {

        await loadBudgets();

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

        await loadBudgets();

    };

    const handleBudgetCreated = async () => {

        await loadBudgets();

    };

    const loadBudgets = async () => {

        setLoading(true);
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
                loadBudgetProgress(
                    budgetList
                ),

                loadBudgetVsActual(),

                loadSpendingAlerts()
            ]);

        } catch (error) {

            console.error(
                "Failed to load budgets:",
                error
            );


            setBudgets([]);

            setBudgetProgress({});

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
                error.response?.data?.message ||
                "Failed to load budgets."
            );

        } finally {

            setLoading(false);

        }

    };

    const loadBudgetProgress = async (
        budgetList
    ) => {

        setBudgetProgressError("");


        if (
            !Array.isArray(budgetList) ||
            budgetList.length === 0
        ) {

            setBudgetProgress({});

            return;

        }


        const results =
            await Promise.allSettled(
                budgetList.map(
                    (budget) =>
                        getBudgetById(
                            budget.id
                        )
                )
            );


        const progressMap = {};

        let failedCount = 0;


        results.forEach(
            (
                result,
                index
            ) => {

                if (
                    result.status ===
                    "fulfilled"
                ) {

                    progressMap[
                        budgetList[index].id
                    ] =
                        result.value?.spending ||
                        null;

                } else {

                    failedCount += 1;


                    console.error(
                        `Failed to load progress for budget ${budgetList[index].id}:`,
                        result.reason
                    );

                }

            }
        );


        setBudgetProgress(
            progressMap
        );


        if (failedCount > 0) {

            setBudgetProgressError(
                failedCount === budgetList.length
                    ? "Budget progress could not be loaded."
                    : "Some budget progress information could not be loaded."
            );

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
                >
                    Add Budget
                </Button>

            </div>


            {error ? (

                <Alert variant="danger">

                    <div className="fw-semibold mb-1">
                        Unable to load budgets
                    </div>

                    <div className="small">
                        {error}
                    </div>

                    <Button
                        variant="outline-danger"
                        size="sm"
                        className="mt-3"
                        onClick={loadBudgets}
                    >
                        Try Again
                    </Button>

                </Alert>

            ) : budgets.length === 0 ? (

                <Alert variant="info">

                    <div className="fw-semibold mb-1">
                        No budgets yet
                    </div>

                    <div className="small">
                        Create a budget to start tracking
                        your spending.
                    </div>

                    <Button
                        size="sm"
                        className="mt-3"
                        onClick={() =>
                            setShowAddModal(true)
                        }
                    >
                        Add Budget
                    </Button>

                </Alert>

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

                        <div className="mb-4">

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

                        <div className="mb-4">

                            <SpendingAlerts
                                data={
                                    spendingAlerts
                                }
                            />

                        </div>

                    )}


                    {budgetProgressError && (

                        <Alert
                            variant="warning"
                            className="mb-3"
                        >
                            {budgetProgressError}
                        </Alert>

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

                        <div className="mt-4">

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