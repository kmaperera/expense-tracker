import {
    useState
} from "react";

import {
    Alert,
    Button,
    Col,
    Form,
    Row,
    Spinner
} from "react-bootstrap";

import {
    getCustomDateRangeReport
} from "../../services/report.service";


function CustomReportForm({
    onReportGenerated
}) {

    const [
        startDate,
        setStartDate
    ] = useState("");


    const [
        endDate,
        setEndDate
    ] = useState("");


    const [
        loading,
        setLoading
    ] = useState(false);


    const [
        error,
        setError
    ] = useState("");


    const handleSubmit = async (
        event
    ) => {

        event.preventDefault();

        setError("");


        if (
            !startDate ||
            !endDate
        ) {

            setError(
                "Please select both start date and end date."
            );

            return;
        }


        if (
            startDate > endDate
        ) {

            setError(
                "Start date cannot be later than end date."
            );

            return;
        }


        setLoading(true);


        try {

            const report =
                await getCustomDateRangeReport(
                    startDate,
                    endDate
                );


            onReportGenerated(
                report
            );

        } catch (error) {

            console.error(
                "Custom report error:",
                error
            );


            const errorMessage =
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Failed to generate custom date range report. Please try again.";


            setError(
                errorMessage
            );


            onReportGenerated(
                null
            );

        } finally {

            setLoading(false);

        }

    };


    return (
        <Form
            onSubmit={
                handleSubmit
            }
        >

            {error && (

                <Alert
                    variant="danger"
                >
                    {error}
                </Alert>

            )}


            <Row className="g-3">

                <Col md={4}>

                    <Form.Group>

                        <Form.Label>
                            Start Date
                        </Form.Label>

                        <Form.Control
                            type="date"
                            value={
                                startDate
                            }
                            onChange={
                                (event) =>
                                    setStartDate(
                                        event.target.value
                                    )
                            }
                        />

                    </Form.Group>

                </Col>


                <Col md={4}>

                    <Form.Group>

                        <Form.Label>
                            End Date
                        </Form.Label>

                        <Form.Control
                            type="date"
                            value={
                                endDate
                            }
                            onChange={
                                (event) =>
                                    setEndDate(
                                        event.target.value
                                    )
                            }
                        />

                    </Form.Group>

                </Col>


                <Col
                    md={4}
                    className="
                        d-flex
                        align-items-end
                    "
                >

                    <Button
                        type="submit"
                        className="w-100"
                        disabled={
                            loading
                        }
                    >

                        {loading ? (

                            <>
                                <Spinner
                                    size="sm"
                                    className="me-2"
                                />

                                Generating...
                            </>

                        ) : (

                            "Generate Report"

                        )}

                    </Button>

                </Col>

            </Row>

        </Form>
    );

}

export default CustomReportForm;