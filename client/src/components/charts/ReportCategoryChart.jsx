import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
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


function ReportCategoryChart({
    data = []
}) {

    const chartData =
        data
            .map(
                (category) => ({

                    categoryName:
                        category.categoryName,

                    type:
                        category.type,

                    amount:
                        Number(
                            category.totalAmount || 0
                        )

                })
            )
            .filter(
                (category) =>
                    category.amount > 0
            );

    const hasData =
        chartData.length > 0;

    const formatAxisValue = (
        value
    ) => {

        if (
            Math.abs(value) >=
            1000000
        ) {

            return `${(
                value / 1000000
            ).toFixed(1)}M`;

        }


        if (
            Math.abs(value) >=
            1000
        ) {

            return `${(
                value / 1000
            ).toFixed(0)}K`;

        }


        return value;

    };


    return (
        <Card
            className="
                border-0
                shadow-sm
                report-chart-card
            "
        >

            <Card.Body>

                <div className="mb-3">

                    <h5 className="fw-semibold mb-1">
                        Category Analysis
                    </h5>

                    <p className="text-muted small mb-0">
                        Income and expense amounts
                        grouped by category.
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
                            No category data
                        </h6>

                        <p className="text-muted small mb-0">
                            No category activity
                            is available for this report period.
                        </p>

                    </div>

                ) : (

                    <div
                        className="report-category-chart-container"
                        style={{
                            "--report-category-chart-height":
                                `${Math.max(
                                    320,
                                    chartData.length * 55
                                )}px`
                        }}
                    >

                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >

                        <BarChart
                            data={chartData}
                            layout="vertical"
                            margin={{
                                top: 10,
                                right: 10,
                                left: 5,
                                bottom: 5
                            }}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                            />


                            <XAxis
                                type="number"
                                tick={{
                                    fontSize: 11
                                }}
                                tickFormatter={
                                    formatAxisValue
                                }
                            />


                            <YAxis
                                type="category"
                                dataKey="categoryName"
                                width={100}
                                tick={{
                                    fontSize: 11
                                }}
                                tickFormatter={
                                    (value) =>
                                        String(value).length > 14
                                            ? `${String(value).slice(0, 14)}…`
                                            : value
                                }
                            />


                            <Tooltip
                                formatter={
                                    (
                                        value,
                                        name,
                                        props
                                    ) => [

                                        formatCurrency(
                                            value
                                        ),

                                        props.payload.type

                                    ]
                                }
                            />


                            <Bar
                                dataKey="amount"
                                name="Amount"
                                radius={[
                                    0,
                                    4,
                                    4,
                                    0
                                ]}
                            >

                                {chartData.map(
                                    (
                                        category,
                                        index
                                    ) => (

                                        <Cell
                                            key={
                                                `${category.categoryName}-${index}`
                                            }
                                            fill={
                                                category.type ===
                                                "Income"
                                                    ? "#198754"
                                                    : "#dc3545"
                                            }
                                        />

                                    )
                                )}

                            </Bar>

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            )}

            </Card.Body>

        </Card>
    );

}

export default ReportCategoryChart;