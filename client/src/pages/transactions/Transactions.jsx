import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Button,
    Card,
    Form,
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

import DeleteTransactionModal
    from "../../components/transactions/DeleteTransactionModal";

import TransactionDetailsModal
    from "../../components/transactions/TransactionDetailsModal";

import {
    getCategories
} from "../../services/category.service";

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

        const [
        selectedTransaction,
        setSelectedTransaction
    ] = useState(null);

    const [
        showEditModal,
        setShowEditModal
    ] = useState(false);

    const [
        transactionToDelete,
        setTransactionToDelete
    ] = useState(null);

    const [
        showDeleteModal,
        setShowDeleteModal
    ] = useState(false);

    const [
        transactionToView,
        setTransactionToView
    ] = useState(null);

    const [
        showDetailsModal,
        setShowDetailsModal
    ] = useState(false);

    const [
        search,
        setSearch
    ] = useState("");

    const [
        appliedSearch,
        setAppliedSearch
    ] = useState("");

    const [
        typeFilter,
        setTypeFilter
    ] = useState("");

    const [
        categories,
        setCategories
    ] = useState([]);

    const [
        categoryFilter,
        setCategoryFilter
    ] = useState("");

    const [
        fromDate,
        setFromDate
    ] = useState("");

    const [
        toDate,
        setToDate
    ] = useState("");

    const [
        filterError,
        setFilterError
    ] = useState("");
    
    const [
        sortBy,
        setSortBy
    ] = useState("transactionDate");

    const [
        sortOrder,
        setSortOrder
    ] = useState("desc");


    const loadTransactions =
        async () => {

            try {

                setLoading(true);

                setError("");


                const params = {};

                if (appliedSearch) {
                    params.search = appliedSearch;
                }

                if (typeFilter) {
                    params.type = typeFilter;
                }

                if (categoryFilter) {
                    params.categoryId = categoryFilter;
                }

                if (fromDate) {
                    params.startDate = fromDate;
                }

                if (toDate) {
                    params.endDate = toDate;
                }

                if (sortBy) {
                    params.sortBy = sortBy;
                }

                if (sortOrder) {
                    params.order = sortOrder;
                }

                const data =
                    await getTransactions(
                        params
                    );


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

    const loadCategories = async () => {

        try {

            const data =
                await getCategories();


            if (Array.isArray(data)) {

                setCategories(data);

            } else if (
                Array.isArray(
                    data?.categories
                )
            ) {

                setCategories(
                    data.categories
                );

            } else {

                setCategories([]);

            }

        } catch (error) {

            console.error(
                "Failed to load categories:",
                error
            );

        }

    };

    useEffect(() => {

        if (
            fromDate &&
            toDate &&
            fromDate > toDate
        ) {

            setFilterError(
                "From date cannot be later than To date."
            );

            return;
        }

        setFilterError("");

    }, [
        fromDate,
        toDate
    ]);

    useEffect(() => {

        loadCategories();

    }, []);

    useEffect(() => {

        if (
            fromDate &&
            toDate &&
            fromDate > toDate
        ) {
            return;
        }

        loadTransactions();

    }, [
        appliedSearch,
        typeFilter,
        categoryFilter,
        fromDate,
        toDate,
        sortBy,
        sortOrder
    ]);

    const handleTransactionCreated =
        async () => {

            await loadTransactions();

        };

    const handleView = (
        transaction
    ) => {

        setTransactionToView(
            transaction
        );

        setShowDetailsModal(
            true
        );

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

        setTransactionToDelete(
            transaction
        );

        setShowDeleteModal(
            true
        );

    };

    const handleTransactionDeleted =
        async () => {

            await loadTransactions();

        };

    const handleSearchSubmit = (
        event
    ) => {

        event.preventDefault();

        setAppliedSearch(
            search.trim()
        );

    };

    const handleClearSearch = () => {

        setSearch("");

        setAppliedSearch("");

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


            <Card className="border-0 shadow-sm mb-3">

                <Card.Body>

                    <Form
                        onSubmit={
                            handleSearchSubmit
                        }
                    >

                        <div
                            className="
                                d-flex
                                gap-2
                            "
                        >

                            <Form.Control
                                type="text"
                                placeholder="Search transactions..."
                                value={
                                    search
                                }
                                onChange={
                                    (event) =>
                                        setSearch(
                                            event.target.value
                                        )
                                }
                            />

                            <Form.Select
                                value={
                                    typeFilter
                                }
                                onChange={
                                    (event) =>
                                        setTypeFilter(
                                            event.target.value
                                        )
                                }
                                style={{
                                    maxWidth: "180px"
                                }}
                            >

                                <option value="">
                                    All Types
                                </option>

                                <option value="Income">
                                    Income
                                </option>

                                <option value="Expense">
                                    Expense
                                </option>

                            </Form.Select>

                            <Form.Select
                                value={
                                    categoryFilter
                                }
                                onChange={
                                    (event) =>
                                        setCategoryFilter(
                                            event.target.value
                                        )
                                }
                                style={{
                                    maxWidth: "220px"
                                }}
                            >

                                <option value="">
                                    All Categories
                                </option>


                                {categories
                                    .filter(
                                        (category) =>
                                            !typeFilter ||
                                            category.type === typeFilter
                                    )
                                    .map(
                                        (category) => (

                                            <option
                                                key={category.id}
                                                value={category.id}
                                            >
                                                {category.name}
                                                {" - "}
                                                {category.type}
                                            </option>

                                        )
                                    )}

                            </Form.Select>

                            <Form.Group>

                                <Form.Label className="small text-muted mb-1">
                                    From Date
                                </Form.Label>

                                <Form.Control
                                    type="date"
                                    value={
                                        fromDate
                                    }
                                    onChange={
                                        (event) =>
                                            setFromDate(
                                                event.target.value
                                            )
                                    }
                                />

                            </Form.Group>

                            <Form.Group>

                                <Form.Label className="small text-muted mb-1">
                                    To Date
                                </Form.Label>

                                <Form.Control
                                    type="date"
                                    value={
                                        toDate
                                    }
                                    onChange={
                                        (event) =>
                                            setToDate(
                                                event.target.value
                                            )
                                    }
                                />

                            </Form.Group>


                            <Form.Group>

                                <Form.Label
                                    className="small text-muted mb-1"
                                >
                                    Sort By
                                </Form.Label>

                                <Form.Select
                                    value={
                                        sortBy
                                    }
                                    onChange={
                                        (event) =>
                                            setSortBy(
                                                event.target.value
                                            )
                                    }
                                >

                                    <option value="transactionDate">
                                        Date
                                    </option>

                                    <option value="amount">
                                        Amount
                                    </option>

                                    <option value="title">
                                        Title
                                    </option>

                                </Form.Select>

                            </Form.Group>


                            <Form.Group>

                                <Form.Label
                                    className="small text-muted mb-1"
                                >
                                    Order
                                </Form.Label>

                                <Form.Select
                                    value={
                                        sortOrder
                                    }
                                    onChange={
                                        (event) =>
                                            setSortOrder(
                                                event.target.value
                                            )
                                    }
                                >

                                    <option value="desc">
                                        Descending
                                    </option>

                                    <option value="asc">
                                        Ascending
                                    </option>

                                </Form.Select>

                            </Form.Group>


                            <Button
                                type="submit"
                                variant="primary"
                            >
                                Search
                            </Button>


                            {appliedSearch && (

                                <Button
                                    type="button"
                                    variant="outline-secondary"
                                    onClick={
                                        handleClearSearch
                                    }
                                >
                                    Clear
                                </Button>

                            )}

                        </div>

                        {filterError && (

                            <Alert
                                variant="warning"
                                className="mt-3 mb-0"
                            >
                                {filterError}
                            </Alert>

                        )}


                        {appliedSearch && (

                            <div className="mt-3">

                                <small className="text-muted">
                                    Showing results for:{" "}
                                    <strong>
                                        {appliedSearch}
                                    </strong>
                                </small>

                            </div>

                        )}

                    </Form>

                </Card.Body>

            </Card>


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
                            onView={
                                handleView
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

            <DeleteTransactionModal
                show={
                    showDeleteModal
                }
                onHide={() => {

                    setShowDeleteModal(false);

                    setTransactionToDelete(null);

                }}
                transaction={
                    transactionToDelete
                }
                onDeleted={
                    handleTransactionDeleted
                }
            />

            <TransactionDetailsModal
                show={
                    showDetailsModal
                }
                onHide={() => {

                    setShowDetailsModal(false);

                    setTransactionToView(null);

                }}
                transaction={
                    transactionToView
                }
            />

        </div>
    );

}

export default Transactions;