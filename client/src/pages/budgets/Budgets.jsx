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


                await loadBudgetProgress(
                    budgetList
                );

                await loadBudgetVsActual();

                await loadSpendingAlerts();

            } catch (error) {

                console.error(
                    "Failed to load budgets:",
                    error
                );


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

        if (
            !Array.isArray(budgetList) ||
            budgetList.length === 0
        ) {

            setBudgetProgress({});

            return;

        }


        try {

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


            results.forEach(
                (
                    result,
                    index
                ) => {

                    if (
                        result.status ===
                        "fulfilled"
                    ) {

                        const budget =
                            result.value;


                        progressMap[
                            budgetList[index].id
                        ] =
                            budget.spending || null;

                    } else {

                        console.error(
                            `Failed to load budget progress for budget ${budgetList[index].id}:`,
                            result.reason
                        );

                    }

                }
            );


            setBudgetProgress(
                progressMap
            );

        } catch (error) {

            console.error(
                "Failed to load budget progress:",
                error
            );

        }

    };

    const loadBudgetVsActual = async () => {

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

        }

    };

    const loadSpendingAlerts = async () => {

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


            {error && (

                <Alert variant="danger">
                    {error}
                </Alert>

            )}

            <div className="mb-4">

                <SpendingAlerts
                    data={
                        spendingAlerts
                    }
                />

            </div>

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

            <div className="mt-4">

                <BudgetVsActualTable
                    budgets={
                        budgetVsActual.budgets
                    }
                />

            </div>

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