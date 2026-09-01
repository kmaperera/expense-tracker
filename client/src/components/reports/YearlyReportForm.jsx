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
    getYearlyReport
} from "../../services/report.service";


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


            const errorMessage =
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Failed to generate yearly report. Please try again.";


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

                <Alert variant="danger">
                    {error}
                </Alert>

            )}


            <Row className="g-3">

                <Col md={6}>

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
                    md={6}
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

export default YearlyReportForm;