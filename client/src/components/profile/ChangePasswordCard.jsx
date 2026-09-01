import {
    useState
} from "react";

import {
    Alert,
    Button,
    Card,
    Form,
    InputGroup,
    Spinner
} from "react-bootstrap";

import {
    changePassword
} from "../../services/auth.service";


function ChangePasswordCard() {

    const [
        formData,
        setFormData
    ] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });


    const [
        showCurrentPassword,
        setShowCurrentPassword
    ] = useState(false);


    const [
        showNewPassword,
        setShowNewPassword
    ] = useState(false);


    const [
        showConfirmPassword,
        setShowConfirmPassword
    ] = useState(false);


    const [
        submitting,
        setSubmitting
    ] = useState(false);


    const [
        error,
        setError
    ] = useState("");


    const [
        success,
        setSuccess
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
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
        });

    };


    const handleSubmit = async (
        event
    ) => {

        event.preventDefault();


        setError("");
        setSuccess("");


        const {
            currentPassword,
            newPassword,
            confirmPassword
        } = formData;


        if (
            !currentPassword ||
            !newPassword ||
            !confirmPassword
        ) {

            setError(
                "All password fields are required."
            );

            return;

        }


        if (
            newPassword !==
            confirmPassword
        ) {

            setError(
                "New password and confirm password do not match."
            );

            return;

        }


        if (
            currentPassword ===
            newPassword
        ) {

            setError(
                "New password must be different from the current password."
            );

            return;

        }


        const passwordData = {

            currentPassword,

            newPassword

        };


        try {

            setSubmitting(true);


            const response =
                await changePassword(
                    passwordData
                );


            setSuccess(
                response?.message ||
                "Password changed successfully."
            );


            resetForm();

        } catch (error) {

            console.error(
                "Failed to change password:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to change password."
            );

        } finally {

            setSubmitting(false);

        }

    };


    return (
        <Card
            className="
                border-0
                shadow-sm
                mt-4
            "
        >

            <Card.Body>

                <div className="mb-4">

                    <h5 className="fw-semibold mb-1">
                        Change Password
                    </h5>


                    <p className="text-muted small mb-0">
                        Update your account password.
                    </p>

                </div>


                {error && (

                    <Alert
                        variant="danger"
                        dismissible
                        onClose={() =>
                            setError("")
                        }
                    >
                        {error}
                    </Alert>

                )}


                {success && (

                    <Alert
                        variant="success"
                        dismissible
                        onClose={() =>
                            setSuccess("")
                        }
                    >
                        {success}
                    </Alert>

                )}


                <Form
                    onSubmit={
                        handleSubmit
                    }
                >

                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            Current Password
                        </Form.Label>


                        <InputGroup>

                            <Form.Control
                                type={
                                    showCurrentPassword
                                        ? "text"
                                        : "password"
                                }
                                name="currentPassword"
                                value={
                                    formData.currentPassword
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter current password"
                                disabled={
                                    submitting
                                }
                            />


                            <Button
                                type="button"
                                variant="outline-secondary"
                                onClick={() =>
                                    setShowCurrentPassword(
                                        (previous) =>
                                            !previous
                                    )
                                }
                                disabled={
                                    submitting
                                }
                            >
                                {
                                    showCurrentPassword
                                        ? "Hide"
                                        : "Show"
                                }
                            </Button>

                        </InputGroup>

                    </Form.Group>


                    <Form.Group
                        className="mb-3"
                    >

                        <Form.Label>
                            New Password
                        </Form.Label>


                        <InputGroup>

                            <Form.Control
                                type={
                                    showNewPassword
                                        ? "text"
                                        : "password"
                                }
                                name="newPassword"
                                value={
                                    formData.newPassword
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter new password"
                                disabled={
                                    submitting
                                }
                            />


                            <Button
                                type="button"
                                variant="outline-secondary"
                                onClick={() =>
                                    setShowNewPassword(
                                        (previous) =>
                                            !previous
                                    )
                                }
                                disabled={
                                    submitting
                                }
                            >
                                {
                                    showNewPassword
                                        ? "Hide"
                                        : "Show"
                                }
                            </Button>

                        </InputGroup>

                    </Form.Group>


                    <Form.Group
                        className="mb-4"
                    >

                        <Form.Label>
                            Confirm New Password
                        </Form.Label>


                        <InputGroup>

                            <Form.Control
                                type={
                                    showConfirmPassword
                                        ? "text"
                                        : "password"
                                }
                                name="confirmPassword"
                                value={
                                    formData.confirmPassword
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Confirm new password"
                                disabled={
                                    submitting
                                }
                            />


                            <Button
                                type="button"
                                variant="outline-secondary"
                                onClick={() =>
                                    setShowConfirmPassword(
                                        (previous) =>
                                            !previous
                                    )
                                }
                                disabled={
                                    submitting
                                }
                            >
                                {
                                    showConfirmPassword
                                        ? "Hide"
                                        : "Show"
                                }
                            </Button>

                        </InputGroup>

                    </Form.Group>


                    <div
                        className="
                            d-flex
                            justify-content-end
                        "
                    >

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

                                    Changing...
                                </>

                            ) : (

                                "Change Password"

                            )}

                        </Button>

                    </div>

                </Form>

            </Card.Body>

        </Card>
    );

}

export default ChangePasswordCard;