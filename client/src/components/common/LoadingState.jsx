import {
    Spinner
} from "react-bootstrap";


function LoadingState({
    message = "Loading..."
}) {

    return (
        <div
            className="
                d-flex
                flex-column
                justify-content-center
                align-items-center
                py-5
            "
        >

            <Spinner
                animation="border"
                role="status"
            />


            {message && (

                <div
                    className="
                        text-muted
                        mt-3
                    "
                >
                    {message}
                </div>

            )}

        </div>
    );

}

export default LoadingState;