import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Button,
    Card,
    Spinner
} from "react-bootstrap";

import {
    getTransactions
} from "../../services/transaction.service";


function Transactions() {

    const [transactions, setTransactions] =
        useState([]);

    const [pagination, setPagination] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    useEffect(() => {

        const loadTransactions =
            async () => {

                try {

                    setLoading(true);
                    setError("");

                    const data =
                        await getTransactions();

                    /*
                        Adjust only if your
                        backend response uses
                        different property names.
                    */

                    setTransactions(
                        Array.isArray(
                            data?.transactions
                        )
                            ? data.transactions
                            : Array.isArray(data)
                                ? data
                                : []
                    );

                    setPagination(
                        data?.pagination || null
                    );

                } catch (error) {

                    console.error(
                        "Transactions error:",
                        error
                    );

                    setError(
                        error.response?.data?.message ||
                        "Failed to load transactions."
                    );

                } finally {

                    setLoading(false);

                }

            };


        loadTransactions();

    }, []);


    return (
        <div>

            <div
                className="
                    d-flex
                    justify-content-between
                    align-items-center
                    mb-4
                "
            >

                <div>

                    <h2 className="fw-bold mb-1">
                        Transactions
                    </h2>

                    <p className="text-muted mb-0">
                        Manage your income and expenses.
                    </p>

                </div>


                <Button variant="primary">
                    Add Transaction
                </Button>

            </div>


            {error && (
                <Alert variant="danger">
                    {error}
                </Alert>
            )}


            <Card className="border-0 shadow-sm">

                <Card.Body>

                    {loading ? (

                        <div className="text-center py-5">

                            <Spinner animation="border" />

                        </div>

                    ) : transactions.length === 0 ? (

                        <div className="text-center py-5">

                            <h5>
                                No transactions found
                            </h5>

                            <p className="text-muted mb-0">
                                Add your first transaction to get started.
                            </p>

                        </div>

                    ) : (

                        <p className="mb-0">

                            {transactions.length}
                            {" "}
                            transactions loaded.

                        </p>

                    )}

                </Card.Body>

            </Card>

        </div>
    );

}

export default Transactions;