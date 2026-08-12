import { createBudget } from "../services/budget.service.js";
import { createBudgetSchema } from "../validators/budget.validator.js";

export const createBudgetController = async (
    req,
    res,
    next
) => {

    try {

        const {
            error,
            value
        } = createBudgetSchema.validate(
            req.body
        );

        if (error) {

            return res.status(400).json({
                success: false,
                message: error.details[0].message
            });

        }

        const budget =
            await createBudget(
                req.user.id,
                value
            );

        return res.status(201).json({

            success: true,

            message:
                "Budget created successfully.",

            data: budget

        });

    } catch (error) {

        next(error);

    }

};