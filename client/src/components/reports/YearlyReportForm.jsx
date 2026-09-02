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
    getYearlyReport
} from "../../services/report.service";

import LoadingButton
    from "../common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


function YearlyReportForm({
    onReportGenerated
}) {

    const currentYear =
        new Date().getFullYear();


    const [
        year,
        setYear
    ] = useState(
        currentYear
    );


    const [
        loading,
        setLoading
    ] = useState(false);


    const [
        error,
        setError
    ] = useState("");


    const years =
        Array.from(
            {
                length: 10
            },
            (_, index) =>
                currentYear - index
        );


    const handleSubmit = async (
        event
    ) => {

        event.preventDefault();

        setLoading(true);
        setError("");


        try {

            const report =
                await getYearlyReport(
                    Number(year)
                );


            onReportGenerated(
                report
            );

        } catch (error) {

            console.error(
                "Yearly report error:",
                error
            );


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to generate yearly report. Please try again."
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

                <Alert variant="danger">
                    {error}
                </Alert>

            )}


            <Row className="g-3">

                <Col
                    xs={12}
                    md={6}
                >

                    <Form.Group>

                        <Form.Label>
                            Year
                        </Form.Label>

                        <Form.Select
                            value={
                                year
                            }
                            onChange={
                                (event) =>
                                    setYear(
                                        event.target.value
                                    )
                            }
                            disabled={
                                loading
                            }
                        >

                            {years.map(
                                (yearValue) => (

                                    <option
                                        key={
                                            yearValue
                                        }
                                        value={
                                            yearValue
                                        }
                                    >
                                        {yearValue}
                                    </option>

                                )
                            )}

                        </Form.Select>

                    </Form.Group>

                </Col>


                <Col
                    xs={12}
                    md={6}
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

export default YearlyReportForm;