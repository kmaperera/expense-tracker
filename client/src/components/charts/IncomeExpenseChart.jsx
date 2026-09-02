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

    const hasData =
        data.some(
            (item) =>
                Number(item.income || 0) > 0 ||
                Number(item.expense || 0) > 0
        );

    return (
        <Card
            className="
                border-0
                shadow-sm
                h-100
            "
            style={{
                minWidth: 0
            }}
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

                {!hasData ? (

                    <div
                        className="
                            text-center
                            py-5
                        "
                    >

                        <div className="fs-2 mb-2">
                            📊
                        </div>

                        <h6 className="mb-1">
                            No financial activity
                        </h6>

                        <p className="text-muted small mb-0">
                            No income or expense data
                            is available for the last 12 months.
                        </p>

                    </div>

                ) : (

                    <div className="dashboard-income-chart-container">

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
                                right: 5,
                                left: 0,
                                bottom: 5
                            }}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                            />


                            <XAxis
                                dataKey="month"
                                tick={{
                                    fontSize: 11
                                }}
                                minTickGap={12}
                            />


                            <YAxis
                                width={55}
                                tick={{
                                    fontSize: 11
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


                            <Legend
                                wrapperStyle={{
                                    fontSize: "12px"
                                }}
                            />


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

                )}

            </Card.Body>

        </Card>
    );

}

export default IncomeExpenseChart;