import {
    Cell,
    Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip
} from "recharts";

import {
    Card
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function ExpenseCategoryChart({
    data = []
}) {

    const chartData =
        data
            .map(
                (item) => ({
                    name:
                        item.categoryName,
                    value:
                        Number(
                            item.totalAmount || 0
                        )
                })
            )
            .filter(
                (item) =>
                    item.value > 0
            );

    const hasData =
        chartData.length > 0;

    const colors = [
        "#0d6efd",
        "#6f42c1",
        "#d63384",
        "#dc3545",
        "#fd7e14",
        "#ffc107",
        "#198754",
        "#20c997",
        "#0dcaf0",
        "#6c757d"
    ];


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
                        Expense by Category
                    </h5>

                    <p className="text-muted small mb-0">
                        Distribution of your expenses
                        across categories.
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
                                🥧
                            </div>

                            <h6 className="mb-1">
                                No expense data
                            </h6>

                            <p className="text-muted small mb-0">
                                No category expense data
                                is available yet.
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

                        <PieChart>

                            <Pie
                                data={
                                    chartData
                                }
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius="72%"
                                innerRadius="42%"
                                paddingAngle={2}
                            >

                                {chartData.map(
                                    (
                                        entry,
                                        index
                                    ) => (

                                        <Cell
                                            key={
                                                `${entry.name}-${index}`
                                            }
                                            fill={
                                                colors[
                                                    index %
                                                    colors.length
                                                ]
                                            }
                                        />

                                    )
                                )}

                            </Pie>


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

                        </PieChart>

                    </ResponsiveContainer>

                </div>

                )}

            </Card.Body>

        </Card>
    );

}

export default ExpenseCategoryChart;