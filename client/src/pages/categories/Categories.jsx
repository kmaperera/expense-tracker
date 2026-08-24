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


    const loadCategories =
        async () => {

            try {

                setLoading(true);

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

                    setCategories([]);

                }


            } catch (error) {

                console.error(
                    "Categories error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Failed to load categories."
                );

            } finally {

                setLoading(false);

            }

        };


    useEffect(() => {

        loadCategories();

    }, []);


    const handleCategoryCreated =
        async () => {

            await loadCategories();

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

            await loadCategories();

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

            await loadCategories();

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
                    variant="primary"
                    onClick={() =>
                        setShowAddModal(true)
                    }
                >
                    Add Category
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

                    )}

                </Card.Body>

            </Card>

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