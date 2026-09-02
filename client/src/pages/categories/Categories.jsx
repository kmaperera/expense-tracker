import {
    useEffect,
    useState
} from "react";

import {
    Button,
    Card
} from "react-bootstrap";

import {
    getCategories
} from "../../services/category.service";

import CategoryTable
    from "../../components/categories/CategoryTable";

import AddCategoryModal
    from "../../components/categories/AddCategoryModal";

import EditCategoryModal
    from "../../components/categories/EditCategoryModal";

import DeleteCategoryModal
    from "../../components/categories/DeleteCategoryModal";

import LoadingState
    from "../../components/common/LoadingState";

import ErrorState
    from "../../components/common/ErrorState";

import EmptyState
    from "../../components/common/EmptyState";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";

function Categories() {

    const [
        categories,
        setCategories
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
        selectedCategory,
        setSelectedCategory
    ] = useState(null);

    const [
        showEditModal,
        setShowEditModal
    ] = useState(false);

    const [
        categoryToDelete,
        setCategoryToDelete
    ] = useState(null);

    const [
        showDeleteModal,
        setShowDeleteModal
    ] = useState(false);


    const loadCategories = async (
        isRefresh = false
    ) => {

            try {

                if (isRefresh) {

                    setRefreshing(true);

                } else {

                    setLoading(true);

                }

                setError("");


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

                    if (!isRefresh) {

                        setCategories([]);

                    }

                }


            } catch (error) {

                console.error(
                    "Categories error:",
                    error
                );

                setError(
                    getApiErrorMessage(
                        error,
                        "Failed to load categories."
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


    useEffect(() => {

        loadCategories();

    }, []);

    if (loading) {

        return (
            <LoadingState
                message="Loading categories..."
            />
        );

    }


    const handleCategoryCreated =
        async () => {

            await loadCategories(
                true
            );

        };

    const handleEdit = (
        category
    ) => {

        setSelectedCategory(
            category
        );

        setShowEditModal(
            true
        );

    };

    const handleCategoryUpdated =
        async () => {

            await loadCategories(
                true
            );

        };


    const handleDelete = (
        category
    ) => {

        setCategoryToDelete(
            category
        );

        setShowDeleteModal(
            true
        );

    };

    const handleCategoryDeleted =
        async () => {

            await loadCategories(
                true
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
                        Categories
                    </h2>

                    <p className="text-muted mb-0">
                        Manage your income and expense categories.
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
                    Add Category
                </Button>

            </div>


            {refreshing && (

                <div className="small text-muted mb-3">
                    Refreshing categories...
                </div>

            )}


            {error && (

                <ErrorState
                    title="Unable to load categories"
                    message={error}
                    onRetry={loadCategories}
                />

            )}


            {categories.length === 0 ? (

                <EmptyState
                    icon="📂"
                    title="No categories found"
                    message="Create a category to organize your transactions."
                    actionText="Add Category"
                    onAction={() =>
                        setShowAddModal(true)
                    }
                />

            ) : (

                <Card className="border-0 shadow-sm">

                    <Card.Body className="p-0">

                        <CategoryTable
                            categories={
                                categories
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

            <AddCategoryModal
                show={
                    showAddModal
                }
                onHide={() =>
                    setShowAddModal(false)
                }
                onCreated={
                    handleCategoryCreated
                }
            />

            <EditCategoryModal
                show={
                    showEditModal
                }
                onHide={() => {

                    setShowEditModal(false);

                    setSelectedCategory(null);

                }}
                category={
                    selectedCategory
                }
                onUpdated={
                    handleCategoryUpdated
                }
            />

            <DeleteCategoryModal
                show={
                    showDeleteModal
                }
                onHide={() => {

                    setShowDeleteModal(false);

                    setCategoryToDelete(null);

                }}
                category={
                    categoryToDelete
                }
                onDeleted={
                    handleCategoryDeleted
                }
            />

        </div>
    );

}

export default Categories;