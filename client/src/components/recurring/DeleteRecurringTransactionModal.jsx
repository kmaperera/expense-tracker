import {
    useState
} from "react";

import {
    Alert,
    Button,
    Modal
} from "react-bootstrap";

import {
    deleteRecurringTransaction
} from "../../services/recurring.service";

import {
    formatCurrency
} from "../../utils/formatCurrency";

import LoadingButton
    from "../common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


function DeleteRecurringTransactionModal({
    show,
    onHide,
    recurring,
    onDeleted
}) {

    const [
        deleting,
        setDeleting
    ] = useState(false);


    const [
        error,
        setError
    ] = useState("");


    const handleClose = () => {

        if (deleting) {
            return;
        }


        setError("");

        onHide();

    };


    const handleDelete = async () => {

        if (!recurring) {
            return;
        }


        setError("");


        try {

            setDeleting(true);


            await deleteRecurringTransaction(
                recurring.id
            );


            await onDeleted?.(
                recurring.id
            );


            onHide();

        } catch (error) {

            console.error(
                "Failed to delete recurring transaction:",
                error
            );


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to delete recurring transaction."
                )
            );

        } finally {

            setDeleting(false);

        }

    };


    return (
        <Modal
            show={show}
            onHide={handleClose}
            centered
            fullscreen="sm-down"
            className="recurring-modal"
            backdrop={
                deleting
                    ? "static"
                    : true
            }
        >

            <Modal.Header
                closeButton={
                    !deleting
                }
            >

                <Modal.Title>
                    Delete Recurring Transaction
                </Modal.Title>

            </Modal.Header>


            <Modal.Body>

                {error && (

                    <Alert variant="danger">
                        {error}
                    </Alert>

                )}


                <p>
                    Are you sure you want to delete
                    this recurring transaction?
                </p>


                {recurring && (

                    <div
                        className="
                            bg-light
                            rounded
                            p-3
                            recurring-modal-summary
                        "
                    >

                        <div
                            className="
                                fw-semibold
                                mb-2
                                recurring-modal-title
                            "
                        >
                            {recurring.title}
                        </div>


                        <div className="small mb-1">

                            Category:{" "}

                            <strong>
                                {
                                    recurring.category?.name ||
                                    "-"
                                }
                            </strong>

                        </div>


                        <div className="small mb-1">

                            Amount:{" "}

                            <strong>
                                {formatCurrency(
                                    recurring.amount
                                )}
                            </strong>

                        </div>


                        <div className="small">

                            Frequency:{" "}

                            <strong>
                                {
                                    recurring.frequency ||
                                    "-"
                                }
                            </strong>

                        </div>

                    </div>

                )}


                <p
                    className="
                        text-danger
                        small
                        mt-3
                        mb-0
                    "
                >
                    This action cannot be undone.
                </p>

            </Modal.Body>


            <Modal.Footer className="recurring-modal-footer">

                <Button
                    variant="secondary"
                    onClick={
                        handleClose
                    }
                    disabled={
                        deleting
                    }
                >
                    Cancel
                </Button>


                <LoadingButton
                    variant="danger"
                    onClick={
                        handleDelete
                    }
                    loading={
                        deleting
                    }
                    loadingText="Deleting..."
                >
                    Delete
                </LoadingButton>

            </Modal.Footer>

        </Modal>
    );

}

export default DeleteRecurringTransactionModal;