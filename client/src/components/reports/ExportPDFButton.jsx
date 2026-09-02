import {
    useState
} from "react";

import {
    Alert
} from "react-bootstrap";

import {
    exportTransactionsPDF
} from "../../services/report.service";

import LoadingButton
    from "../common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


function ExportPDFButton({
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

            const pdfBlob =
                await exportTransactionsPDF(
                    params
                );


            const file =
                new Blob(
                    [pdfBlob],
                    {
                        type: "application/pdf"
                    }
                );


            const url =
                window.URL.createObjectURL(
                    file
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
                `transactions-${today}.pdf`;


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
                "PDF export failed:",
                error
            );


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to export PDF."
                )
            );

        } finally {

            setLoading(false);

        }

    };


    return (
        <div>

            <LoadingButton
                variant="outline-danger"
                onClick={
                    handleExport
                }
                loading={
                    exporting
                }
                loadingText="Exporting..."
                disabled={
                    disabled
                }
            >
                Export PDF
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

export default ExportPDFButton;