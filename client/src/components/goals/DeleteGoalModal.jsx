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
    deleteGoal
} from "../../services/goal.service";

import {
    formatCurrency
} from "../../utils/formatCurrency";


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
                error.response?.data?.message ||
                "Failed to delete financial goal."
            );

        } finally {

            setDeleting(false);

        }

    };


    return (
        <Modal
            show={
                show
            }
            onHide={
                handleClose
            }
            centered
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
                        "
                    >

                        <div
                            className="
                                fw-semibold
                                mb-2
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


            <Modal.Footer>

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


                <Button
                    variant="danger"
                    onClick={
                        handleDelete
                    }
                    disabled={
                        deleting
                    }
                >

                    {deleting ? (

                        <>
                            <Spinner
                                animation="border"
                                size="sm"
                                className="me-2"
                            />

                            Deleting...
                        </>

                    ) : (

                        "Delete Goal"

                    )}

                </Button>

            </Modal.Footer>

        </Modal>
    );

}

export default DeleteGoalModal;