import api from "./api";


export const getMonthlyReport = async (
    year,
    month
) => {

    const response =
        await api.get(
            "/reports/monthly",
            {
                params: {
                    year,
                    month
                }
            }
        );

    if (
        response.status === 204 ||
        !response.data
    ) {
        return null;
    }

    return response.data.data;
};


export const getYearlyReport = async (
    year
) => {

    const response =
        await api.get(
            "/reports/yearly",
            {
                params: {
                    year
                }
            }
        );

    return response.data.data;
};


export const getCustomDateRangeReport = async (
    startDate,
    endDate
) => {

    const response =
        await api.get(
            "/reports/custom",
            {
                params: {
                    startDate,
                    endDate
                }
            }
        );

    return response.data.data;
};

export const exportTransactionsCSV = async (
    params = {}
) => {

    const response =
        await api.get(
            "/reports/export/csv",
            {
                params,
                responseType: "blob"
            }
        );

    return response.data;
};

export const exportTransactionsPDF = async (
    params = {}
) => {

    const response =
        await api.get(
            "/reports/export/pdf",
            {
                params,
                responseType: "blob"
            }
        );

    return response.data;
};