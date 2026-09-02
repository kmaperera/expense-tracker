import {
    Button,
    Container,
    Navbar
} from "react-bootstrap";

import {
    useNavigate
} from "react-router-dom";

import {
    useAuth
} from "../context/AuthContext";


function TopNavbar({
        onMenuClick
    }) {

    const navigate =
        useNavigate();

    const {
        user,
        logout
    } = useAuth();


    const handleLogout = () => {

        logout();

        navigate(
            "/login"
        );

    };


    return (
        <Navbar
            bg="white"
            className="top-navbar border-bottom"
        >

            <Container fluid>

                <div className="d-flex align-items-center">

                    <Button
                        variant="outline-secondary"
                        className="
                            d-lg-none
                            me-2
                            navbar-menu-button
                        "
                        onClick={
                            onMenuClick
                        }
                        aria-label="Open navigation menu"
                    >
                        ☰
                    </Button>


                    <Navbar.Brand
                        className="
                            mb-0
                            fw-semibold
                        "
                    >
                        Expense Tracker
                    </Navbar.Brand>

                </div>

                <div
                    className="
                        w-100
                        d-flex
                        justify-content-between
                        align-items-center
                    "
                >

                    <div>

                        <span className="text-muted">
                            Welcome,
                        </span>

                        <strong className="ms-1">
                            {
                                user?.name ||
                                "User"
                            }
                        </strong>

                    </div>


                    <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={
                            handleLogout
                        }
                    >
                        Logout
                    </Button>

                </div>

            </Container>

    </Navbar>
    );

}

export default TopNavbar;