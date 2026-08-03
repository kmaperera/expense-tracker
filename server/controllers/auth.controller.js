import { 
    registerSchema, 
    loginSchema,
    updateProfileSchema,
    changePasswordSchema
} from "../validators/auth.validator.js";
import { 
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile,
    changeUserPassword
} from "../services/auth.service.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";

export const register = async (req, res) => {

    try {

        // Validate request
        const { error } = registerSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            });
        }

        const user = await registerUser(req.body);

        return res.status(201).json({
            success: true,
            message: "User registered successfully.",
            data: user
        });

    } catch (err) {

        return res.status(400).json({
            success: false,
            message: err.message
        });

    }

};

export const login = async (req, res) => {

    try {

        const { error } = loginSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            });
        }

        const result = await loginUser(req.body);

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            data: result
        });

    } catch (err) {

        return res.status(401).json({
            success: false,
            message: err.message
        });

    }

};

export const getProfile = asyncHandler(async (req, res) => {

    const profile = await getUserProfile(req.user.id);

    return ApiResponse.success(
        res,
        profile,
        "Profile retrieved successfully."
    );

});

export const updateProfile = asyncHandler(async (req, res) => {

    const { error } =
        updateProfileSchema.validate(req.body);

    if (error) {
        throw new ApiError(
            error.details[0].message,
            400
        );
    }

    const profile =
        await updateUserProfile(
            req.user.id,
            req.body
        );

    return ApiResponse.success(
        res,
        profile,
        "Profile updated successfully."
    );

});

export const changePassword = asyncHandler(async (req, res) => {

    const { error } =
        changePasswordSchema.validate(req.body);

    if (error) {
        throw new ApiError(
            error.details[0].message,
            400
        );
    }

    const {
        currentPassword,
        newPassword
    } = req.body;

    await changeUserPassword(
        req.user.id,
        currentPassword,
        newPassword
    );

    return ApiResponse.success(
        res,
        null,
        "Password changed successfully."
    );

});