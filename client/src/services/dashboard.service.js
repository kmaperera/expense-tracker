import api from "./api";


export const getDashboardSummary = async () => {

    const response =
        await api.get(
            "/dashboard/summary"
        );

    return response.data.data;
};


export const getRecentTransactions = async () => {

    const response =
        await api.get(
            "/dashboard/recent-transactions"
        );

    return response.data.data;
};


export const getExpenseByCategory = async () => {

    const response =
        await api.get(
            "/dashboard/expense-by-category"
        );

    return response.data.data;
};


export const getMonthlyOverview = async () => {

    const response =
        await api.get(
            "/dashboard/monthly-overview"
        );

    return response.data.data;
};