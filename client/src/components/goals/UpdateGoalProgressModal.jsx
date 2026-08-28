import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Button,
    Form,
    Modal,
    Spinner
} from "react-bootstrap";

import {
    updateGoalProgress
} from "../../services/goal.service";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function UpdateGoalProgressModal({
    show,
    onHide,
    goal,
    onUpdated
}) {

    const [
        amount,
        setAmount
    ] = useState("");


    const [
        submitting,
        setSubmitting
    ] = useState(false);


    const [
        error,
        setError
    ] = useState("");


    useEffect(() => {

        if (show) {

            setAmount("");
            setError("");

        }

    }, [show]);


    const handleClose = () => {

        if (submitting) {
            return;
        }

        setAmount("");
        setError("");

        onHide();

    };


    const handleSubmit = async (
        event
    ) => {

        event.preventDefault();

        setError("");


        if (!goal) {
            return;
        }


        const progressAmount =
            Number(amount);


        if (
            !Number.isFinite(
                progressAmount
            ) ||
            progressAmount <= 0
        ) {

            setError(
                "Savings amount must be greater than 0."
            );

            return;

        }


        const remainingAmount =
            Number(
                goal.remainingAmount ||
                0
            );


        if (
            progressAmount >
            remainingAmount
        ) {

            setError(
                `You only need ${formatCurrency(
                    remainingAmount
                )} more to complete this goal.`
            );

            return;

        }


        try {

            setSubmitting(true);


            const updatedGoal =
                await updateGoalProgress(
                    goal.id,
                    progressAmount
                );


            await onUpdated?.(
                updatedGoal
            );


            setAmount("");
            setError("");

            onHide();

        } catch (error) {

            console.error(
                "Failed to update goal progress:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to update goal progress."
            );

        } finally {

            setSubmitting(false);

        }

    };


    if (!goal) {
        return null;
    }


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

            <Form
                onSubmit={
                    handleSubmit
                }
            >

                <Modal.Header
                    closeButton={
                        !submitting
                    }
                >

                    <Modal.Title>
                        Add Savings
                    </Modal.Title>

                </Modal.Header>


                <Modal.Body>

                    {error && (

                        <Alert variant="danger">
                            {error}
                        </Alert>

                    )}


                    <div
                        className="
                            bg-light
                            rounded
                            p-3
                            mb-3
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


                        <div className="small mb-1">

                            Target:{" "}

                            <strong>
                                {formatCurrency(
                                    goal.targetAmount
                                )}
                            </strong>

                        </div>


                        <div className="small mb-1">

                            Saved:{" "}

                            <strong>
                                {formatCurrency(
                                    goal.savedAmount
                                )}
                            </strong>

                        </div>


                        <div className="small">

                            Remaining:{" "}

                            <strong>
                                {formatCurrency(
                                    goal.remainingAmount
                                )}
                            </strong>

                        </div>

                    </div>


                    <Form.Group>

                        <Form.Label>
                            Savings Amount
                        </Form.Label>


                        <Form.Control
                            type="number"
                            value={
                                amount
                            }
                            onChange={
                                (event) =>
                                    setAmount(
                                        event.target.value
                                    )
                            }
                            min="0"
                            step="0.01"
                            placeholder="Enter amount to add"
                            disabled={
                                submitting
                            }
                            autoFocus
                        />


                        <Form.Text
                            className="text-muted"
                        >
                            This amount will be added
                            to your current savings.
                        </Form.Text>

                    </Form.Group>

                </Modal.Body>


                <Modal.Footer>

                    <Button
                        variant="secondary"
                        onClick={
                            handleClose
                        }
                        disabled={
                            submitting
                        }
                    >
                        Cancel
                    </Button>


                    <Button
                        type="submit"
                        variant="success"
                        disabled={
                            submitting
                        }
                    >

                        {submitting ? (

                            <>
                                <Spinner
                                    animation="border"
                                    size="sm"
                                    className="me-2"
                                />

                                Updating...
                            </>

                        ) : (

                            "Add Savings"

                        )}

                    </Button>

                </Modal.Footer>

            </Form>

        </Modal>
    );

}

export default UpdateGoalProgressModal;