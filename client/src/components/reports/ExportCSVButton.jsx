import {
    useState
} from "react";

import {
    Alert,
    Button,
    Spinner
} from "react-bootstrap";

import {
    exportTransactionsCSV
} from "../../services/report.service";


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
                error.response?.data?.message ||
                "Failed to export CSV. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };


    return (
        <div>

            <Button
                type="button"
                variant="outline-success"
                onClick={
                    handleExport
                }
                disabled={
                    loading || disabled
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

                    "Export CSV"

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

export default ExportCSVButton;