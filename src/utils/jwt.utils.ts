import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { JWT_SECRET } from './env';
import helper from './helper.utils';

export async function generateJwt(val: string | object) {
    const token = jwt.sign(val, JWT_SECRET, {});
    return token;
}

export function parseJwt(val: string) {
    const token = jwt.verify(val, JWT_SECRET, {});
    return token;
}

export function verifyJwt(req: Request, res: Response, next: NextFunction,) {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if (!token) return res.status(401).json(helper.returnFail('Access denied'));

        const decoded: any = parseJwt(token);
        if (decoded.role_id != 1) return res.status(401).json(helper.returnFail('Access denied'));

        next();
    } catch (error) {
        res.status(401).json(helper.returnFail('Invalid token'));
    }
};

export default function rbac(permittedRoles: string[]) {
    // return a middleware
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = req.header('Authorization')?.replace('Bearer ', '');
            if (!token) return res.status(401).json(helper.returnFail('Access denied'));

            const user: any = parseJwt(token);
            if (user && permittedRoles.includes(user.role_slug)) {
                req.user = user;
                next();
            } else if (!permittedRoles.length) {
                req.user = user;
                next();
            } else {
                return res.status(401).json(helper.returnFail('Access denied'));
            }
        } catch (error) {
            res.status(401).json(helper.returnFail('Invalid token'));
        }
    }
}

export function getUserData(req: Request): any {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if (!token) throw 'Access denied';

        return parseJwt(token);
    } catch (error: any) {
        throw error?.message ?? 'Invalid token';
    }
};