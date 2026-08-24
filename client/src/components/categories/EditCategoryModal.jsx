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
    updateCategory
} from "../../services/category.service";


function EditCategoryModal({
    show,
    onHide,
    category,
    onUpdated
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


    useEffect(() => {

        if (!show || !category) {
            return;
        }

        setFormData({
            name:
                category.name || "",

            type:
                category.type || ""
        });

        setError("");

    }, [
        show,
        category
    ]);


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

        if (loading) {
            return;
        }

        setError("");

        onHide();

    };


    const handleSubmit = async (
        event
    ) => {

        event.preventDefault();

        if (!category) {
            return;
        }


        try {

            setLoading(true);

            setError("");


            const categoryData = {

                name:
                    formData.name.trim(),

                type:
                    formData.type

            };


            const updatedCategory =
                await updateCategory(
                    category.id,
                    categoryData
                );


            onHide();


            if (onUpdated) {

                await onUpdated(
                    updatedCategory
                );

            }


        } catch (error) {

            console.error(
                "Update category error:",
                error
            );

            const errorMessage =
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.response?.data?.details ||
                "Category type cannot be changed.";

            setError(errorMessage);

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
                        Edit Category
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
                            required
                        />

                    </Form.Group>


                    <Form.Group>

                        <Form.Label>
                            Category Type
                        </Form.Label>

                        <Form.Control
                            type="text"
                            value={formData.type}
                            readOnly
                        />

                        <Form.Text className="text-muted">
                            Category type cannot be changed after creation.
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

                                Updating...
                            </>
                        ) : (
                            "Update Category"
                        )}

                    </Button>

                </Modal.Footer>

            </Form>

        </Modal>
    );

}

export default EditCategoryModal;