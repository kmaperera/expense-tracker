import { Link } from "react-router-dom";

import {
    Button,
    Card,
    Col,
    Form,
    Row
} from "react-bootstrap";


function Login() {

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


                        <Form>

                            <Form.Group
                                className="mb-3"
                                controlId="loginEmail"
                            >

                                <Form.Label>
                                    Email Address
                                </Form.Label>

                                <Form.Control
                                    type="email"
                                    placeholder="Enter your email"
                                />

                            </Form.Group>


                            <Form.Group
                                className="mb-3"
                                controlId="loginPassword"
                            >

                                <Form.Label>
                                    Password
                                </Form.Label>

                                <Form.Control
                                    type="password"
                                    placeholder="Enter your password"
                                />

                            </Form.Group>


                            <div className="d-flex justify-content-end mb-4">

                                <Link
                                    to="#"
                                    className="text-decoration-none small"
                                >
                                    Forgot password?
                                </Link>

                            </div>


                            <Button
                                type="submit"
                                variant="primary"
                                className="w-100 py-2"
                            >
                                Sign In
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