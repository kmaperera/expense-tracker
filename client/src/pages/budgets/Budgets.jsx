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
    getBudgets
} from "../../services/budget.service";

import BudgetTable
    from "../../components/budgets/BudgetTable";

import AddBudgetModal
    from "../../components/budgets/AddBudgetModal";

import EditBudgetModal
    from "../../components/budgets/EditBudgetModal";

import DeleteBudgetModal
    from "../../components/budgets/DeleteBudgetModal";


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


                setBudgets(
                    Array.isArray(data)
                        ? data
                        : []
                );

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


            <BudgetTable
                budgets={
                    budgets
                }
                onEdit={
                    handleEdit
                }
                onDelete={
                    handleDelete
                }
            />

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