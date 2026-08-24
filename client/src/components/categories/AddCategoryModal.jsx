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

        try {

            setLoading(true);

            setError("");


            const categoryData = {

                name:
                    formData.name.trim(),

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
                            required
                        />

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