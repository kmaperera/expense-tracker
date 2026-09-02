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
    getMonthlyReport
} from "../../services/report.service";

import LoadingButton
    from "../common/LoadingButton";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";


function MonthlyReportForm({
    onReportGenerated
}) {

    const today =
        new Date();


    const [
        month,
        setMonth
    ] = useState(
        today.getMonth() + 1
    );


    const [
        year,
        setYear
    ] = useState(
        today.getFullYear()
    );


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

        setLoading(true);
        setError("");


        try {

            const report =
                await getMonthlyReport(
                    Number(year),
                    Number(month)
                );

            if (!report) {

                setError(
                    "No transaction data was found for the selected month."
                );

                onReportGenerated(
                    null
                );

                return;

            }


            onReportGenerated(
                report
            );

        } catch (error) {

            console.error(
                "Monthly report error:",
                error
            );


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to generate monthly report. Please try again."
                )
            );


            onReportGenerated(
                null
            );

        } finally {

            setLoading(false);

        }

    };


    const currentYear =
        today.getFullYear();


    const years =
        Array.from(
            {
                length: 10
            },
            (_, index) =>
                currentYear - index
        );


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
                            Month
                        </Form.Label>

                        <Form.Select
                            value={
                                month
                            }
                            onChange={
                                (event) =>
                                    setMonth(
                                        event.target.value
                                    )
                            }
                            disabled={loading}
                        >

                            <option value="1">
                                January
                            </option>

                            <option value="2">
                                February
                            </option>

                            <option value="3">
                                March
                            </option>

                            <option value="4">
                                April
                            </option>

                            <option value="5">
                                May
                            </option>

                            <option value="6">
                                June
                            </option>

                            <option value="7">
                                July
                            </option>

                            <option value="8">
                                August
                            </option>

                            <option value="9">
                                September
                            </option>

                            <option value="10">
                                October
                            </option>

                            <option value="11">
                                November
                            </option>

                            <option value="12">
                                December
                            </option>

                        </Form.Select>

                    </Form.Group>

                </Col>


                <Col
                    xs={12}
                    md={4}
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
                            disabled={loading}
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

export default MonthlyReportForm;