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
    getRecurringTransactions
} from "../../services/recurring.service";

import RecurringTransactionList
    from "../../components/recurring/RecurringTransactionList";

import AddRecurringTransactionModal
    from "../../components/recurring/AddRecurringTransactionModal";

import EditRecurringTransactionModal
    from "../../components/recurring/EditRecurringTransactionModal";


function RecurringTransactions() {

    const [
        recurringTransactions,
        setRecurringTransactions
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
        selectedRecurring,
        setSelectedRecurring
    ] = useState(null);


    const [
        showEditModal,
        setShowEditModal
    ] = useState(false);


    const handleEdit = (
        recurring
    ) => {

        setSelectedRecurring(
            recurring
        );

        setShowEditModal(
            true
        );

    };


    const handleRecurringUpdated = async () => {

        await loadRecurringTransactions();

    };


    const loadRecurringTransactions =
        async () => {

            setLoading(true);
            setError("");


            try {

                const data =
                    await getRecurringTransactions();


                setRecurringTransactions(
                    Array.isArray(data)
                        ? data
                        : []
                );

            } catch (error) {

                console.error(
                    "Failed to load recurring transactions:",
                    error
                );


                setError(
                    error.response?.data?.message ||
                    "Failed to load recurring transactions."
                );

            } finally {

                setLoading(false);

            }

        };

    const handleRecurringCreated = async () => {

        await loadRecurringTransactions();

    };


    useEffect(() => {

        loadRecurringTransactions();

    }, []);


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
                        Recurring Transactions
                    </h2>


                    <p className="text-muted mb-0">
                        Manage your scheduled income and expenses.
                    </p>

                </div>


                <Button
    onClick={() => {

        console.log(
            "Add recurring clicked"
        );

        setShowAddModal(true);

    }}
>
    Add Recurring Transaction
</Button>

            </div>


            {error && (

                <Alert variant="danger">
                    {error}
                </Alert>

            )}


            {loading ? (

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

            ) : (

                <RecurringTransactionList
                    recurringTransactions={
                        recurringTransactions
                    }

                    onEdit={
                        handleEdit
                    }
                />

            )}

            <AddRecurringTransactionModal
                show={
                    showAddModal
                }
                onHide={() =>
                    setShowAddModal(false)
                }
                onCreated={
                    handleRecurringCreated
                }
            />

            <EditRecurringTransactionModal
                show={
                    showEditModal
                }
                recurring={
                    selectedRecurring
                }
                onHide={() => {

                    setShowEditModal(false);

                    setSelectedRecurring(null);

                }}
                onUpdated={
                    handleRecurringUpdated
                }
            />

        </div>
    );

}

export default RecurringTransactions;