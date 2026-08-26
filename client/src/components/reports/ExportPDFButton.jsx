import {
    useState
} from "react";

import {
    Alert,
    Button,
    Spinner
} from "react-bootstrap";

import {
    exportTransactionsPDF
} from "../../services/report.service";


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
                error.response?.data?.message ||
                "Failed to export PDF. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };


    return (
        <div>

            <Button
                type="button"
                variant="outline-danger"
                onClick={
                    handleExport
                }
                disabled={
                    loading ||
                    disabled
                }
            >

                {loading ? (

                    <>
                        <Spinner
                            size="sm"
                            className="me-2"
                        />

                        Exporting...
                    </>

                ) : (

                    "Export PDF"

                )}

            </Button>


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