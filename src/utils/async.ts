import helper from './helper.utils';
import { validationResult } from 'express-validator';
import { NextFunction, Request, Response } from 'express';
import CustomValidationError from './error';

export const handleAsync = (fn: any) => async (req: Request, res: Response, next: NextFunction) => {
    try {
        const errors = validationResult(req);
        if (errors.isEmpty()) {
            const result = await fn(req, res);
            return res.send(helper.returnSuccess(result?.data ? result.data : result?.message ? null : result, result?.message));
        } else {
            next(new CustomValidationError(errors))
        }
    } catch (error:any) {
        console.log(error.stack);
        return res.send(helper.catchError(error));
    }
};
