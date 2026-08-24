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
    loginUser
} from "../../services/auth.service";

import {
    useAuth
} from "../../context/AuthContext";


function Login() {

    const navigate =
        useNavigate();

    const {
        login
    } = useAuth();


    const [formData, setFormData] =
        useState({
            email: "",
            password: ""
        });


    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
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
        setLoading(true);

        try {

            const response =
                await loginUser(
                    formData
                );

            /*
                Adjust these two lines only
                if your backend response
                uses different property names.
            */

            const user =
                response.data?.user;

            const token =
                response.data?.token;


            if (!token) {
                throw new Error(
                    "Authentication token was not returned."
                );
            }


            login(
                user,
                token
            );

            navigate(
                "/dashboard"
            );

        } catch (error) {

            const message =
                error.response?.data?.message ||
                error.message ||
                "Login failed.";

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
                                Welcome Back
                            </h2>

                            <p className="text-muted mb-0">
                                Sign in to manage your finances
                            </p>

                        </div>


                        {error && (
                            <Alert variant="danger">
                                {error}
                            </Alert>
                        )}


                        <Form
                            onSubmit={
                                handleSubmit
                            }
                        >

                            <Form.Group
                                className="mb-3"
                                controlId="loginEmail"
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
                                className="mb-4"
                                controlId="loginPassword"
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

                                        Signing In...
                                    </>
                                ) : (
                                    "Sign In"
                                )}

                            </Button>

                        </Form>


                        <div className="text-center mt-4">

                            <span className="text-muted">
                                Don't have an account?{" "}
                            </span>

                            <Link
                                to="/register"
                                className="text-decoration-none fw-semibold"
                            >
                                Create Account
                            </Link>

                        </div>

                    </Card.Body>

                </Card>

            </Col>

        </Row>
    );

}

export default Login;