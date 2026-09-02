import {
    useEffect,
    useState
} from "react";

import {
    Alert,
    Button
} from "react-bootstrap";

import {
    getGoals,
    getGoalSummary
} from "../../services/goal.service";

import GoalList
    from "../../components/goals/GoalList";

import AddGoalModal
    from "../../components/goals/AddGoalModal";

import EditGoalModal
    from "../../components/goals/EditGoalModal";

import DeleteGoalModal
    from "../../components/goals/DeleteGoalModal";

import UpdateGoalProgressModal
    from "../../components/goals/UpdateGoalProgressModal";

import GoalSummaryCards
    from "../../components/goals/GoalSummaryCards";

import LoadingState
    from "../../components/common/LoadingState";

import ErrorState
    from "../../components/common/ErrorState";

import EmptyState
    from "../../components/common/EmptyState";

import {
    getApiErrorMessage
} from "../../utils/getApiErrorMessage";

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
        refreshing,
        setRefreshing
    ] = useState(false);

    const [
        error,
        setError
    ] = useState("");

    const [
        showAddModal,
        setShowAddModal
    ] = useState(false);

    const [
        selectedGoal,
        setSelectedGoal
    ] = useState(null);


    const [
        showEditModal,
        setShowEditModal
    ] = useState(false);

    const [
        showDeleteModal,
        setShowDeleteModal
    ] = useState(false);

    const [
        showProgressModal,
        setShowProgressModal
    ] = useState(false);

    const [
        goalSummary,
        setGoalSummary
    ] = useState(null);

    const [
        summaryError,
        setSummaryError
    ] = useState("");

    const handleGoalCreated = async () => {

        await loadGoals(
            true
        );

    };

    const handleEdit = (
        goal
    ) => {

        setSelectedGoal(
            goal
        );

        setShowEditModal(
            true
        );

    };

    const handleDelete = (
        goal
    ) => {

        setSelectedGoal(
            goal
        );

        setShowDeleteModal(
            true
        );

    };


    const handleGoalUpdated = async () => {

        await loadGoals(
            true
        );

    };

    const handleProgress = (
        goal
    ) => {

        setSelectedGoal(
            goal
        );

        setShowProgressModal(
            true
        );

    };

    const handleGoalProgressUpdated = async () => {

        await loadGoals(
            true
        );

    };

    const loadGoals = async (
        isRefresh = false
    ) => {

        if (isRefresh) {

            setRefreshing(true);

        } else {

            setLoading(true);

        }

        setError("");
        setSummaryError("");


        try {

            const data =
                await getGoals();


            const goalList =
                Array.isArray(data)
                    ? data
                    : [];


            setGoals(
                goalList
            );


            if (
                goalList.length > 0
            ) {

                await loadGoalSummary();

            } else {

                setGoalSummary(null);

            }

        } catch (error) {

            console.error(
                "Failed to load financial goals:",
                error
            );


            if (!isRefresh) {

                setGoals([]);
                setGoalSummary(null);

            }


            setError(
                getApiErrorMessage(
                    error,
                    "Failed to load financial goals."
                )
            );

        } finally {

            if (isRefresh) {

                setRefreshing(false);

            } else {

                setLoading(false);

            }

        }

    };

    const loadGoalSummary = async () => {

        setSummaryError("");


        try {

            const data =
                await getGoalSummary();


            setGoalSummary(
                data || null
            );

        } catch (error) {

            console.error(
                "Failed to load goal summary:",
                error
            );


            setGoalSummary(null);


            setSummaryError(
                getApiErrorMessage(
                    error,
                    "Financial goal summary could not be loaded."
                )
            );

        }

    };

    const handleGoalDeleted = async () => {

        await loadGoals(
            true
        );

    };


    useEffect(() => {

        loadGoals();

    }, []);


    if (loading) {

        return (
            <LoadingState
                message="Loading financial goals..."
            />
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
                        Financial Goals
                    </h2>


                    <p className="text-muted mb-0">
                        Create and track your savings goals.
                    </p>

                </div>


                <Button
                    onClick={() =>
                        setShowAddModal(true)
                    }
                    disabled={
                        refreshing
                    }
                >
                    Add Goal
                </Button>

            </div>


            {refreshing && (

                <div className="small text-muted mb-3">
                    Refreshing financial goals...
                </div>

            )}


            {error ? (

                <ErrorState
                    title="Unable to load financial goals"
                    message={
                        error
                    }
                    onRetry={
                        loadGoals
                    }
                />

            ) : goals.length === 0 ? (

                <EmptyState
                    icon="🎯"
                    title="No financial goals yet"
                    message="Create your first financial goal and start tracking your progress."
                    actionText="Add Goal"
                    onAction={() =>
                        setShowAddModal(true)
                    }
                />

            ) : (

                <>

                    {summaryError ? (

                        <Alert
                            variant="warning"
                            className="mb-4"
                        >

                            <div className="fw-semibold mb-1">
                                Goal summary unavailable
                            </div>

                            <div className="small">
                                {summaryError}
                            </div>

                        </Alert>

                    ) : goalSummary ? (

                        <div className="mb-4">

                            <GoalSummaryCards
                                summary={goalSummary}
                            />

                        </div>

                    ) : null}


                    <GoalList
                        goals={goals}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onProgress={handleProgress}
                    />

                </>

            )}

            <AddGoalModal
                show={
                    showAddModal
                }
                onHide={() =>
                    setShowAddModal(false)
                }
                onCreated={
                    handleGoalCreated
                }
            />

            <EditGoalModal
                show={
                    showEditModal
                }
                goal={
                    selectedGoal
                }
                onHide={() => {

                    setShowEditModal(false);

                    setSelectedGoal(null);

                }}
                onUpdated={
                    handleGoalUpdated
                }
            />

            <DeleteGoalModal
                show={
                    showDeleteModal
                }
                goal={
                    selectedGoal
                }
                onHide={() => {

                    setShowDeleteModal(false);

                    setSelectedGoal(null);

                }}
                onDeleted={
                    handleGoalDeleted
                }
            />

            <UpdateGoalProgressModal
                show={
                    showProgressModal
                }
                goal={
                    selectedGoal
                }
                onHide={() => {

                    setShowProgressModal(false);

                    setSelectedGoal(null);

                }}
                onUpdated={
                    handleGoalProgressUpdated
                }
            />

        </div>
    );

}

export default Goals;