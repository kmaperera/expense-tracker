import {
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
    createGoal
} from "../../services/goal.service";


function AddGoalModal({
    show,
    onHide,
    onCreated
}) {

    const [
        formData,
        setFormData
    ] = useState({
        title: "",
        targetAmount: "",
        savedAmount: "",
        targetDate: "",
        description: ""
    });


    const [
        submitting,
        setSubmitting
    ] = useState(false);


    const [
        error,
        setError
    ] = useState("");


    const handleChange = (
        event
    ) => {

        const {
            name,
            value
        } = event.target;


        setFormData(
            (previous) => ({
                ...previous,
                [name]: value
            })
        );

    };


    const resetForm = () => {

        setFormData({
            title: "",
            targetAmount: "",
            savedAmount: "",
            targetDate: "",
            description: ""
        });

        setError("");

    };


    const handleClose = () => {

        if (submitting) {
            return;
        }

        resetForm();
        onHide();

    };


    const handleSubmit = async (
        event
    ) => {

        event.preventDefault();

        setError("");


        const targetAmount =
            Number(
                formData.targetAmount
            );


        const savedAmount =
            formData.savedAmount === ""
                ? 0
                : Number(
                    formData.savedAmount
                );


        if (
            !formData.title.trim() ||
            !formData.targetAmount ||
            !formData.targetDate
        ) {

            setError(
                "Title, target amount and target date are required."
            );

            return;

        }


        if (
            !Number.isFinite(
                targetAmount
            ) ||
            targetAmount <= 0
        ) {

            setError(
                "Target amount must be greater than 0."
            );

            return;

        }


        if (
            !Number.isFinite(
                savedAmount
            ) ||
            savedAmount < 0
        ) {

            setError(
                "Saved amount cannot be negative."
            );

            return;

        }


        if (
            savedAmount >
            targetAmount
        ) {

            setError(
                "Saved amount cannot be greater than target amount."
            );

            return;

        }


        const goalData = {

            title:
                formData.title.trim(),

            targetAmount,

            savedAmount,

            targetDate:
                formData.targetDate,

            description:
                formData.description.trim()

        };


        try {

            setSubmitting(true);


            const createdGoal =
                await createGoal(
                    goalData
                );


            await onCreated?.(
                createdGoal
            );


            resetForm();

            onHide();

        } catch (error) {

            console.error(
                "Failed to create financial goal:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to create financial goal."
            );

        } finally {

            setSubmitting(false);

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
                        Add Financial Goal
                    </Modal.Title>

                </Modal.Header>


                <Modal.Body>

                    {error && (

                        <Alert
                            variant="danger"
                        >
                            {error}
                        </Alert>

                    )}


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            Goal Title
                        </Form.Label>


                        <Form.Control
                            type="text"
                            name="title"
                            value={
                                formData.title
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="e.g. Buy a laptop"
                            disabled={
                                submitting
                            }
                        />

                    </Form.Group>


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            Target Amount
                        </Form.Label>


                        <Form.Control
                            type="number"
                            name="targetAmount"
                            value={
                                formData.targetAmount
                            }
                            onChange={
                                handleChange
                            }
                            min="0"
                            step="0.01"
                            placeholder="Enter target amount"
                            disabled={
                                submitting
                            }
                        />

                    </Form.Group>


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            Saved Amount
                        </Form.Label>


                        <Form.Control
                            type="number"
                            name="savedAmount"
                            value={
                                formData.savedAmount
                            }
                            onChange={
                                handleChange
                            }
                            min="0"
                            step="0.01"
                            placeholder="Optional"
                            disabled={
                                submitting
                            }
                        />


                        <Form.Text
                            className="text-muted"
                        >
                            Leave empty if you are starting from zero.
                        </Form.Text>

                    </Form.Group>


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            Target Date
                        </Form.Label>


                        <Form.Control
                            type="date"
                            name="targetDate"
                            value={
                                formData.targetDate
                            }
                            onChange={
                                handleChange
                            }
                            disabled={
                                submitting
                            }
                        />

                    </Form.Group>


                    <Form.Group>

                        <Form.Label>
                            Description
                        </Form.Label>


                        <Form.Control
                            as="textarea"
                            rows={3}
                            name="description"
                            value={
                                formData.description
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="Optional description"
                            disabled={
                                submitting
                            }
                        />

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

                                Creating...
                            </>

                        ) : (

                            "Create Goal"

                        )}

                    </Button>

                </Modal.Footer>

            </Form>

        </Modal>
    );

}

export default AddGoalModal;