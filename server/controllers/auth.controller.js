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
import validate from "../utils/validate.js";

export const register = asyncHandler(async (req, res) => {

    validate(registerSchema, req.body);

    const user = await registerUser(req.body);

    return ApiResponse.success(
        res,
        user,
        "User registered successfully.",
        201
    );

});

export const login = asyncHandler(async (req, res) => {

    validate(loginSchema, req.body);

    const result = await loginUser(req.body);

    return ApiResponse.success(
        res,
        result,
        "Login successful."
    );

});

export const getProfile = asyncHandler(async (req, res) => {

    const profile = await getUserProfile(req.user.id);

    return ApiResponse.success(
        res,
        profile,
        "Profile retrieved successfully."
    );

});

export const updateProfile = asyncHandler(async (req, res) => {

    validate(updateProfileSchema, req.body);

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

    validate(changePasswordSchema, req.body);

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