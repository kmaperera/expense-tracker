import {
    Col,
    Row
} from "react-bootstrap";

import GoalCard
    from "./GoalCard";


function GoalList({
    goals = [],
    onEdit,
    onDelete,
    onProgress
}) {

    if (
        goals.length === 0
    ) {

        return (
            <div
                className="
                    text-center
                    py-5
                    bg-white
                    rounded
                    shadow-sm
                "
            >

                <div className="fs-2 mb-2">
                    🎯
                </div>


                <h5 className="mb-1">
                    No financial goals yet
                </h5>


                <p className="text-muted mb-0">
                    Create your first goal
                    to start tracking your savings.
                </p>

            </div>
        );

    }


    return (
        <Row className="g-3 goal-list">

            {goals.map(
                (goal) => (

                    <Col
                        key={
                            goal.id
                        }
                        xs={12}
                        md={6}
                        xl={4}
                    >

                        <GoalCard
                            goal={
                                goal
                            }
                            onEdit={
                                onEdit
                            }
                            onDelete={
                                onDelete
                            }
                            onProgress={
                                onProgress
                            }
                        />

                    </Col>

                )
            )}

        </Row>
    );

}

export default GoalList;