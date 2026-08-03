import ApiError from "./ApiError.js";

const validate = (schema, data) => {
    const { error } = schema.validate(data);

    if (error) {
        throw new ApiError(
            error.details[0].message,
            400
        );
    }
};

export default validate;