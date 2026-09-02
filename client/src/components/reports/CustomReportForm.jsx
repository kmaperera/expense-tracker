import {
    useState
} from "react";

import {
    Alert,
    Col,
    Form,
    Row
} from "react-bootstrap";

import {
    getCustomDateRangeReport
} from "../../services/report.service";

import LoadingButton
    from "../common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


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


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to generate custom date range report. Please try again."
                )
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
            onSubmit={handleSubmit}
            className="report-form"
        >

            {error && (

                <Alert
                    variant="danger"
                >
                    {error}
                </Alert>

            )}


            <Row className="g-3">

                <Col
                    xs={12}
                    md={4}
                >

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
                            disabled={loading}
                        />

                    </Form.Group>

                </Col>


                <Col
                    xs={12}
                    md={4}
                >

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
                            disabled={loading}
                        />

                    </Form.Group>

                </Col>


                <Col
                    xs={12}
                    md={4}
                    className="
                        d-flex
                        align-items-end
                    "
                >

                    <LoadingButton
                        type="submit"
                        className="w-100"
                        loading={
                            loading
                        }
                        loadingText="Generating..."
                    >
                        Generate Report
                    </LoadingButton>

                </Col>

            </Row>

        </Form>
    );

}

export default CustomReportForm;