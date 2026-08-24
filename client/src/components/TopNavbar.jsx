import {
    Button,
    Navbar
} from "react-bootstrap";

import {
    useNavigate
} from "react-router-dom";

import {
    useAuth
} from "../context/AuthContext";


function TopNavbar() {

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
            className="
                bg-white
                border-bottom
                px-4
                py-3
            "
        >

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

        </Navbar>
    );

}

export default TopNavbar;