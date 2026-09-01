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
    updateProfile
} from "../../services/auth.service";


function EditProfileModal({
    show,
    onHide,
    profile,
    onUpdated
}) {

    const [
        formData,
        setFormData
    ] = useState({
        name: "",
        email: ""
    });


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
            profile
        ) {

            setFormData({
                name:
                    profile.name || "",

                email:
                    profile.email || ""
            });


            setError("");

        }

    }, [
        show,
        profile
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


        const name =
            formData.name.trim();


        const email =
            formData.email.trim();


        if (
            !name ||
            !email
        ) {

            setError(
                "Name and email are required."
            );

            return;

        }


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (
            !emailPattern.test(email)
        ) {

            setError(
                "Please enter a valid email address."
            );

            return;

        }


        const profileData = {
            name,
            email
        };


        try {

            setSubmitting(true);


            const updatedProfile =
                await updateProfile(
                    profileData
                );


            await onUpdated?.(
                updatedProfile
            );


            onHide();

        } catch (error) {

            console.error(
                "Failed to update profile:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to update profile."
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
                        Edit Profile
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
                            Full Name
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
                            placeholder="Enter your full name"
                            disabled={
                                submitting
                            }
                        />

                    </Form.Group>


                    <Form.Group>

                        <Form.Label>
                            Email Address
                        </Form.Label>


                        <Form.Control
                            type="email"
                            name="email"
                            value={
                                formData.email
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="Enter your email"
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

                                Updating...
                            </>

                        ) : (

                            "Save Changes"

                        )}

                    </Button>

                </Modal.Footer>

            </Form>

        </Modal>
    );

}

export default EditProfileModal;