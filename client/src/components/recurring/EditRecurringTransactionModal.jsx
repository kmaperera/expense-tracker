import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Button,
    Form,
    Modal
} from "react-bootstrap";

import {
    getCategories
} from "../../services/category.service";

import {
    updateRecurringTransaction
} from "../../services/recurring.service";

import LoadingButton
    from "../common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


function EditRecurringTransactionModal({
    show,
    onHide,
    recurring,
    onUpdated
}) {

    const [
        categories,
        setCategories
    ] = useState([]);


    const [
        formData,
        setFormData
    ] = useState({
        categoryId: "",
        title: "",
        amount: "",
        description: "",
        frequency: "Monthly",
        startDate: "",
        nextRunDate: "",
        endDate: "",
        isActive: true
    });


    const [
        loadingCategories,
        setLoadingCategories
    ] = useState(false);


    const [
        submitting,
        setSubmitting
    ] = useState(false);


    const [
        error,
        setError
    ] = useState("");


    useEffect(() => {

        if (
            show &&
            recurring
        ) {

            setFormData({
                categoryId:
                    recurring.category?.id
                        ? String(
                            recurring.category.id
                        )
                        : "",

                title:
                    recurring.title || "",

                amount:
                    recurring.amount ?? "",

                description:
                    recurring.description || "",

                frequency:
                    recurring.frequency || "Monthly",

                startDate:
                    recurring.startDate || "",

                nextRunDate:
                    recurring.nextRunDate || "",

                endDate:
                    recurring.endDate || "",

                isActive:
                    Boolean(
                        recurring.isActive
                    )
            });


            setError("");

            loadCategories();

        }

    }, [
        show,
        recurring
    ]);


    const loadCategories = async () => {

        try {

            setLoadingCategories(true);


            const data =
                await getCategories();


            setCategories(
                Array.isArray(data)
                    ? data
                    : []
            );

        } catch (error) {

            console.error(
                "Failed to load categories:",
                error
            );


            setError(
                "Failed to load categories."
            );

        } finally {

            setLoadingCategories(false);

        }

    };


    const handleChange = (
        event
    ) => {

        const {
            name,
            value,
            type,
            checked
        } = event.target;


        setFormData(
            (previous) => ({
                ...previous,

                [name]:
                    type === "checkbox"
                        ? checked
                        : value
            })
        );

    };


    const handleClose = () => {

        if (submitting) {
            return;
        }


        setError("");

        onHide();

    };


    const handleSubmit = async (
        event
    ) => {

        event.preventDefault();

        setError("");


        if (!recurring) {
            return;
        }


        const amount =
            Number(
                formData.amount
            );


        if (
            !formData.categoryId ||
            !formData.title.trim() ||
            !formData.amount ||
            !formData.frequency ||
            !formData.startDate ||
            !formData.nextRunDate
        ) {

            setError(
                "Category, title, amount, frequency, start date and next run date are required."
            );

            return;

        }


        if (
            !Number.isFinite(amount) ||
            amount <= 0
        ) {

            setError(
                "Amount must be greater than 0."
            );

            return;

        }


        if (
            formData.nextRunDate <
            formData.startDate
        ) {

            setError(
                "Next run date cannot be before the start date."
            );

            return;

        }


        if (
            formData.endDate &&
            formData.endDate <
            formData.startDate
        ) {

            setError(
                "End date cannot be before the start date."
            );

            return;

        }


        if (
            formData.endDate &&
            formData.nextRunDate >
            formData.endDate
        ) {

            setError(
                "Next run date cannot be after the end date."
            );

            return;

        }


        const recurringData = {

            categoryId:
                Number(
                    formData.categoryId
                ),

            title:
                formData.title.trim(),

            amount,

            description:
                formData.description.trim(),

            frequency:
                formData.frequency,

            startDate:
                formData.startDate,

            nextRunDate:
                formData.nextRunDate,

            endDate:
                formData.endDate || null,

            isActive:
                formData.isActive

        };


        try {

            setSubmitting(true);


            const updated =
                await updateRecurringTransaction(
                    recurring.id,
                    recurringData
                );


            await onUpdated?.(
                updated
            );


            onHide();

        } catch (error) {

            console.error(
                "Failed to update recurring transaction:",
                error
            );


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to update recurring transaction."
                )
            );

        } finally {

            setSubmitting(false);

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
                submitting
                    ? "static"
                    : true
            }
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
                        Edit Recurring Transaction
                    </Modal.Title>

                </Modal.Header>


                <Modal.Body>

                    {error && (

                        <Alert variant="danger">
                            {error}
                        </Alert>

                    )}


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            Category
                        </Form.Label>


                        <Form.Select
                            name="categoryId"
                            value={
                                formData.categoryId
                            }
                            onChange={
                                handleChange
                            }
                            disabled={
                                submitting ||
                                loadingCategories
                            }
                        >

                            <option value="">
                                Select category
                            </option>


                            {categories.map(
                                (category) => (

                                    <option
                                        key={
                                            category.id
                                        }
                                        value={
                                            category.id
                                        }
                                    >
                                        {
                                            category.name
                                        }
                                        {" "}
                                        ({category.type})
                                    </option>

                                )
                            )}

                        </Form.Select>

                    </Form.Group>


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            Title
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
                            disabled={
                                submitting
                            }
                        />

                    </Form.Group>


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            Amount
                        </Form.Label>


                        <Form.Control
                            type="number"
                            name="amount"
                            value={
                                formData.amount
                            }
                            onChange={
                                handleChange
                            }
                            min="0"
                            step="0.01"
                            disabled={
                                submitting
                            }
                        />

                    </Form.Group>


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            Frequency
                        </Form.Label>


                        <Form.Select
                            name="frequency"
                            value={
                                formData.frequency
                            }
                            onChange={
                                handleChange
                            }
                            disabled={
                                submitting
                            }
                        >

                            <option value="Daily">
                                Daily
                            </option>

                            <option value="Weekly">
                                Weekly
                            </option>

                            <option value="Monthly">
                                Monthly
                            </option>

                            <option value="Yearly">
                                Yearly
                            </option>

                        </Form.Select>

                    </Form.Group>


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            Start Date
                        </Form.Label>


                        <Form.Control
                            type="date"
                            name="startDate"
                            value={
                                formData.startDate
                            }
                            onChange={
                                handleChange
                            }
                            disabled={
                                submitting
                            }
                        />

                    </Form.Group>


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            Next Run Date
                        </Form.Label>


                        <Form.Control
                            type="date"
                            name="nextRunDate"
                            value={
                                formData.nextRunDate
                            }
                            onChange={
                                handleChange
                            }
                            min={
                                formData.startDate ||
                                undefined
                            }
                            max={
                                formData.endDate ||
                                undefined
                            }
                            disabled={
                                submitting
                            }
                        />

                    </Form.Group>


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            End Date
                        </Form.Label>


                        <Form.Control
                            type="date"
                            name="endDate"
                            value={
                                formData.endDate
                            }
                            onChange={
                                handleChange
                            }
                            min={
                                formData.startDate ||
                                undefined
                            }
                            disabled={
                                submitting
                            }
                        />


                        <Form.Text
                            className="text-muted"
                        >
                            Optional. Leave empty
                            if there is no end date.
                        </Form.Text>

                    </Form.Group>


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Check
                            type="switch"
                            id="edit-recurring-active"
                            name="isActive"
                            label="Active"
                            checked={
                                formData.isActive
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
                            disabled={
                                submitting
                            }
                        />

                    </Form.Group>

                </Modal.Body>


                <Modal.Footer className="recurring-modal-footer">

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


                    <LoadingButton
                        type="submit"
                        loading={
                            submitting
                        }
                        loadingText="Updating..."
                    >
                        Save Changes
                    </LoadingButton>

                </Modal.Footer>

            </Form>

        </Modal>
    );

}

export default EditRecurringTransactionModal;