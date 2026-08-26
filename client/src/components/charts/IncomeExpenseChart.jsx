import {
    Bar,
    BarChart,
    CartesianGrid,
    Legend,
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


function IncomeExpenseChart({
    data = []
}) {

    return (
        <Card
            className="
                border-0
                shadow-sm
                h-100
            "
        >

            <Card.Body>

                <div className="mb-3">

                    <h5 className="fw-semibold mb-1">
                        Income vs Expense
                    </h5>

                    <p className="text-muted small mb-0">
                        Monthly income and expense
                        comparison for the last 12 months.
                    </p>

                </div>


                <div
                    style={{
                        width: "100%",
                        height: 350
                    }}
                >

                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >

                        <BarChart
                            data={
                                data
                            }
                            margin={{
                                top: 10,
                                right: 10,
                                left: 10,
                                bottom: 10
                            }}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                            />


                            <XAxis
                                dataKey="month"
                                tick={{
                                    fontSize: 12
                                }}
                            />


                            <YAxis
                                tick={{
                                    fontSize: 12
                                }}
                            />


                            <Tooltip
                                formatter={
                                    (value) =>
                                        formatCurrency(
                                            value
                                        )
                                }
                            />


                            <Legend />


                            <Bar
                                dataKey="income"
                                name="Income"
                                fill="#198754"
                                radius={[
                                    4,
                                    4,
                                    0,
                                    0
                                ]}
                            />


                            <Bar
                                dataKey="expense"
                                name="Expense"
                                fill="#dc3545"
                                radius={[
                                    4,
                                    4,
                                    0,
                                    0
                                ]}
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </Card.Body>

        </Card>
    );

}

export default IncomeExpenseChart;