import api from "./api";


export const getTransactions = async (
    params = {}
) => {

    const response =
        await api.get(
            "/transactions",
            {
                params
            }
        );

    return response.data.data;
};


export const getTransactionById = async (
    transactionId
) => {

    const response =
        await api.get(
            `/transactions/${transactionId}`
        );

    return response.data.data;
};


export const createTransaction = async (
    transactionData
) => {

    const response =
        await api.post(
            "/transactions",
            transactionData
        );

    return response.data.data;
};


export const updateTransaction = async (
    transactionId,
    transactionData
) => {

    const response =
        await api.put(
            `/transactions/${transactionId}`,
            transactionData
        );

    return response.data.data;
};


export const deleteTransaction = async (
    transactionId
) => {

    const response =
        await api.delete(
            `/transactions/${transactionId}`
        );

    return response.data;
};