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
    createTransaction
} from "../../services/transaction.service";

import {
    getCategories
} from "../../services/category.service";


function AddTransactionModal({
    show,
    onHide,
    onCreated
}) {

    const [categories, setCategories] =
        useState([]);

    const [formData, setFormData] =
        useState({
            title: "",
            amount: "",
            categoryId: "",
            transactionDate: "",
            description: ""
        });

    const [loading, setLoading] =
        useState(false);

    const [categoriesLoading, setCategoriesLoading] =
        useState(false);

    const [error, setError] =
        useState("");


    useEffect(() => {

        if (!show) {
            return;
        }


        const loadCategories =
            async () => {

                try {

                    setCategoriesLoading(true);

                    const data =
                        await getCategories();


                    if (Array.isArray(data)) {

                        setCategories(data);

                    } else if (
                        Array.isArray(
                            data?.categories
                        )
                    ) {

                        setCategories(
                            data.categories
                        );

                    } else {

                        setCategories([]);

                    }

                } catch (error) {

                    console.error(
                        "Category loading error:",
                        error
                    );

                    setError(
                        error.response?.data?.message ||
                        "Failed to load categories."
                    );

                } finally {

                    setCategoriesLoading(false);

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


    const resetForm = () => {

        setFormData({
            title: "",
            amount: "",
            categoryId: "",
            transactionDate: "",
            description: ""
        });

        setError("");

    };


    const handleClose = () => {

        resetForm();

        onHide();

    };


    const handleSubmit = async (
        event
    ) => {

        event.preventDefault();

        setError("");
        setLoading(true);


        try {

            const transactionData = {

                title:
                    formData.title,

                amount:
                    Number(
                        formData.amount
                    ),

                category_id:
                    Number(
                        formData.categoryId
                    ),

                transaction_date:
                    formData.transactionDate,

                description:
                    formData.description 

            };


            const createdTransaction =
                await createTransaction(
                    transactionData
                );


            resetForm();

            onHide();


            if (onCreated) {

                onCreated(
                    createdTransaction
                );

            }


        } catch (error) {

            console.error(
                "Create transaction error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to create transaction."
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

            <Form
                onSubmit={
                    handleSubmit
                }
            >

                <Modal.Header closeButton>

                    <Modal.Title>
                        Add Transaction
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
                            placeholder="Enter transaction title"
                            required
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
                            placeholder="Enter amount"
                            min="0.01"
                            step="0.01"
                            required
                        />

                    </Form.Group>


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
                                categoriesLoading
                            }
                            required
                        >

                            <option value="">
                                {categoriesLoading
                                    ? "Loading categories..."
                                    : "Select category"}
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

                                        {category.name}
                                        {" - "}
                                        {category.type}

                                    </option>

                                )
                            )}

                        </Form.Select>

                    </Form.Group>


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            Transaction Date
                        </Form.Label>

                        <Form.Control
                            type="date"
                            name="transactionDate"
                            value={
                                formData.transactionDate
                            }
                            onChange={
                                handleChange
                            }
                            required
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
                            placeholder="Enter description (optional)"
                        />

                    </Form.Group>

                </Modal.Body>


                <Modal.Footer>

                    <Button
                        variant="secondary"
                        onClick={
                            handleClose
                        }
                        disabled={loading}
                    >
                        Cancel
                    </Button>


                    <Button
                        type="submit"
                        variant="primary"
                        disabled={
                            loading ||
                            categoriesLoading
                        }
                    >

                        {loading ? (
                            <>
                                <Spinner
                                    animation="border"
                                    size="sm"
                                    className="me-2"
                                />

                                Adding...
                            </>
                        ) : (
                            "Add Transaction"
                        )}

                    </Button>

                </Modal.Footer>

            </Form>

        </Modal>
    );

}

export default AddTransactionModal;