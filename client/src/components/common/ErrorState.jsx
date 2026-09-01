import {
    Alert,
    Button
} from "react-bootstrap";


function ErrorState({
    title = "Something went wrong",
    message = "An unexpected error occurred.",
    onRetry = null,
    retryText = "Try Again",
    variant = "danger"
}) {

    return (
        <Alert
            variant={
                variant
            }
        >

            <div className="fw-semibold mb-1">
                {title}
            </div>


            {message && (

                <div className="small">
                    {message}
                </div>

            )}


            {onRetry && (

                <Button
                    variant={
                        `outline-${variant}`
                    }
                    size="sm"
                    className="mt-3"
                    onClick={
                        onRetry
                    }
                >
                    {retryText}
                </Button>

            )}

        </Alert>
    );

}

export default ErrorState;