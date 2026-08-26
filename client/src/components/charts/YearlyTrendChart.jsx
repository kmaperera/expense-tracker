import {
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";

import {
    Card
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function YearlyTrendChart({
    data = []
}) {

    const hasData =
        data.some(
            (item) =>
                Number(item.income || 0) !== 0 ||
                Number(item.expense || 0) !== 0 ||
                Number(item.balance || 0) !== 0
        );

    const formatAxisValue = (
        value
    ) => {

        if (Math.abs(value) >= 1000000) {

            return `${(
                value / 1000000
            ).toFixed(1)}M`;

        }

        if (Math.abs(value) >= 1000) {

            return `${(
                value / 1000
            ).toFixed(0)}K`;

        }

        return value;

    };

    const chartData =
        data.map(
            (item) => ({
                ...item,
                monthLabel:
                    item.monthName
                        ?.slice(0, 3)
            })
        );


    return (
        <Card
            className="
                border-0
                shadow-sm
            "
            style={{
                minWidth: 0
            }}
        >

            <Card.Body>

                <div className="mb-3">

                    <h5 className="fw-semibold mb-1">
                        Monthly Financial Trend
                    </h5>

                    <p className="text-muted small mb-0">
                        Income, expense, and balance
                        trends throughout the selected year.
                    </p>

                </div>


                {!hasData ? (

                    <div
                        className="
                            text-center
                            py-5
                        "
                    >

                        <div className="fs-2 mb-2">
                            📈
                        </div>

                        <h6 className="mb-1">
                            No yearly trend data
                        </h6>

                        <p className="text-muted small mb-0">
                            No financial activity
                            was recorded for this year.
                        </p>

                    </div>

                ) : (

                    <div
                        style={{
                            width: "100%",
                            minHeight: 320,
                            height: "clamp(320px, 45vw, 400px)"
                        }}
                    >

                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >

                        <LineChart
                            data={
                                chartData
                            }
                            margin={{
                                top: 10,
                                right: 20,
                                left: 10,
                                bottom: 10
                            }}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                            />


                            <XAxis
                                dataKey="monthLabel"
                                tick={{
                                    fontSize: 11
                                }}
                                minTickGap={8}
                            />


                            <YAxis
                                tick={{
                                    fontSize: 12
                                }}
                                tickFormatter={
                                    formatAxisValue
                                }
                            />


                            <Tooltip
                                labelFormatter={
                                    (label, payload) =>
                                        payload?.[0]?.payload?.monthName ||
                                        label
                                }
                                formatter={
                                    (value) =>
                                        formatCurrency(value)
                                }
                            />


                            <Legend />


                            <Line
                                type="monotone"
                                dataKey="income"
                                name="Income"
                                stroke="#198754"
                                strokeWidth={2}
                                dot={{
                                    r: 3
                                }}
                                activeDot={{
                                    r: 5
                                }}
                            />


                            <Line
                                type="monotone"
                                dataKey="expense"
                                name="Expense"
                                stroke="#dc3545"
                                strokeWidth={2}
                                dot={{
                                    r: 3
                                }}
                                activeDot={{
                                    r: 5
                                }}
                            />


                            <Line
                                type="monotone"
                                dataKey="balance"
                                name="Balance"
                                stroke="#0d6efd"
                                strokeWidth={2}
                                dot={{
                                    r: 3
                                }}
                                activeDot={{
                                    r: 5
                                }}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

            )}

            </Card.Body>

        </Card>
    );

}

export default YearlyTrendChart;