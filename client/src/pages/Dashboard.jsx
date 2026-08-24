import {
    Button
} from "react-bootstrap";

import {
    useNavigate
} from "react-router-dom";

import {
    useAuth
} from "../context/AuthContext";


function Dashboard() {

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
        <div className="container py-5">

            <h1>
                Dashboard
            </h1>

            <p className="text-muted">
                Welcome{" "}
                {user?.name || "User"}
            </p>

            <Button
                variant="danger"
                onClick={
                    handleLogout
                }
            >
                Logout
            </Button>

        </div>
    );

}

export default Dashboard;