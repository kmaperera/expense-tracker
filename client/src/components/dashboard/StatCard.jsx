import Card from "react-bootstrap/Card";


function StatCard({
    title,
    value,
    subtitle
}) {

    return (
        <Card
            className="
                border-0
                shadow-sm
                h-100
                dashboard-stat-card
            "
        >

            <Card.Body>

                <p
                    className="
                        text-muted
                        mb-2
                        small
                    "
                >
                    {title}
                </p>

                <h3
                    className="
                        fw-bold
                        mb-1
                        dashboard-stat-value
                    "
                >
                    {value}
                </h3>

                {subtitle && (

                    <small
                        className="text-muted"
                    >
                        {subtitle}
                    </small>

                )}

            </Card.Body>

        </Card>
    );

}

export default StatCard;