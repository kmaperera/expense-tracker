import {
    Button,
    Spinner
} from "react-bootstrap";


function LoadingButton({
    loading = false,
    loadingText = "Loading...",
    children,
    disabled = false,
    ...props
}) {

    return (
        <Button
            {...props}
            disabled={
                loading ||
                disabled
            }
        >

            {loading ? (

                <>
                    <Spinner
                        animation="border"
                        size="sm"
                        className="me-2"
                    />

                    {loadingText}
                </>

            ) : (

                children

            )}

        </Button>
    );

}

export default LoadingButton;