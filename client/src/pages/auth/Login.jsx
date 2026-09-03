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
    loginUser
} from "../../services/auth.service";

import {
    useAuth
} from "../../context/AuthContext";

import LoadingButton
    from "../../components/common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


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

    const [
        showPassword,
        setShowPassword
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

            setError(
                getApiErrorMessage(
                    error,
                    "Login failed. Please try again."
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

                        <div
                            className="
                                text-center
                                mb-4
                                auth-heading
                            "
                        >

                            <h2
                                className="
                                    fw-bold
                                    mb-2
                                    auth-title
                                "
                            >
                                Welcome Back
                            </h2>

                            <p
                                className="
                                    text-muted
                                    mb-0
                                    auth-subtitle
                                "
                            >
                                Sign in to manage your finances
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
                                    disabled={loading}
                                />

                            </Form.Group>


                            <Form.Group
                                className="mb-4"
                                controlId="loginPassword"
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


                            <LoadingButton
                                type="submit"
                                variant="primary"
                                className="w-100 auth-submit-button"
                                loading={loading}
                                loadingText="Signing In..."
                            >
                                Sign In
                            </LoadingButton>

                        </Form>


                        <div
                            className="
                                text-center
                                mt-4
                                auth-footer
                            "
                        >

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