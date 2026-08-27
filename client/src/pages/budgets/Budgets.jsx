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
    getBudgets
} from "../../services/budget.service";


function Budgets() {

    const [
        budgets,
        setBudgets
    ] = useState([]);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        error,
        setError
    ] = useState("");


    useEffect(() => {

        const loadBudgets = async () => {

            setLoading(true);
            setError("");


            try {

                const data =
                    await getBudgets();


                setBudgets(
                    Array.isArray(data)
                        ? data
                        : []
                );

            } catch (error) {

                console.error(
                    "Failed to load budgets:",
                    error
                );


                setError(
                    error.response?.data?.message ||
                    "Failed to load budgets."
                );

            } finally {

                setLoading(false);

            }

        };


        loadBudgets();

    }, []);


    if (loading) {

        return (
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
        );

    }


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
                        Budgets
                    </h2>

                    <p className="text-muted mb-0">
                        Plan and track your spending
                        against category budgets.
                    </p>

                </div>


                <Button>
                    Add Budget
                </Button>

            </div>


            {error && (

                <Alert variant="danger">
                    {error}
                </Alert>

            )}


            <div>

                <p className="text-muted">

                    {budgets.length === 0
                        ? "No budgets have been created yet."
                        : `${budgets.length} budget(s) found.`}

                </p>

            </div>

        </div>
    );

}

export default Budgets;