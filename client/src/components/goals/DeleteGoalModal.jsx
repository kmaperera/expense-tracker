import {
    useState
} from "react";

import {
    Alert,
    Button,
    Modal
} from "react-bootstrap";

import {
    deleteGoal
} from "../../services/goal.service";

import {
    formatCurrency
} from "../../utils/formatCurrency";

import LoadingButton
    from "../common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


function DeleteGoalModal({
    show,
    onHide,
    goal,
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

        if (!goal) {
            return;
        }


        setError("");


        try {

            setDeleting(true);


            await deleteGoal(
                goal.id
            );


            await onDeleted?.(
                goal.id
            );


            onHide();

        } catch (error) {

            console.error(
                "Failed to delete financial goal:",
                error
            );


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to delete financial goal."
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
            className="goal-modal"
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
                    Delete Financial Goal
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
                    this financial goal?
                </p>


                {goal && (

                    <div
                        className="
                            bg-light
                            rounded
                            p-3
                            goal-modal-summary
                        "
                    >

                        <div
                            className="
                                fw-semibold
                                mb-2
                                goal-modal-title
                            "
                        >
                            {goal.title}
                        </div>


                        <div className="small">

                            Target Amount:{" "}

                            <strong>
                                {formatCurrency(
                                    goal.targetAmount
                                )}
                            </strong>

                        </div>


                        <div className="small">

                            Saved Amount:{" "}

                            <strong>
                                {formatCurrency(
                                    goal.savedAmount
                                )}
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


            <Modal.Footer className="goal-modal-footer">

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
                    type="button"
                    variant="danger"
                    onClick={
                        handleDelete
                    }
                    loading={
                        deleting
                    }
                    loadingText="Deleting..."
                >
                    Delete Goal
                </LoadingButton>

            </Modal.Footer>

        </Modal>
    );

}

export default DeleteGoalModal;