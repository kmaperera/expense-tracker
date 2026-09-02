import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Button,
    Card,
    Col,
    Form,
    Pagination,
    Row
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

import LoadingState
    from "../../components/common/LoadingState";

import ErrorState
    from "../../components/common/ErrorState";

import EmptyState
    from "../../components/common/EmptyState";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";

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

    const [
        currentPage,
        setCurrentPage
    ] = useState(1);

    const handleTransactionCreated =
        async () => {

            await loadTransactions(
                true
            );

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

        await loadTransactions(
            true
        );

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

            await loadTransactions(
                true
            );

        };

    const handleSearchSubmit = (
        event
    ) => {

        event.preventDefault();

        setCurrentPage(1);

        setAppliedSearch(
            search.trim()
        );

    };

    const getPageNumbers = () => {

        if (!pagination) {
            return [];
        }

        const totalPages =
            pagination.totalPages;

        const page =
            pagination.currentPage;

        const start =
            Math.max(
                1,
                page - 2
            );

        const end =
            Math.min(
                totalPages,
                page + 2
            );

        const pages = [];

        for (
            let i = start;
            i <= end;
            i++
        ) {

            pages.push(i);

        }

        return pages;
    };

    const handleResetFilters = () => {

        setSearch("");
        setAppliedSearch("");

        setTypeFilter("");
        setCategoryFilter("");

        setFromDate("");
        setToDate("");

        setSortBy(
            "transactionDate"
        );

        setSortOrder(
            "desc"
        );

        setCurrentPage(1);

        setFilterError("");
    };

    const hasActiveFilters =
        search ||
        appliedSearch ||
        typeFilter ||
        categoryFilter ||
        fromDate ||
        toDate ||
        sortBy !== "transactionDate" ||
        sortOrder !== "desc";


    const loadTransactions = async (
        isRefresh = false
    ) => {

            try {

                if (isRefresh) {

                    setRefreshing(true);

                } else {

                    setLoading(true);

                }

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

                params.page = currentPage;
                params.limit = 10;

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

                    if (!isRefresh) {

                        setTransactions([]);

                    }

                    setPagination(null);

                }


            } catch (error) {

                console.error(
                    "Transactions error:",
                    error
                );

                setError(
                    getApiErrorMessage(
                        error,
                        "Failed to load transactions."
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
        sortOrder,
        currentPage
    ]);

    if (loading) {

        return (
            <LoadingState
                message="Loading transactions..."
            />
        );

    }

    return (
        <div>

            <div className="page-header">

                <div>

                    <h2 className="fw-bold mb-1">
                        Transactions
                    </h2>

                    <p className="text-muted mb-0">
                        Manage your income and expenses.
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
                    Add Transaction
                </Button>

            </div>


            {refreshing && (

                <div className="small text-muted mb-3">
                    Refreshing transactions...
                </div>

            )}


            {error && (

                <ErrorState
                    title="Unable to load transactions"
                    message={
                        error
                    }
                    onRetry={
                        loadTransactions
                    }
                />

            )}


            <Card
                className="
                    border-0
                    shadow-sm
                    mb-3
                    transaction-filter-card
                "
            >

                <Card.Body>

                    <Form
                        onSubmit={
                            handleSearchSubmit
                        }
                    >

                        <Row className="g-3 align-items-end">

                            <Col
                                xs={12}
                                lg={4}
                            >

                                <Form.Group>

                                    <Form.Label className="small text-muted mb-1">
                                        Search
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        placeholder="Search transactions..."
                                        value={search}
                                        onChange={(event) =>
                                            setSearch(
                                                event.target.value
                                            )
                                        }
                                    />

                                </Form.Group>

                            </Col>


                            <Col
                                xs={12}
                                sm={6}
                                lg={2}
                            >

                                <Form.Group>

                                    <Form.Label className="small text-muted mb-1">
                                        Type
                                    </Form.Label>

                                    <Form.Select
                                        value={typeFilter}
                                        onChange={(event) => {

                                            setCurrentPage(1);

                                            setTypeFilter(
                                                event.target.value
                                            );

                                            setCategoryFilter("");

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

                                </Form.Group>

                            </Col>


                            <Col
                                xs={12}
                                sm={6}
                                lg={3}
                            >

                                <Form.Group>

                                    <Form.Label className="small text-muted mb-1">
                                        Category
                                    </Form.Label>

                                    <Form.Select
                                        value={categoryFilter}
                                        onChange={(event) => {

                                            setCurrentPage(1);

                                            setCategoryFilter(
                                                event.target.value
                                            );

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

                                </Form.Group>

                            </Col>


                            <Col
                                xs={12}
                                sm={6}
                                lg={3}
                            >

                                <Form.Group>

                                    <Form.Label className="small text-muted mb-1">
                                        From Date
                                    </Form.Label>

                                    <Form.Control
                                        type="date"
                                        value={fromDate}
                                        onChange={(event) => {

                                            setCurrentPage(1);

                                            setFromDate(
                                                event.target.value
                                            );

                                        }}
                                    />

                                </Form.Group>

                            </Col>


                            <Col
                                xs={12}
                                sm={6}
                                lg={3}
                            >

                                <Form.Group>

                                    <Form.Label className="small text-muted mb-1">
                                        To Date
                                    </Form.Label>

                                    <Form.Control
                                        type="date"
                                        value={toDate}
                                        onChange={(event) => {

                                            setCurrentPage(1);

                                            setToDate(
                                                event.target.value
                                            );

                                        }}
                                    />

                                </Form.Group>

                            </Col>


                            <Col
                                xs={12}
                                sm={6}
                                lg={3}
                            >

                                <Form.Group>

                                    <Form.Label className="small text-muted mb-1">
                                        Sort By
                                    </Form.Label>

                                    <Form.Select
                                        value={sortBy}
                                        onChange={(event) => {

                                            setCurrentPage(1);

                                            setSortBy(
                                                event.target.value
                                            );

                                        }}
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

                            </Col>


                            <Col
                                xs={12}
                                sm={6}
                                lg={3}
                            >

                                <Form.Group>

                                    <Form.Label className="small text-muted mb-1">
                                        Order
                                    </Form.Label>

                                    <Form.Select
                                        value={sortOrder}
                                        onChange={(event) => {

                                            setCurrentPage(1);

                                            setSortOrder(
                                                event.target.value
                                            );

                                        }}
                                    >

                                        <option value="desc">
                                            Descending
                                        </option>

                                        <option value="asc">
                                            Ascending
                                        </option>

                                    </Form.Select>

                                </Form.Group>

                            </Col>


                            <Col
                                xs={12}
                                lg={3}
                            >

                                <div className="transaction-filter-actions">

                                    <Button
                                        type="submit"
                                        variant="primary"
                                    >
                                        Search
                                    </Button>

                                    {hasActiveFilters && (

                                        <Button
                                            type="button"
                                            variant="outline-secondary"
                                            onClick={
                                                handleResetFilters
                                            }
                                        >
                                            Reset
                                        </Button>

                                    )}

                                </div>

                            </Col>

                        </Row>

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


            {transactions.length === 0 ? (

                <EmptyState
                    icon="💳"
                    title="No transactions found"
                    message="Add your first income or expense transaction."
                    actionText="Add Transaction"
                    onAction={() =>
                        setShowAddModal(true)
                    }
                />

            ) : (

                <Card className="border-0 shadow-sm">

                    <Card.Body className="p-0">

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

                    </Card.Body>

                </Card>

            )}


            {pagination &&
                pagination.totalPages > 1 && (

                <div
                    className="
                        d-flex
                        justify-content-between
                        align-items-center
                        flex-wrap
                        gap-3
                        mt-3
                        transaction-pagination
                    "
                >

                    <div className="text-muted small">

                        Page{" "}
                        {pagination.currentPage}
                        {" of "}
                        {pagination.totalPages}

                        {" • "}

                        {pagination.totalRecords}
                        {" transactions"}

                    </div>


                    <Pagination className="mb-0">

                        <Pagination.Prev
                            disabled={
                                pagination.currentPage <= 1
                            }
                            onClick={() =>
                                setCurrentPage(
                                    pagination.currentPage - 1
                                )
                            }
                        />


                        {getPageNumbers().map(
                            (pageNumber) => (

                                <Pagination.Item
                                    key={
                                        pageNumber
                                    }
                                    active={
                                        pageNumber ===
                                        pagination.currentPage
                                    }
                                    onClick={() =>
                                        setCurrentPage(
                                            pageNumber
                                        )
                                    }
                                >
                                    {pageNumber}
                                </Pagination.Item>

                            )
                        )}


                        <Pagination.Next
                            disabled={
                                pagination.currentPage >=
                                pagination.totalPages
                            }
                            onClick={() =>
                                setCurrentPage(
                                    pagination.currentPage + 1
                                )
                            }
                        />

                    </Pagination>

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