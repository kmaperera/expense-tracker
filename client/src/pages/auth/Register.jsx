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
    Row,
    Spinner
} from "react-bootstrap";

import {
    registerUser
} from "../../services/auth.service";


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
                    formData.name,

                email:
                    formData.email,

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

            const message =
                error.response?.data?.message ||
                error.message ||
                "Registration failed.";

            setError(message);

        } finally {

            setLoading(false);

        }

    };


    return (
        <Row className="justify-content-center">

            <Col
                xs={12}
                sm={10}
                md={7}
                lg={5}
                xl={4}
            >

                <Card className="border-0 shadow-sm">

                    <Card.Body className="p-4 p-md-5">

                        <div className="text-center mb-4">

                            <h2 className="fw-bold mb-2">
                                Create Account
                            </h2>

                            <p className="text-muted mb-0">
                                Start managing your finances today
                            </p>

                        </div>


                        {error && (
                            <Alert variant="danger">
                                {error}
                            </Alert>
                        )}


                        {success && (
                            <Alert variant="success">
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
                                />

                            </Form.Group>


                            <Form.Group
                                className="mb-3"
                            >

                                <Form.Label>
                                    Password
                                </Form.Label>

                                <Form.Control
                                    type="password"
                                    name="password"
                                    value={
                                        formData.password
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Enter your password"
                                    required
                                />

                            </Form.Group>


                            <Form.Group
                                className="mb-4"
                            >

                                <Form.Label>
                                    Confirm Password
                                </Form.Label>

                                <Form.Control
                                    type="password"
                                    name="confirmPassword"
                                    value={
                                        formData.confirmPassword
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Confirm your password"
                                    required
                                />

                            </Form.Group>


                            <Button
                                type="submit"
                                variant="primary"
                                className="w-100 py-2"
                                disabled={loading}
                            >

                                {loading ? (
                                    <>
                                        <Spinner
                                            size="sm"
                                            className="me-2"
                                        />

                                        Creating Account...
                                    </>
                                ) : (
                                    "Create Account"
                                )}

                            </Button>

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