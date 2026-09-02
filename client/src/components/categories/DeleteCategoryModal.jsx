import {
    useState
} from "react";

import {
    Alert,
    Button,
    Modal
} from "react-bootstrap";

import {
    deleteCategory
} from "../../services/category.service";

import LoadingButton
    from "../common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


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


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to delete category."
                )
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
            fullscreen="sm-down"
            className="category-modal"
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

                        <div
                            className="
                                fw-semibold
                                category-delete-name
                            "
                        >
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


            <Modal.Footer className="category-modal-footer">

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


                <LoadingButton
                    type="button"
                    variant="danger"
                    onClick={handleDelete}
                    loading={loading}
                    loadingText="Deleting..."
                >
                    Delete Category
                </LoadingButton>

            </Modal.Footer>

        </Modal>
    );

}

export default DeleteCategoryModal;