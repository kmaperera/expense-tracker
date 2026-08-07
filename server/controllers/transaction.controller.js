import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import validate from "../utils/validate.js";
import { 
    createTransactionSchema,
    transactionIdSchema,
    transactionQuerySchema
} from "../validators/transaction.validator.js";
import { 
    createTransaction,
    getTransactions,
    getTransactionById,
    updateTransaction,
    deleteTransaction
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

    validate(
        transactionQuerySchema,
        req.query
    );

    const transactions = 
        await getTransactions(
            req.user.id,
            {
                search: req.query.search,
                type: req.query.type,
                categoryId: req.query.categoryId,
                startDate: req.query.startDate,
                endDate: req.query.endDate,
                sortBy: req.query.sortBy,
                order: req.query.order,
                page: req.query.page,
                limit: req.query.limit
            }
        );

    return ApiResponse.success(
        res,
        transactions,
        "Transactions retrieved successfully."
    );

});

export const getTransaction = asyncHandler(async (req, res) => {

    validate(
        transactionIdSchema,
        req.params
    );

    const transaction =
        await getTransactionById(
            req.params.id,
            req.user.id,
        );

    return ApiResponse.success(
        res,
        transaction,
        "Transaction retrieved successfully."
    );

});

export const editTransaction = asyncHandler(async (req, res) => {

    validate(transactionIdSchema, req.params);

    validate(createTransactionSchema, req.body);

    const transaction =
        await updateTransaction(
            req.params.id,
            req.user.id,
            req.body
        );

    return ApiResponse.success(
        res,
        transaction,
        "Transaction updated successfully."
    );

});

export const removeTransaction = asyncHandler(async (req, res) => {

    validate(
        transactionIdSchema,
        req.params
    );

    await deleteTransaction(
        req.params.id,
        req.user.id
    );

    return ApiResponse.success(
        res,
        null,
        "Transaction deleted successfully."
    );

});
