import {
    useState
} from "react";

import {
    Alert,
    Button,
    Modal
} from "react-bootstrap";

import {
    deleteBudget
} from "../../services/budget.service";

import {
    formatCurrency
} from "../../utils/formatCurrency";

import LoadingButton
    from "../common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


function DeleteBudgetModal({
    show,
    onHide,
    budget,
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

        if (!budget?.id) {

            setError(
                "Budget information is unavailable."
            );

            return;

        }


        setDeleting(true);
        setError("");


        try {

            await deleteBudget(
                budget.id
            );


            onDeleted?.(
                budget.id
            );


            onHide();

        } catch (error) {

            console.error(
                "Failed to delete budget:",
                error
            );


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to delete budget."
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
            className="budget-modal"
            backdrop={
                deleting
                    ? "static"
                    : true
            }
        >

            <Modal.Header closeButton>

                <Modal.Title>
                    Delete Budget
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
                    this budget?
                </p>


                {budget && (

                    <div
                        className="
                            border
                            rounded
                            p-3
                            bg-light
                        "
                    >

                        <div className="mb-2">

                            <span className="text-muted">
                                Category
                            </span>

                            <div
                                className="
                                    fw-semibold
                                    budget-modal-category-name
                                "
                            >
                                {
                                    budget.category
                                        ?.name ||
                                    "-"
                                }
                            </div>

                        </div>


                        <div>

                            <span className="text-muted">
                                Budget Amount
                            </span>

                            <div className="fw-semibold budget-modal-amount">
                                {
                                    formatCurrency(
                                        budget.amount
                                    )
                                }
                            </div>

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


            <Modal.Footer className="budget-modal-footer">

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

export default DeleteBudgetModal;