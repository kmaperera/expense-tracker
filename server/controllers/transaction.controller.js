import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import validate from "../utils/validate.js";

import { createTransactionSchema } from "../validators/transaction.validator.js";
import { 
    createTransaction,
    getTransactions 
} from "../services/transaction.service.js";

export const addTransaction = asyncHandler(async (req, res) => {

    validate(createTransactionSchema, req.body);

    const transaction = await createTransaction(
        req.user.id,
        req.body
    );

    return ApiResponse.success(
        res,
        transaction,
        "Transaction created successfully.",
        201
    );

});

export const getAllTransactions = asyncHandler(async (req, res) => {

    const transactions = await getTransactions(req.user.id);

    return ApiResponse.success(
        res,
        transactions,
        "Transactions retrieved successfully."
    );

});