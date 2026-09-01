import {
    Button
} from "react-bootstrap";


function Profile() {

    return (
        <div>

            <div
                className="
                    d-flex
                    justify-content-between
                    align-items-center
                    flex-wrap
                    gap-3
                    mb-4
                "
            >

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
                    variant="primary"
                    disabled
                >
                    Edit Profile
                </Button>

            </div>


            <div
                className="
                    bg-white
                    rounded
                    shadow-sm
                    p-4
                "
            >

                <h5 className="mb-2">
                    Profile Information
                </h5>


                <p className="text-muted mb-0">
                    Your profile details will appear here.
                </p>

            </div>

        </div>
    );

}

export default Profile;