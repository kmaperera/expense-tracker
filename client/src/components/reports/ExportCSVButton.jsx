import {
    useState
} from "react";

import {
    Alert
} from "react-bootstrap";

import {
    exportTransactionsCSV
} from "../../services/report.service";

import LoadingButton
    from "../common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


function ExportCSVButton({
    params = {},
    disabled = false
}) {

    const [
        loading,
        setLoading
    ] = useState(false);


    const [
        error,
        setError
    ] = useState("");


    const handleExport = async () => {

        setLoading(true);
        setError("");


        try {

            const csvBlob =
                await exportTransactionsCSV(
                    params
                );


            const url =
                window.URL.createObjectURL(
                    csvBlob
                );


            const link =
                document.createElement(
                    "a"
                );


            link.href = url;


            const today =
                new Date()
                    .toISOString()
                    .split("T")[0];


            link.download =
                `transactions-${today}.csv`;


            document.body.appendChild(
                link
            );


            link.click();


            document.body.removeChild(
                link
            );


            window.URL.revokeObjectURL(
                url
            );

        } catch (error) {

            console.error(
                "CSV export failed:",
                error
            );


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to export CSV."
                )
            );

        } finally {

            setLoading(false);

        }

    };


    return (
        <div className="report-export-button">

            <LoadingButton
                variant="outline-success"
                className="report-export-control"
                onClick={
                    handleExport
                }
                loading={
                    loading
                }
                loadingText="Exporting..."
                disabled={
                    disabled
                }
            >
                Export CSV
            </LoadingButton>


            {error && (

                <Alert
                    variant="danger"
                    className="mt-2 mb-0"
                >
                    {error}
                </Alert>

            )}

        </div>
    );

}

export default ExportCSVButton;