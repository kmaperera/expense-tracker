import {
    Button
} from "react-bootstrap";


function EmptyState({
    icon = "📭",
    title = "No data found",
    message = "",
    actionText = "",
    onAction = null
}) {

    return (
        <div
            className="
                text-center
                py-5
            "
        >

            <div
                className="
                    fs-1
                    mb-3
                "
            >
                {icon}
            </div>


            <h5
                className="
                    fw-semibold
                    mb-2
                "
            >
                {title}
            </h5>


            {message && (

                <p
                    className="
                        text-muted
                        mb-3
                    "
                >
                    {message}
                </p>

            )}


            {onAction &&
                actionText && (

                    <Button
                        onClick={
                            onAction
                        }
                    >
                        {actionText}
                    </Button>

            )}

        </div>
    );

}

export default EmptyState;