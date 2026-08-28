import api from "./api";


export const getRecurringTransactions = async () => {

    const response =
        await api.get(
            "/recurring-transactions"
        );

    return response.data.data;

};


export const getRecurringTransactionById = async (
    recurringId
) => {

    const response =
        await api.get(
            `/recurring-transactions/${recurringId}`
        );

    return response.data.data;

};


export const createRecurringTransaction = async (
    recurringData
) => {

    const response =
        await api.post(
            "/recurring-transactions",
            recurringData
        );

    return response.data.data;

};


export const updateRecurringTransaction = async (
    recurringId,
    recurringData
) => {

    const response =
        await api.put(
            `/recurring-transactions/${recurringId}`,
            recurringData
        );

    return response.data.data;

};


export const deleteRecurringTransaction = async (
    recurringId
) => {

    const response =
        await api.delete(
            `/recurring-transactions/${recurringId}`
        );

    return response.data;

};


export const generateDueTransactions = async () => {

    const response =
        await api.post(
            "/recurring-transactions/generate-due"
        );

    return response.data.data;

};


export const getRecurringSummary = async () => {

    const response =
        await api.get(
            "/recurring-transactions/summary"
        );

    return response.data.data;

};