import {
    Alert
} from "react-bootstrap";


function ReportPlaceholder() {

    return (
        <Alert
            variant="light"
            className="
                border
                mt-4
                mb-0
                text-muted
            "
        >
            Select the report period
            and click Generate Report
            to view your financial summary.
        </Alert>
    );

}

export default ReportPlaceholder;