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
    getCategories
} from "../../services/category.service";

import {
    updateBudget
} from "../../services/budget.service";

import LoadingButton
    from "../common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


function EditBudgetModal({
    show,
    onHide,
    budget,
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
        amount: "",
        startDate: "",
        endDate: ""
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
            !show ||
            !budget
        ) {
            return;
        }


        setFormData({
            categoryId:
                budget.category?.id
                    ? String(
                        budget.category.id
                    )
                    : "",

            amount:
                budget.amount ?? "",

            startDate:
                budget.startDate || "",

            endDate:
                budget.endDate || ""
        });


        setError("");

    }, [
        show,
        budget
    ]);


    useEffect(() => {

        if (!show) {
            return;
        }


        const loadCategories = async () => {

            setLoadingCategories(true);


            try {

                const data =
                    await getCategories();


                const expenseCategories =
                    Array.isArray(data)
                        ? data.filter(
                            (category) =>
                                category.type ===
                                "Expense"
                        )
                        : [];


                setCategories(
                    expenseCategories
                );

            } catch (error) {

                console.error(
                    "Failed to load categories:",
                    error
                );


                setError(
                    error.response?.data?.message ||
                    "Failed to load expense categories."
                );

            } finally {

                setLoadingCategories(false);

            }

        };


        loadCategories();

    }, [show]);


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


        if (
            !budget?.id
        ) {

            setError(
                "Budget information is unavailable."
            );

            return;

        }


        if (
            !formData.categoryId ||
            !formData.amount ||
            !formData.startDate ||
            !formData.endDate
        ) {

            setError(
                "Please complete all required fields."
            );

            return;

        }


        if (
            Number(formData.amount) <= 0
        ) {

            setError(
                "Budget amount must be greater than zero."
            );

            return;

        }


        if (
            formData.startDate >
            formData.endDate
        ) {

            setError(
                "Start date cannot be after end date."
            );

            return;

        }


        setSubmitting(true);


        try {

            const budgetData = {

                categoryId:
                    Number(
                        formData.categoryId
                    ),

                amount:
                    Number(
                        formData.amount
                    ),

                startDate:
                    formData.startDate,

                endDate:
                    formData.endDate

            };


            const updatedBudget =
                await updateBudget(
                    budget.id,
                    budgetData
                );


            onUpdated?.(
                updatedBudget
            );


            onHide();

        } catch (error) {

            console.error(
                "Failed to update budget:",
                error
            );


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to update budget."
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
            className="budget-modal"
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

                <Modal.Header closeButton>

                    <Modal.Title>
                        Edit Budget
                    </Modal.Title>

                </Modal.Header>


                <Modal.Body>

                    {error && (

                        <Alert variant="danger">
                            {error}
                        </Alert>

                    )}


                    <Form.Group className="mb-3">

                        <Form.Label>
                            Expense Category
                        </Form.Label>


                        {loadingCategories ? (

                            <div className="py-2">

                                <Spinner
                                    animation="border"
                                    size="sm"
                                    className="me-2"
                                />

                                Loading categories...

                            </div>

                        ) : (

                            <Form.Select
                                name="categoryId"
                                value={
                                    formData.categoryId
                                }
                                onChange={
                                    handleChange
                                }
                                required
                                disabled={submitting}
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
                                        </option>

                                    )
                                )}

                            </Form.Select>

                        )}

                    </Form.Group>


                    <Form.Group className="mb-3">

                        <Form.Label>
                            Budget Amount
                        </Form.Label>

                        <Form.Control
                            type="number"
                            name="amount"
                            min="0.01"
                            step="0.01"
                            value={
                                formData.amount
                            }
                            onChange={
                                handleChange
                            }
                            required
                            disabled={submitting}
                        />

                    </Form.Group>


                    <Form.Group className="mb-3">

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
                            required
                            disabled={submitting}
                        />

                    </Form.Group>


                    <Form.Group>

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
                            required
                            disabled={submitting}
                        />

                    </Form.Group>

                </Modal.Body>


                <Modal.Footer className="budget-modal-footer">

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

export default EditBudgetModal;