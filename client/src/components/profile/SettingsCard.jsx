import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Card,
    Form
} from "react-bootstrap";


const STORAGE_KEY =
    "expenseTrackerProfileSettings";


const DEFAULT_SETTINGS = {
    showAccountDetails: true
};


function SettingsCard({
    onSettingsChange
}) {

    const [
        settings,
        setSettings
    ] = useState(
        DEFAULT_SETTINGS
    );


    const [
        savedMessage,
        setSavedMessage
    ] = useState("");


    const [
        settingsError,
        setSettingsError
    ] = useState("");


    useEffect(() => {

        try {

            const storedSettings =
                localStorage.getItem(
                    STORAGE_KEY
                );


            if (!storedSettings) {
                return;
            }


            const parsedSettings =
                JSON.parse(
                    storedSettings
                );


            const loadedSettings = {
                ...DEFAULT_SETTINGS,
                ...parsedSettings
            };


            setSettings(
                loadedSettings
            );


            onSettingsChange?.(
                loadedSettings
            );

        } catch (error) {

            console.error(
                "Failed to load profile settings:",
                error
            );


            setSettingsError(
                "Saved preferences could not be loaded."
            );

        }

    }, [onSettingsChange]);


    const handleShowAccountDetailsChange = (
        event
    ) => {

        setSavedMessage("");
        setSettingsError("");

        const updatedSettings = {
            ...settings,

            showAccountDetails:
                event.target.checked
        };

        setSettings(
            updatedSettings
        );

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(
                    updatedSettings
                )
            );

            setSavedMessage(
                "Preference saved."
            );

        } catch (error) {

            console.error(
                "Failed to save profile settings:",
                error
            );

            setSavedMessage("");

            setSettingsError(
                "Preference could not be saved."
            );

        }

        onSettingsChange?.(
            updatedSettings
        );
    };


    return (
        <Card
            className="
                border-0
                shadow-sm
                mt-4
                profile-settings-card
            "
        >

            <Card.Body>

                <div className="mb-4">

                    <h5 className="fw-semibold mb-1">
                        Preferences
                    </h5>


                    <p className="text-muted small mb-0">
                        Customize how your profile
                        information is displayed.
                    </p>

                </div>


                {savedMessage && (

                    <Alert
                        variant="success"
                        dismissible
                        onClose={() =>
                            setSavedMessage("")
                        }
                    >
                        {savedMessage}
                    </Alert>

                )}


                {settingsError && (

                    <Alert
                        variant="warning"
                        dismissible
                        onClose={() =>
                            setSettingsError("")
                        }
                    >
                        {settingsError}
                    </Alert>

                )}


                <div
                    className="
                        d-flex
                        justify-content-between
                        align-items-center
                        gap-3
                        profile-setting-row
                    "
                >

                    <div className="profile-setting-content">

                        <div className="fw-semibold">
                            Show Account Details
                        </div>


                        <small className="text-muted">
                            Display your account ID,
                            creation date and last
                            updated date.
                        </small>

                    </div>


                    <Form.Check
                        type="switch"
                        id="show-account-details"
                        checked={
                            settings.showAccountDetails
                        }
                        onChange={
                            handleShowAccountDetailsChange
                        }
                    />

                </div>

            </Card.Body>

        </Card>
    );

}

export default SettingsCard;