import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Button,
    Card,
    Col,
    Row
} from "react-bootstrap";

import {
    getProfile
} from "../../services/auth.service";

import EditProfileModal
    from "../../components/profile/EditProfileModal";

import ChangePasswordCard
    from "../../components/profile/ChangePasswordCard";

import SettingsCard
    from "../../components/profile/SettingsCard";

import AccountActionsCard
    from "../../components/profile/AccountActionsCard";

import {
    useAuth
} from "../../context/AuthContext";

import LoadingState
    from "../../components/common/LoadingState";

import ErrorState
    from "../../components/common/ErrorState";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


function Profile() {

    const [
        profile,
        setProfile
    ] = useState(null);


    const [
        loading,
        setLoading
    ] = useState(true);


    const {
        updateUser
    } = useAuth();


    const [
        error,
        setError
    ] = useState("");


    const [
        showEditModal,
        setShowEditModal
    ] = useState(false);

    const [
        profileSettings,
        setProfileSettings
    ] = useState({
        showAccountDetails: true
    });


    const loadProfile = async () => {

        setLoading(true);
        setError("");


        try {

            const data =
                await getProfile();


            setProfile(
                data || null
            );

        } catch (error) {

            console.error(
                "Failed to load profile:",
                error
            );


            setProfile(null);


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to load profile."
                )
            );

        } finally {

            setLoading(false);

        }

    };


    const handleProfileUpdated = async (
        updatedProfile
    ) => {

        setProfile(
            updatedProfile
        );


        updateUser({
            id:
                updatedProfile.id,

            name:
                updatedProfile.name,

            email:
                updatedProfile.email
        });

    };


    useEffect(() => {

        loadProfile();

    }, []);


    const formatDate = (
        value
    ) => {

        if (!value) {
            return "-";
        }


        const date =
            new Date(value);


        if (
            Number.isNaN(
                date.getTime()
            )
        ) {
            return value;
        }


        return date.toLocaleDateString(
            "en-GB",
            {
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
            }
        );

    };


    if (loading) {

        return (
            <LoadingState
                message="Loading profile..."
            />
        );

    }


    return (
        <div>

            <div className="page-header">

                <div>

                    <h2 className="fw-bold mb-1">
                        Profile & Settings
                    </h2>


                    <p className="text-muted mb-0">
                        Manage your account information
                        and security settings.
                    </p>

                </div>


                <Button
                    onClick={() =>
                        setShowEditModal(true)
                    }
                    disabled={
                        !profile ||
                        Boolean(error)
                    }
                >
                    Edit Profile
                </Button>

            </div>


            {error ? (

                <ErrorState
                    title="Unable to load profile"
                    message={
                        error
                    }
                    onRetry={
                        loadProfile
                    }
                />

            ) : profile ? (

                <>

                <Row className="g-4 profile-main-row">

                    <Col
                        xs={12}
                        lg={4}
                    >

                        <Card
                            className="
                                border-0
                                shadow-sm
                                h-100
                                profile-identity-card
                            "
                        >

                            <Card.Body
                                className="
                                    text-center
                                    d-flex
                                    flex-column
                                    justify-content-center
                                    align-items-center
                                "
                            >

                                <div
                                    className="
                                        rounded-circle
                                        bg-light
                                        d-flex
                                        align-items-center
                                        justify-content-center
                                        mb-3
                                        profile-avatar
                                    "
                                >

                                    {
                                        profile.name
                                            ?.charAt(0)
                                            ?.toUpperCase() ||
                                        "U"
                                    }

                                </div>


                                <h4 className="fw-bold mb-1 profile-display-name">
                                    {
                                        profile.name ||
                                        "User"
                                    }
                                </h4>


                                <p className="text-muted mb-0 profile-display-name">
                                    {
                                        profile.email ||
                                        "-"
                                    }
                                </p>

                            </Card.Body>

                        </Card>

                    </Col>


                    <Col
                        xs={12}
                        lg={8}
                    >

                        <Card
                            className="
                                border-0
                                shadow-sm
                                h-100
                                profile-info-card
                            "
                        >

                            <Card.Body>

                                <h5
                                    className="
                                        fw-semibold
                                        mb-4
                                    "
                                >
                                    Profile Information
                                </h5>


                                <Row className="g-4 profile-main-row">

                                    <Col
                                        xs={12}
                                        md={6}
                                    >

                                        <small className="text-muted">
                                            Full Name
                                        </small>


                                        <div
                                            className="
                                                fw-semibold
                                                mt-1
                                                profile-info-value
                                            "
                                        >
                                            {
                                                profile.name ||
                                                "-"
                                            }
                                        </div>

                                    </Col>


                                    <Col
                                        xs={12}
                                        md={6}
                                    >

                                        <small className="text-muted">
                                            Email Address
                                        </small>


                                        <div
                                            className="
                                                fw-semibold
                                                mt-1
                                                profile-info-value
                                            "
                                        >
                                            {
                                                profile.email ||
                                                "-"
                                            }
                                        </div>

                                    </Col>


                                {profileSettings.showAccountDetails && (
                                    <Col
                                        xs={12}
                                        md={6}
                                    >

                                        <small className="text-muted">
                                            Account ID
                                        </small>


                                        <div
                                            className="
                                                fw-semibold
                                                mt-1
                                                profile-info-value
                                            "
                                        >
                                            {
                                                profile.id ??
                                                "-"
                                            }
                                        </div>

                                    </Col>
                                )}


                                {profileSettings.showAccountDetails && (
                                    <Col
                                        xs={12}
                                        md={6}
                                    >

                                        <small className="text-muted">
                                            Account Created
                                        </small>


                                        <div
                                            className="
                                                fw-semibold
                                                mt-1
                                                profile-info-value
                                            "
                                        >
                                            {formatDate(
                                                profile.created_at
                                            )}
                                        </div>

                                    </Col>
                                )}


                                {profileSettings.showAccountDetails && (
                                    <Col
                                        xs={12}
                                        md={6}
                                    >

                                        <small className="text-muted">
                                            Last Updated
                                        </small>


                                        <div
                                            className="
                                                fw-semibold
                                                mt-1
                                                profile-info-value
                                            "
                                        >
                                            {formatDate(
                                                profile.updated_at
                                            )}
                                        </div>

                                    </Col>
                                )}

                                </Row>

                            </Card.Body>

                        </Card>

                    </Col>

                </Row>

                <ChangePasswordCard />

                <SettingsCard
                    onSettingsChange={
                        setProfileSettings
                    }
                />
                
                <AccountActionsCard />

            </>

            ) : (

                <Alert variant="warning">

                    <div className="fw-semibold mb-1">
                        Profile information unavailable
                    </div>


                    <div className="small">
                        Your profile details could not be displayed.
                    </div>


                    <Button
                        variant="outline-warning"
                        size="sm"
                        className="mt-3"
                        onClick={
                            loadProfile
                        }
                    >
                        Reload Profile
                    </Button>

                </Alert>

            )}

            <EditProfileModal
                show={
                    showEditModal
                }
                profile={
                    profile
                }
                onHide={() =>
                    setShowEditModal(false)
                }
                onUpdated={
                    handleProfileUpdated
                }
            />

        </div>
    );

}

export default Profile;