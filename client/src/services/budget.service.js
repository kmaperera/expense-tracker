import api from "./api";


export const getBudgets = async () => {

    const response =
        await api.get(
            "/budgets"
        );

    return response.data.data;
};


export const getBudgetById = async (
    budgetId
) => {

    const response =
        await api.get(
            `/budgets/${budgetId}`
        );

    return response.data.data;
};


export const createBudget = async (
    budgetData
) => {

    const response =
        await api.post(
            "/budgets",
            budgetData
        );

    return response.data.data;
};


export const updateBudget = async (
    budgetId,
    budgetData
) => {

    const response =
        await api.put(
            `/budgets/${budgetId}`,
            budgetData
        );

    return response.data.data;
};


export const deleteBudget = async (
    budgetId
) => {

    const response =
        await api.delete(
            `/budgets/${budgetId}`
        );

    return response.data;
};


export const getBudgetSummary = async () => {

    const response =
        await api.get(
            "/budgets/summary"
        );

    return response.data.data;
};


export const getBudgetVsActual = async () => {

    const response =
        await api.get(
            "/budgets/vs-actual"
        );

    return response.data.data;
};


export const getSpendingAlerts = async () => {

    const response =
        await api.get(
            "/budgets/alerts"
        );

    return response.data.data;
};