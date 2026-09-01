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

    const handleRecurringUpdated = async () => {

        await loadRecurringTransactions();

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

    const handleRecurringDeleted = async () => {

        await loadRecurringTransactions();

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


            await loadRecurringTransactions();

        } catch (error) {

            console.error(
                "Failed to generate due transactions:",
                error
            );


            setGenerateError(
                error.response?.data?.message ||
                "Failed to generate due transactions."
            );

        } finally {

            setGenerating(false);

        }

    };


    const loadRecurringTransactions =
        async () => {

            setLoading(true);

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


                setRecurringTransactions([]);

                setRecurringSummary(null);


                setError(
                    error.response?.data?.message ||
                    "Failed to load recurring transactions."
                );

            } finally {

                setLoading(false);

            }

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
                error.response?.data?.message ||
                "Recurring transaction summary could not be loaded."
            );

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
                    gap-2
                    flex-wrap
                "
            >

                <Button
                    variant="outline-success"
                    onClick={
                        handleGenerateDue
                    }
                    disabled={
                        generating ||
                        recurringTransactions.length === 0
                    }
                >

                    {generating ? (

                        <>
                            <Spinner
                                animation="border"
                                size="sm"
                                className="me-2"
                            />

                            Generating...
                        </>

                    ) : (

                        "Generate Due"

                    )}

                </Button>


                <Button
                    onClick={() =>
                        setShowAddModal(true)
                    }
                    disabled={
                        generating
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

            {!loading &&
                !error &&
                recurringTransactions.length > 0 && (

                    summaryError ? (

                        <Alert
                            variant="warning"
                            className="mb-4"
                        >

                            <div className="fw-semibold mb-1">
                                Recurring summary unavailable
                            </div>

                            <div className="small">
                                {summaryError}
                            </div>

                        </Alert>

                    ) : recurringSummary ? (

                        <div className="mb-4">

                            <RecurringSummaryCards
                                summary={
                                    recurringSummary
                                }
                            />

                        </div>

                    ) : null

                )
            }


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

            ) : error ? (

                <Alert variant="danger">

                    <div className="fw-semibold mb-1">
                        Unable to load recurring transactions
                    </div>

                    <div className="small">
                        {error}
                    </div>

                    <Button
                        variant="outline-danger"
                        size="sm"
                        className="mt-3"
                        onClick={
                            loadRecurringTransactions
                        }
                    >
                        Try Again
                    </Button>

                </Alert>

            ) : recurringTransactions.length === 0 ? (

                <RecurringTransactionList
                    recurringTransactions={[]}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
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