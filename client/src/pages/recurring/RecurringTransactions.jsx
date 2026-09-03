import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Button
} from "react-bootstrap";

import {
    getRecurringTransactions,
    getRecurringSummary,    
    generateDueTransactions
} from "../../services/recurring.service";

import RecurringTransactionList
    from "../../components/recurring/RecurringTransactionList";

import AddRecurringTransactionModal
    from "../../components/recurring/AddRecurringTransactionModal";

import EditRecurringTransactionModal
    from "../../components/recurring/EditRecurringTransactionModal";

import DeleteRecurringTransactionModal
    from "../../components/recurring/DeleteRecurringTransactionModal";

import RecurringSummaryCards
    from "../../components/recurring/RecurringSummaryCards";

import LoadingState
    from "../../components/common/LoadingState";

import ErrorState
    from "../../components/common/ErrorState";

import EmptyState
    from "../../components/common/EmptyState";

import LoadingButton
    from "../../components/common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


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
        selectedRecurring,
        setSelectedRecurring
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
        generating,
        setGenerating
    ] = useState(false);


    const [
        generateMessage,
        setGenerateMessage
    ] = useState("");


    const [
        generateError,
        setGenerateError
    ] = useState("");


    const [
        summaryError,
        setSummaryError
    ] = useState("");


    const [
        recurringSummary,
        setRecurringSummary
    ] = useState(null);


    const [
        generateMessageVariant,
        setGenerateMessageVariant
    ] = useState("success");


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

    const handleDelete = (
        recurring
    ) => {

        setSelectedRecurring(
            recurring
        );

        setShowDeleteModal(
            true
        );

    };

    const loadRecurringSummary = async () => {

        setSummaryError("");


        try {

            const data =
                await getRecurringSummary();


            setRecurringSummary(
                data || null
            );

        } catch (error) {

            console.error(
                "Failed to load recurring transaction summary:",
                error
            );


            setRecurringSummary(null);


            setSummaryError(
                getApiErrorMessage(
                    error,
                    "Recurring transaction summary could not be loaded."
                )
            );

        }

    };

    const loadRecurringTransactions =
        async (
            isRefresh = false
        ) => {

            if (isRefresh) {

                setRefreshing(true);

            } else {

                setLoading(true);

            }

            setError("");

            setSummaryError("");


            try {

                const data =
                    await getRecurringTransactions();


                const recurringList =
                    Array.isArray(data)
                        ? data
                        : [];


                setRecurringTransactions(
                    recurringList
                );


                if (
                    recurringList.length > 0
                ) {

                    await loadRecurringSummary();

                } else {

                    setRecurringSummary(null);

                }

            } catch (error) {

                console.error(
                    "Failed to load recurring transactions:",
                    error
                );


                if (!isRefresh) {

                    setRecurringTransactions([]);
                    setRecurringSummary(null);

                }


                setError(
                    getApiErrorMessage(
                        error,
                        "Failed to load recurring transactions."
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

    const handleRecurringCreated = async () => {

        await loadRecurringTransactions(
            true
        );

    };

    const handleRecurringUpdated = async () => {

        await loadRecurringTransactions(
            true
        );

    };

    const handleGenerateDue = async () => {

        setGenerateMessage("");
        setGenerateError("");


        try {

            setGenerating(true);


            const result =
                await generateDueTransactions();


            const generatedCount =
                Number(
                    result?.generatedCount ||
                    0
                );


            if (
                generatedCount === 0
            ) {

                setGenerateMessageVariant(
                    "info"
                );

                setGenerateMessage(
                    "No recurring transactions are due right now."
                );

            } else {

                setGenerateMessageVariant(
                    "success"
                );

                setGenerateMessage(
                    `${generatedCount} transaction${
                        generatedCount === 1
                            ? ""
                            : "s"
                    } generated successfully.`
                );

            }


            await loadRecurringTransactions(
                true
            );

        } catch (error) {

            console.error(
                "Failed to generate due transactions:",
                error
            );


            setGenerateError(
                getApiErrorMessage(
                    error,
                    "Failed to generate due transactions."
                )
            );

        } finally {

            setGenerating(false);

        }

    };

    const handleRecurringDeleted = async () => {

        await loadRecurringTransactions(
            true
        );

    };

    useEffect(() => {

        loadRecurringTransactions();

    }, []);

    if (loading) {

        return (
            <LoadingState
                message="Loading recurring transactions..."
            />
        );

    }


    return (
        <div>

            <div className="page-header">

                <LoadingButton
                    variant="outline-success"
                    onClick={
                        handleGenerateDue
                    }
                    loading={
                        generating
                    }
                    loadingText="Generating..."
                    disabled={
                        refreshing ||
                        recurringTransactions.length === 0 ||
                        Boolean(error)
                    }
                >
                    Generate Due
                </LoadingButton>


                <Button
                    onClick={() =>
                        setShowAddModal(true)
                    }
                    disabled={
                        generating ||
                        refreshing
                    }
                >
                    Add Recurring Transaction
                </Button>

            </div>


            {generateMessage && (

                <Alert
                    variant={
                        generateMessageVariant
                    }
                    dismissible
                    onClose={() =>
                        setGenerateMessage("")
                    }
                >
                    {generateMessage}
                </Alert>

            )}


            {generateError && (

                <Alert
                    variant="danger"
                    dismissible
                    onClose={() =>
                        setGenerateError("")
                    }
                >
                    {generateError}
                </Alert>

            )}

            {refreshing && (

                <div
                    className="
                        small
                        text-muted
                        mb-3
                    "
                >
                    Refreshing recurring transactions...
                </div>

            )}

            {!error &&
                recurringTransactions.length > 0 && (

                    summaryError ? (

                        <ErrorState
                            title="Recurring summary unavailable"
                            message={
                                summaryError
                            }
                            variant="warning"
                        />

                    ) : recurringSummary ? (

                        <div
                            className="
                                mb-4
                                recurring-summary-section
                            "
                        >

                            <RecurringSummaryCards
                                summary={
                                    recurringSummary
                                }
                            />

                        </div>

                    ) : null

                )
            }


            {error ? (

                <ErrorState
                    title="Unable to load recurring transactions"
                    message={
                        error
                    }
                    onRetry={
                        loadRecurringTransactions
                    }
                />

            ) : recurringTransactions.length === 0 ? (

                <EmptyState
                    icon="🔁"
                    title="No recurring transactions yet"
                    message="Create your first recurring transaction to automate repeated income or expenses."
                    actionText="Add Recurring Transaction"
                    onAction={() =>
                        setShowAddModal(true)
                    }
                />

            ) : (

                <RecurringTransactionList
                    recurringTransactions={
                        recurringTransactions
                    }
                    onEdit={
                        handleEdit
                    }
                    onDelete={
                        handleDelete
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

            <DeleteRecurringTransactionModal
                show={
                    showDeleteModal
                }
                recurring={
                    selectedRecurring
                }
                onHide={() => {

                    setShowDeleteModal(false);

                    setSelectedRecurring(null);

                }}
                onDeleted={
                    handleRecurringDeleted
                }
            />

        </div>
    );

}

export default RecurringTransactions;