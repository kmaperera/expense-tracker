import api from "./api";


export const getGoals = async () => {

    const response =
        await api.get(
            "/goals"
        );

    return response.data.data;

};


export const getGoalById = async (
    goalId
) => {

    const response =
        await api.get(
            `/goals/${goalId}`
        );

    return response.data.data;

};


export const createGoal = async (
    goalData
) => {

    const response =
        await api.post(
            "/goals",
            goalData
        );

    return response.data.data;

};


export const updateGoal = async (
    goalId,
    goalData
) => {

    const response =
        await api.put(
            `/goals/${goalId}`,
            goalData
        );

    return response.data.data;

};


export const deleteGoal = async (
    goalId
) => {

    const response =
        await api.delete(
            `/goals/${goalId}`
        );

    return response.data;

};


export const updateGoalProgress = async (
    goalId,
    amount
) => {

    const response =
        await api.patch(
            `/goals/${goalId}/progress`,
            {
                amount
            }
        );

    return response.data.data;

};


export const getGoalSummary = async () => {

    const response =
        await api.get(
            "/goals/summary"
        );

    return response.data.data;

};