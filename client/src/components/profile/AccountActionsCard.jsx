import {
    useState
} from "react";

import {
    Alert,
    Button,
    Card,
    Modal
} from "react-bootstrap";

import {
    useNavigate
} from "react-router-dom";

import {
    useAuth
} from "../../context/AuthContext";


function AccountActionsCard() {

    const navigate =
        useNavigate();


    const {
        logout
    } = useAuth();


    const [
        showLogoutModal,
        setShowLogoutModal
    ] = useState(false);


    const handleLogout = () => {

        logout();

        navigate(
            "/login"
        );

    };


    return (
        <>

            <Card
                className="
                    border-0
                    shadow-sm
                    mt-4
                    profile-account-actions-card
                "
            >

                <Card.Body>

                    <div className="mb-4">

                        <h5 className="fw-semibold mb-1">
                            Account Actions
                        </h5>


                        <p className="text-muted small mb-0">
                            Manage your current account session.
                        </p>

                    </div>


                    <Alert
                        variant="light"
                        className="
                            border
                            d-flex
                            justify-content-between
                            align-items-center
                            flex-wrap
                            gap-3
                            mb-0
                            profile-account-action
                        "
                    >

                        <div className="profile-account-action-content">

                            <div className="fw-semibold">
                                Sign Out
                            </div>


                            <small className="text-muted">
                                Sign out from your current session.
                            </small>

                        </div>


                        <Button
                            variant="outline-danger"
                            onClick={() =>
                                setShowLogoutModal(true)
                            }
                        >
                            Sign Out
                        </Button>

                    </Alert>

                </Card.Body>

            </Card>


            <Modal
                show={showLogoutModal}
                onHide={() =>
                    setShowLogoutModal(false)
                }
                centered
                fullscreen="sm-down"
                className="profile-modal"
            >

                <Modal.Header closeButton>

                    <Modal.Title>
                        Confirm Sign Out
                    </Modal.Title>

                </Modal.Header>


                <Modal.Body>

                    Are you sure you want to sign out
                    from your account?

                </Modal.Body>


                <Modal.Footer className="profile-modal-footer">

                    <Button
                        variant="secondary"
                        onClick={() =>
                            setShowLogoutModal(false)
                        }
                    >
                        Cancel
                    </Button>


                    <Button
                        variant="danger"
                        onClick={
                            handleLogout
                        }
                    >
                        Sign Out
                    </Button>

                </Modal.Footer>

            </Modal>

        </>
    );

}

export default AccountActionsCard;