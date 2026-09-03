import {
    useState
} from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import {
    Alert,
    Button,
    Card,
    Col,
    Form,
    InputGroup,
    Row
} from "react-bootstrap";

import {
    registerUser
} from "../../services/auth.service";

import LoadingButton
    from "../../components/common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


function Register() {

    const navigate =
        useNavigate();


    const [formData, setFormData] =
        useState({
            name: "",
            email: "",
            password: "",
            confirmPassword: ""
        });


    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState("");

    const [
        showPassword,
        setShowPassword
    ] = useState(false);


    const [
        showConfirmPassword,
        setShowConfirmPassword
    ] = useState(false);


    const handleChange = (event) => {

        const {
            name,
            value
        } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

    };


    const handleSubmit = async (
        event
    ) => {

        event.preventDefault();

        setError("");
        setSuccess("");


        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password ||
            !formData.confirmPassword
        ) {

            setError(
                "Please complete all required fields."
            );

            return;

        }

        if (
            formData.password !==
            formData.confirmPassword
        ) {

            setError(
                "Passwords do not match."
            );

            return;
        }


        setLoading(true);

        try {

            const registrationData = {

                name:
                    formData.name.trim(),

                email:
                    formData.email.trim(),

                password:
                    formData.password

            };


            await registerUser(
                registrationData
            );


            setSuccess(
                "Account created successfully. You can now sign in."
            );


            setTimeout(() => {

                navigate(
                    "/login"
                );

            }, 1000);


        } catch (error) {

            setError(
                    getApiErrorMessage(
                        error,
                        "Registration failed. Please try again."
                    )
                );

        } finally {

            setLoading(false);

        }

    };


    return (
        <Row
            className="
                justify-content-center
                auth-row
            "
        >

            <Col
                xs={12}
                sm={10}
                md={8}
                lg={6}
                xl={5}
                xxl={4}
            >

                <Card
                    className="
                        border-0
                        shadow-sm
                        auth-card
                    "
                >

                    <Card.Body className="auth-card-body">

                        <div className="text-center mb-4 auth-heading">

                            <h2 className="fw-bold mb-2 auth-title">
                                Create Account
                            </h2>

                            <p className="text-muted mb-0 auth-subtitle">
                                Start managing your finances today
                            </p>

                        </div>


                        {error && (
                            <Alert
                                variant="danger"
                                className="auth-alert"
                            >
                                {error}
                            </Alert>
                        )}


                        {success && (
                            <Alert
                                variant="success"
                                className="auth-alert"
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
                                    required
                                    disabled={loading}
                                />

                            </Form.Group>


                            <Form.Group
                                className="mb-3"
                            >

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
                                    required
                                    disabled={loading}
                                />

                            </Form.Group>


                            <Form.Group
                                className="mb-3"
                            >

                                <Form.Label>
                                    Password
                                </Form.Label>

                                <InputGroup className="auth-password-input">

                                    <Form.Control
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="password"
                                        value={
                                            formData.password
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="Enter your password"
                                        required
                                        disabled={loading}
                                    />


                                    <Button
                                        type="button"
                                        variant="outline-secondary"
                                        onClick={() =>
                                            setShowPassword(
                                                (previous) =>
                                                    !previous
                                            )
                                        }
                                        disabled={loading}
                                    >
                                        {
                                            showPassword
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
                                    Confirm Password
                                </Form.Label>

                                <InputGroup className="auth-password-input">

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
                                        placeholder="Confirm your password"
                                        required
                                        disabled={loading}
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
                                        disabled={loading}
                                    >
                                        {
                                            showConfirmPassword
                                                ? "Hide"
                                                : "Show"
                                        }
                                    </Button>

                                </InputGroup>

                            </Form.Group>


                            <LoadingButton
                                type="submit"
                                variant="primary"
                                className="w-100 auth-submit-button"
                                loading={loading}
                                loadingText="Creating Account..."
                            >
                                Create Account
                            </LoadingButton>

                        </Form>


                        <div className="text-center mt-4">

                            <span className="text-muted">
                                Already have an account?{" "}
                            </span>

                            <Link
                                to="/login"
                                className="text-decoration-none fw-semibold"
                            >
                                Sign In
                            </Link>

                        </div>

                    </Card.Body>

                </Card>

            </Col>

        </Row>
    );

}

export default Register;