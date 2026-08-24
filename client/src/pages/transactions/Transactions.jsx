import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Button,
    Card,
    Spinner
} from "react-bootstrap";

import {
    getTransactions
} from "../../services/transaction.service";

import TransactionTable
    from "../../components/transactions/TransactionTable";

import AddTransactionModal
    from "../../components/transactions/AddTransactionModal";

import EditTransactionModal
    from "../../components/transactions/EditTransactionModal";

function Transactions() {

    const [
        transactions,
        setTransactions
    ] = useState([]);

    const [
        pagination,
        setPagination
    ] = useState(null);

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


    const loadTransactions =
        async () => {

            try {

                setLoading(true);

                setError("");


                const data =
                    await getTransactions();


                if (
                    Array.isArray(
                        data?.transactions
                    )
                ) {

                    setTransactions(
                        data.transactions
                    );

                    setPagination(
                        data.pagination || null
                    );

                } else if (
                    Array.isArray(data)
                ) {

                    setTransactions(
                        data
                    );

                    setPagination(
                        null
                    );

                } else {

                    setTransactions([]);

                    setPagination(null);

                }


            } catch (error) {

                console.error(
                    "Transactions error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Failed to load transactions."
                );

            } finally {

                setLoading(false);

            }

        };

    const [
        selectedTransaction,
        setSelectedTransaction
    ] = useState(null);

    const [
        showEditModal,
        setShowEditModal
    ] = useState(false);

    useEffect(() => {

        loadTransactions();

    }, []);

    const handleTransactionCreated =
        async () => {

            await loadTransactions();

        };

    const handleEdit = (
        transaction
    ) => {

        setSelectedTransaction(
            transaction
        );

        setShowEditModal(
            true
        );

    };

    const handleTransactionUpdated =
    async () => {

        await loadTransactions();

    };

    const handleDelete = (
        transaction
    ) => {

        console.log(
            "Delete transaction:",
            transaction
        );

    };


    return (
        <div>

            <div
                className="
                    d-flex
                    justify-content-between
                    align-items-center
                    mb-4
                "
            >

                <div>

                    <h2 className="fw-bold mb-1">
                        Transactions
                    </h2>

                    <p className="text-muted mb-0">
                        Manage your income and expenses.
                    </p>

                </div>


                <Button
                    variant="primary"
                    onClick={() =>
                        setShowAddModal(true)
                    }
                >
                    Add Transaction
                </Button>

            </div>


            {error && (

                <Alert variant="danger">
                    {error}
                </Alert>

            )}


            <Card className="border-0 shadow-sm">

                <Card.Body className="p-0">

                    {loading ? (

                        <div className="text-center py-5">

                            <Spinner animation="border" />

                        </div>

                    ) : (

                        <TransactionTable
                            transactions={
                                transactions
                            }
                            onEdit={
                                handleEdit
                            }
                            onDelete={
                                handleDelete
                            }
                        />

                    )}

                </Card.Body>

            </Card>


            {pagination && (

                <div
                    className="
                        d-flex
                        justify-content-between
                        align-items-center
                        mt-3
                    "
                >

                    <small className="text-muted">

                        Total Transactions:{" "}

                        {
                            pagination.totalRecords ??
                            transactions.length
                        }

                    </small>


                    <small className="text-muted">

                        Page{" "}

                        {
                            pagination.currentPage ??
                            1
                        }

                        {" "}of{" "}

                        {
                            pagination.totalPages ??
                            1
                        }

                    </small>

                </div>

            )}

            <AddTransactionModal
                show={
                    showAddModal
                }
                onHide={() =>
                    setShowAddModal(false)
                }
                onCreated={
                    handleTransactionCreated
                }
            />

            <EditTransactionModal
                show={
                    showEditModal
                }
                onHide={() => {

                    setShowEditModal(false);

                    setSelectedTransaction(null);

                }}
                transaction={
                    selectedTransaction
                }
                onUpdated={
                    handleTransactionUpdated
                }
            />

        </div>
    );

}

export default Transactions;