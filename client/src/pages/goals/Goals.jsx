import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Button,
    Spinner
} from "react-bootstrap";

import {
    getGoals
} from "../../services/goal.service";

import GoalList
    from "../../components/goals/GoalList";

function Goals() {

    const [
        goals,
        setGoals
    ] = useState([]);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        error,
        setError
    ] = useState("");


    const loadGoals = async () => {

        setLoading(true);
        setError("");


        try {

            const data =
                await getGoals();


            setGoals(
                Array.isArray(data)
                    ? data
                    : []
            );

        } catch (error) {

            console.error(
                "Failed to load financial goals:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to load financial goals."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadGoals();

    }, []);


    return (
        <div>

            <div
                className="
                    d-flex
                    justify-content-between
                    align-items-center
                    flex-wrap
                    gap-3
                    mb-4
                "
            >

                <div>

                    <h2 className="fw-bold mb-1">
                        Financial Goals
                    </h2>


                    <p className="text-muted mb-0">
                        Create and track your savings goals.
                    </p>

                </div>


                <Button disabled>
                    Add Goal
                </Button>

            </div>


            {error && (

                <Alert variant="danger">
                    {error}
                </Alert>

            )}


            {loading ? (

                <div
                    className="
                        d-flex
                        justify-content-center
                        align-items-center
                        py-5
                    "
                >

                    <Spinner animation="border" />

                </div>

            ) : (

                <GoalList
                    goals={
                        goals
                    }
                />

            )}

        </div>
    );

}

export default Goals;