export const getApiErrorMessage = (
    error,
    fallbackMessage = "Something went wrong."
) => {

    if (!error) {

        return fallbackMessage;

    }


    if (
        error.code === "ECONNABORTED"
    ) {

        return "The request took too long. Please try again.";

    }


    if (
        !error.response &&
        error.request
    ) {

        return "Unable to connect to the server. Please check your connection and try again.";

    }


    if (
        error.response?.data?.message
    ) {

        return error.response.data.message;

    }


    if (
        error.response?.data?.error
    ) {

        return error.response.data.error;

    }


    return fallbackMessage;

};