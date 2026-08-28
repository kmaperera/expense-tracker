function RecurringTransactions() {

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
                        Recurring Transactions
                    </h2>

                    <p className="text-muted mb-0">
                        Manage your scheduled income and expenses.
                    </p>

                </div>


                <button
                    type="button"
                    className="btn btn-primary"
                    disabled
                >
                    Add Recurring Transaction
                </button>

            </div>


            <div
                className="
                    bg-white
                    rounded
                    shadow-sm
                    p-4
                "
            >

                <h5 className="mb-2">
                    Recurring Transactions
                </h5>

                <p className="text-muted mb-0">
                    Your recurring transactions will appear here.
                </p>

            </div>

        </div>
    );

}

export default RecurringTransactions;