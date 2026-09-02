export const getApiErrorMessage = (
    error,
    fallbackMessage = "Something went wrong."
) => {

    if (
        error?.response?.data?.message
    ) {

        return error.response.data.message;

    }


    if (
        error?.response?.data?.error
    ) {

        return error.response.data.error;

    }


    if (
        error?.message ===
        "Network Error"
    ) {

        return "Unable to connect to the server.";

    }


    return fallbackMessage;

};