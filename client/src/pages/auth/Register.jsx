import { Link } from "react-router-dom";

import {
    Button,
    Card,
    Col,
    Form,
    Row
} from "react-bootstrap";


function Register() {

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


                        <Form>

                            <Form.Group
                                className="mb-3"
                                controlId="registerName"
                            >

                                <Form.Label>
                                    Full Name
                                </Form.Label>

                                <Form.Control
                                    type="text"
                                    placeholder="Enter your full name"
                                />

                            </Form.Group>


                            <Form.Group
                                className="mb-3"
                                controlId="registerEmail"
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
                                controlId="registerPassword"
                            >

                                <Form.Label>
                                    Password
                                </Form.Label>

                                <Form.Control
                                    type="password"
                                    placeholder="Enter your password"
                                />

                            </Form.Group>


                            <Form.Group
                                className="mb-4"
                                controlId="registerConfirmPassword"
                            >

                                <Form.Label>
                                    Confirm Password
                                </Form.Label>

                                <Form.Control
                                    type="password"
                                    placeholder="Confirm your password"
                                />

                            </Form.Group>


                            <Button
                                type="submit"
                                variant="primary"
                                className="w-100 py-2"
                            >
                                Create Account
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