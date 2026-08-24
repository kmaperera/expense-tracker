import {
    Alert,
    Button,
    Modal,
    Spinner
} from "react-bootstrap";

import {
    useState
} from "react";

import {
    deleteTransaction
} from "../../services/transaction.service";


function DeleteTransactionModal({
    show,
    onHide,
    transaction,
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

        if (!transaction) {
            return;
        }

        try {

            setLoading(true);

            setError("");


            await deleteTransaction(
                transaction.id
            );


            onHide();


            if (onDeleted) {

                await onDeleted(
                    transaction
                );

            }


        } catch (error) {

            console.error(
                "Delete transaction error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to delete transaction."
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
                    Delete Transaction
                </Modal.Title>

            </Modal.Header>


            <Modal.Body>

                {error && (

                    <Alert variant="danger">
                        {error}
                    </Alert>

                )}


                <p>
                    Are you sure you want to delete this transaction?
                </p>


                {transaction && (

                    <div
                        className="
                            bg-light
                            rounded
                            p-3
                        "
                    >

                        <div className="fw-semibold">
                            {transaction.title}
                        </div>


                        <small className="text-muted">

                            {
                                transaction.category?.name ||
                                "-"
                            }

                            {" • "}

                            {
                                transaction.category?.type ||
                                "-"
                            }

                        </small>

                    </div>

                )}


                <p className="text-danger mt-3 mb-0">

                    This action cannot be undone.

                </p>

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
                        "Delete Transaction"
                    )}

                </Button>

            </Modal.Footer>

        </Modal>
    );

}

export default DeleteTransactionModal;