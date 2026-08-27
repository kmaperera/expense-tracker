function Goals() {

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


                <button
                    className="btn btn-primary"
                    type="button"
                    disabled
                >
                    Add Goal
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
                    Financial Goals
                </h5>

                <p className="text-muted mb-0">
                    Your financial goals will appear here.
                </p>

            </div>

        </div>
    );

}

export default Goals;