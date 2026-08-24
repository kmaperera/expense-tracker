import {
    useState
} from "react";

import {
    Alert,
    Button,
    Modal,
    Spinner
} from "react-bootstrap";

import {
    deleteCategory
} from "../../services/category.service";


function DeleteCategoryModal({
    show,
    onHide,
    category,
    onDeleted
}) {

    const [
        loading,
        setLoading
    ] = useState(false);

    const [
        error,
        setError
    ] = useState("");


    const handleClose = () => {

        if (loading) {
            return;
        }

        setError("");

        onHide();

    };


    const handleDelete = async () => {

        if (!category) {
            return;
        }

        try {

            setLoading(true);

            setError("");


            await deleteCategory(
                category.id
            );


            onHide();


            if (onDeleted) {

                await onDeleted(
                    category
                );

            }


        } catch (error) {

            console.error(
                "Delete category error:",
                error
            );


            const errorMessage =
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.response?.data?.details ||
                "Failed to delete category.";

            setError(
                errorMessage
            );

        } finally {

            setLoading(false);

        }

    };


    return (
        <Modal
            show={show}
            onHide={handleClose}
            centered
            backdrop="static"
        >

            <Modal.Header closeButton>

                <Modal.Title>
                    Delete Category
                </Modal.Title>

            </Modal.Header>


            <Modal.Body>

                {error && (

                    <Alert variant="danger">
                        {error}
                    </Alert>

                )}


                <p>
                    Are you sure you want to delete this category?
                </p>


                {category && (

                    <div className="bg-light rounded p-3">

                        <div className="fw-semibold">
                            {category.name}
                        </div>

                        <small className="text-muted">
                            {category.type}
                        </small>

                    </div>

                )}


                <Alert
                    variant="warning"
                    className="mt-3 mb-0"
                >
                    Categories currently used by transactions or other records
                    may not be deleted.
                </Alert>

            </Modal.Body>


            <Modal.Footer>

                <Button
                    variant="secondary"
                    onClick={
                        handleClose
                    }
                    disabled={
                        loading
                    }
                >
                    Cancel
                </Button>


                <Button
                    variant="danger"
                    onClick={
                        handleDelete
                    }
                    disabled={
                        loading
                    }
                >

                    {loading ? (
                        <>
                            <Spinner
                                animation="border"
                                size="sm"
                                className="me-2"
                            />

                            Deleting...
                        </>
                    ) : (
                        "Delete Category"
                    )}

                </Button>

            </Modal.Footer>

        </Modal>
    );

}

export default DeleteCategoryModal;