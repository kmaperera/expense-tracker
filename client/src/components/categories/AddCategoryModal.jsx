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
    createCategory
} from "../../services/category.service";


function AddCategoryModal({
    show,
    onHide,
    onCreated
}) {

    const [
        formData,
        setFormData
    ] = useState({
        name: "",
        type: ""
    });

    const [
        loading,
        setLoading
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
            name: "",
            type: ""
        });

        setError("");

    };


    const handleClose = () => {

        if (loading) {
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


        const categoryName =
            formData.name.trim();


        if (!categoryName) {

            setError(
                "Category name is required."
            );

            return;
        }


        if (categoryName.length < 2) {

            setError(
                "Category name must contain at least 2 characters."
            );

            return;
        }


        if (categoryName.length > 50) {

            setError(
                "Category name must not exceed 50 characters."
            );

            return;
        }


        if (
            formData.type !== "Income" &&
            formData.type !== "Expense"
        ) {

            setError(
                "Please select a valid category type."
            );

            return;
        }

        try {

            setLoading(true);

            setError("");


            const categoryData = {

                name:
                    categoryName,

                type:
                    formData.type

            };


            const createdCategory =
                await createCategory(
                    categoryData
                );


            resetForm();

            onHide();


            if (onCreated) {

                await onCreated(
                    createdCategory
                );

            }


        } catch (error) {

            console.error(
                "Create category error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to create category."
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
                        Add Category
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
                            Category Name
                        </Form.Label>

                        <Form.Control
                            type="text"
                            name="name"
                            value={
                                formData.name
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="Enter category name"
                            maxLength={50}
                            required
                        />

                        <Form.Text className="text-muted">
                            {formData.name.length}/50 characters
                        </Form.Text>

                    </Form.Group>


                    <Form.Group>

                        <Form.Label>
                            Category Type
                        </Form.Label>

                        <Form.Select
                            name="type"
                            value={
                                formData.type
                            }
                            onChange={
                                handleChange
                            }
                            required
                        >

                            <option value="">
                                Select category type
                            </option>

                            <option value="Income">
                                Income
                            </option>

                            <option value="Expense">
                                Expense
                            </option>

                        </Form.Select>

                    </Form.Group>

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
                        type="submit"
                        variant="primary"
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

                                Adding...
                            </>
                        ) : (
                            "Add Category"
                        )}

                    </Button>

                </Modal.Footer>

            </Form>

        </Modal>
    );

}

export default AddCategoryModal;